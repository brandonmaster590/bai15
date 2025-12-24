const nameInput = document.getElementById('product-name-input');
      const priceInput = document.getElementById('product-price-input');
      const addBtn = document.getElementById('add-product-btn');
      const updateBtn = document.getElementById('update-product-btn');
      const cancelBtn = document.getElementById('cancel-btn');
      const tableBody = document.getElementById('table-body');

      let editingId = null; // Lưu ID sản phẩm đang sửa

      // 1. Lấy dữ liệu từ sessionStorage hoặc khởi tạo mảng mẫu
      let products = JSON.parse(sessionStorage.getItem('sessionProducts')) || [
          { id: 1, name: "Bàn phím cơ", price: 1200000 },
          { id: 2, name: "Máy tính bàn", price: 15000000 },
          { id: 3, name: "Laptop cơ bản", price: 22000000 }
      ];

      // Hàm lưu mảng vào sessionStorage
      function saveSession() {
          sessionStorage.setItem('sessionProducts', JSON.stringify(products));
      }

      function formatCurrency(num) {
          return new Intl.NumberFormat('vi-VN').format(num);
      }

      // 2. Hàm renderTable để hiển thị dữ liệu ra màn hình
      function renderTable() {
          tableBody.innerHTML = '';
          products.forEach((product) => {
              const tr = document.createElement('tr');
              tr.className = "border-b border-gray-200 hover:bg-gray-50";
              tr.setAttribute('data-id', product.id);
              tr.innerHTML = `
                <td class="p-3 text-center border-r border-gray-100">${product.id}</td>
                <td class="p-3 font-medium text-gray-700">${product.name}</td>
                <td class="p-3">${formatCurrency(product.price)}</td>
                <td class="p-3 text-center space-x-2">
                    <button class="btn-edit bg-yellow-500 text-white px-4 py-1 rounded shadow hover:bg-yellow-600 transition">Sửa</button>
                    <button class="btn-delete bg-red-500 text-white px-4 py-1 rounded shadow hover:bg-red-600 transition">Xóa</button>
                </td>
              `;
              tableBody.appendChild(tr);
          });
      }

      // 3. Hàm addProduct: Thêm một dòng sản phẩm mới
      function addProduct() {
          const name = nameInput.value.trim();
          const price = parseInt(priceInput.value);

          if (!name || isNaN(price)) {
              alert("Vui lòng nhập đầy đủ tên và giá!");
              return;
          }

          const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
          products.push({ id: newId, name, price });

          saveSession(); // Lưu vào bộ nhớ tạm
          renderTable();
          clearInputs();
      }

      // 4. Hàm updateProduct: Sửa thông tin sản phẩm
      function updateProduct() {
          const name = nameInput.value.trim();
          const price = parseInt(priceInput.value);

          // Cập nhật mảng products dựa trên ID đang sửa
          products = products.map(p => p.id === editingId ? { ...p, name, price } : p);

          saveSession(); // Lưu thay đổi vào sessionStorage
          renderTable();
          resetUI();
      }

      // 5. Hàm deleteProduct: Xóa sản phẩm
      function deleteProduct(id) {
          if (confirm("Bạn có chắc chắn muốn xóa?")) {
              products = products.filter(p => p.id !== id);
              saveSession(); // Cập nhật lại bộ nhớ
              renderTable();
          }
      }

      // HÀM TIỆN ÍCH
      function clearInputs() {
          nameInput.value = '';
          priceInput.value = '';
      }

      function resetUI() {
          clearInputs();
          editingId = null;
          addBtn.classList.remove('hidden');
          updateBtn.classList.add('hidden');
          cancelBtn.classList.add('hidden');
      }

      // --- SỰ KIỆN CLICK (addEventListener) ---

      // Thêm mới
      addBtn.addEventListener('click', addProduct);

      // Cập nhật
      updateBtn.addEventListener('click', updateProduct);

      // Hủy
      cancelBtn.addEventListener('click', resetUI);

      // Sự kiện cho nút Sửa/Xóa bên trong bảng (Dùng Event Delegation + closest)
      tableBody.addEventListener('click', function(e) {
          // Sử dụng closest(selector) để lấy phần tử cha tr gần nhất
          const tr = e.target.closest('tr');
          if (!tr) return;
          const id = parseInt(tr.getAttribute('data-id'));

          // Nếu click vào nút Xóa
          if (e.target.classList.contains('btn-delete')) {
              deleteProduct(id);
          }

          // Nếu click vào nút Sửa
          if (e.target.classList.contains('btn-edit')) {
              const product = products.find(p => p.id === id);
              nameInput.value = product.name;
              priceInput.value = product.price;
              editingId = id;

              addBtn.classList.add('hidden');
              updateBtn.classList.remove('hidden');
              cancelBtn.classList.remove('hidden');
              nameInput.focus();
          }
      });

      // Render dữ liệu khi tải trang
      renderTable();