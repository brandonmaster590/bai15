    const nameInput = document.getElementById('product-name-input');
      const priceInput = document.getElementById('product-price-input');
      const addBtn = document.getElementById('add-product-btn');
      const updateBtn = document.getElementById('update-product-btn');
      const tableBody = document.getElementById('table-body');

      // 1. Khởi tạo mảng sản phẩm từ localStorage hoặc mảng rỗng
      let products = JSON.parse(localStorage.getItem('myProducts')) || [
          { id: 1, name: "Bàn phím cơ", price: 1200000 },
          { id: 2, name: "Máy tính bàn", price: 15000000 },
          { id: 3, name: "Laptop cơ bản", price: 22000000 }
      ];

      // 2. Hàm lưu vào localStorage
      function saveToStorage() {
          localStorage.setItem('myProducts', JSON.stringify(products));
      }

      function formatCurrency(num) {
          return new Intl.NumberFormat('vi-VN').format(num);
      }

      // 3. Hàm render toàn bộ bảng
      function renderTable() {
          tableBody.innerHTML = '';
          products.forEach((product) => {
              const tr = document.createElement('tr');
              tr.className = "border-b border-gray-200";
              tr.innerHTML = `
                <td class="p-3">${product.id}</td>
                <td class="p-3 font-medium text-gray-700">${product.name}</td>
                <td class="p-3">${formatCurrency(product.price)}</td>
                <td class="p-3 flex gap-2">
                    <button onclick="editProduct(${product.id})" class="bg-[#f1b418] text-white px-4 py-1 rounded hover:bg-yellow-600 transition">Sửa</button>
                    <button onclick="deleteProduct(${product.id})" class="bg-[#eb4d4b] text-white px-4 py-1 rounded hover:bg-red-600 transition">Xóa</button>
                </td>
              `;
              tableBody.appendChild(tr);
          });
      }

      // 4. Thêm sản phẩm
      addBtn.onclick = function() {
          const name = nameInput.value.trim();
          const price = parseInt(priceInput.value);
          if (!name || isNaN(price)) return alert("Nhập đủ thông tin");

          const newProduct = {
              id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
              name: name,
              price: price
          };

          products.push(newProduct);
          saveToStorage();
          renderTable();
          nameInput.value = ''; priceInput.value = '';
      };

      // 5. Chuẩn bị sửa
      let idEditing = null;
      window.editProduct = function(id) {
          const product = products.find(p => p.id === id);
          nameInput.value = product.name;
          priceInput.value = product.price;
          idEditing = id;

          addBtn.classList.add('hidden');
          updateBtn.classList.remove('hidden');
      };

      // 6. Cập nhật sản phẩm
      updateBtn.onclick = function() {
          const name = nameInput.value.trim();
          const price = parseInt(priceInput.value);
          
          products = products.map(p => p.id === idEditing ? { ...p, name, price } : p);
          
          saveToStorage();
          renderTable();
          resetForm();
      };

      // 7. Xóa sản phẩm
      window.deleteProduct = function(id) {
          if (confirm("Bạn muốn xóa sản phẩm này?")) {
              products = products.filter(p => p.id !== id);
              saveToStorage();
              renderTable();
          }
      };

      function resetForm() {
          nameInput.value = ''; priceInput.value = '';
          idEditing = null;
          addBtn.classList.remove('hidden');
          updateBtn.classList.add('hidden');
      }

      // Khởi chạy lần đầu
      renderTable();