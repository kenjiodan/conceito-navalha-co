// Navalha & Co. — Barbearia — interações da página
(function () {
        "use strict";

        /* ---------------- Dados do conceito ---------------- */
        var SERVICES = [
          { id: "corte", name: "Corte autoral", price: 65, duration: 45, tag: "Mais pedido",
            desc: "Consultoria de estilo, corte na tesoura e máquina, lavagem e finalização com produto premium." },
          { id: "barba", name: "Barba ritual", price: 55, duration: 40, tag: "",
            desc: "Toalha quente, desenho na navalha, óleos essenciais e massagem facial pra sair renovado." },
          { id: "combo", name: "Combo Navalha & Co.", price: 105, duration: 80, tag: "Melhor custo-benefício",
            desc: "Corte autoral + barba ritual na mesma visita, com bebida da casa inclusa. O ritual completo." },
          { id: "pigmentacao", name: "Pigmentação", price: 45, duration: 30, tag: "",
            desc: "Correção de falhas e definição do contorno do cabelo ou da barba, com resultado natural." },
          { id: "sobrancelha", name: "Sobrancelha na navalha", price: 30, duration: 15, tag: "",
            desc: "Limpeza e desenho preciso, respeitando o formato natural do seu rosto." },
          { id: "tratamento", name: "Tratamento capilar", price: 80, duration: 50, tag: "",
            desc: "Hidratação profunda, massagem no couro cabeludo e reconstrução dos fios ressecados." }
        ];

        var BARBERS = [
          { id: "rafa", name: "Rafael Costa", short: "Rafael", initials: "RC",
            desc: "Especialista em degradê, freestyle e desenhos. 9 anos de cadeira." },
          { id: "diego", name: "Diego Almeida", short: "Diego", initials: "DA",
            desc: "Mestre da barba clássica e do corte social na tesoura." },
          { id: "caio", name: "Caio Ferreira", short: "Caio", initials: "CF",
            desc: "Pigmentação, coloração e tratamentos capilares." }
        ];

        var FAQ = [
          { q: "Preciso agendar ou posso só chegar?",
            a: "Pode chegar sem agendar — sempre tentamos encaixar. Mas quem agenda pelo site tem o horário garantido e não espera na fila, principalmente no sábado." },
          { q: "Quais formas de pagamento vocês aceitam?",
            a: "Pix, cartão de crédito e débito e dinheiro. O pagamento é feito só na barbearia, depois do serviço — nada é cobrado no agendamento." },
          { q: "Posso remarcar ou cancelar meu horário?",
            a: "Pode, sem custo, avisando com até 2 horas de antecedência. Assim a gente libera o horário pra outro cliente e marca um novo pra você." },
          { q: "Vocês atendem crianças?",
            a: "Atendemos a partir dos 8 anos, sempre acompanhadas de um responsável. O corte infantil segue o mesmo ritual, com um pouco mais de paciência e conversa." },
          { q: "Quanto tempo dura o atendimento?",
            a: "O corte leva cerca de 45 minutos e o combo completo, 80. A gente reserva esse tempo só pra você, sem correria entre um cliente e outro." }
        ];

        /* ---------------- Utilidades ---------------- */
        function $(sel) { return document.querySelector(sel); }
        function money(v) { return "R$ " + v.toFixed(2).replace(".", ",").replace(",00", ""); }
        function serviceById(id) {
          for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
          return null;
        }
        function barberById(id) {
          for (var i = 0; i < BARBERS.length; i++) if (BARBERS[i].id === id) return BARBERS[i];
          return null;
        }

        var toastTimer = null;
        function toast(msg) {
          var el = $("#toast");
          el.textContent = msg;
          el.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
        }

        /* ---------------- Marquee ---------------- */
        (function buildMarquee() {
          var words = ["Corte autoral", "Barba na navalha", "Toalha quente", "Pigmentação", "Degradê perfeito", "Tratamento capilar"];
          var html = "";
          for (var r = 0; r < 2; r++) {
            for (var i = 0; i < words.length; i++) {
              html += "<span>" + words[i] + "</span><span><i>✦</i></span>";
            }
          }
          $("#marquee-track").innerHTML = html;
        })();

        /* ---------------- Serviços ---------------- */
        var servicesList = $("#services-list");
        SERVICES.forEach(function (s, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "service";
          btn.dataset.service = s.id;
          btn.setAttribute("aria-label", "Agendar " + s.name + " por " + money(s.price));
          btn.innerHTML =
            '<span class="service-top"><h3>' + s.name + "</h3>" +
            (s.tag ? '<span class="tag">' + s.tag + "</span>" : "") + "</span>" +
            "<p>" + s.desc + "</p>" +
            '<span class="service-meta">' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
              s.duration + " minutos</span>" +
            '<span class="service-price"><span class="from">a partir de</span>' +
              '<span class="value">' + money(s.price) + "</span><br />" +
              '<span class="pick">Agendar este</span></span>';
          btn.addEventListener("click", function () {
            selectService(s.id, true);
          });
          servicesList.appendChild(btn);
        });

        /* ---------------- Barbeiros ---------------- */
        var barbersList = $("#barbers-list");
        BARBERS.forEach(function (b, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "barber";
          btn.dataset.barber = b.id;
          btn.setAttribute("aria-label", "Escolher " + b.name + " no agendamento");
          btn.innerHTML =
            '<span class="avatar" aria-hidden="true">' + b.initials + "</span>" +
            "<span><h3>" + b.name + "</h3><p>" + b.desc + "</p></span>" +
            '<span class="pick">Escolher</span>';
          btn.addEventListener("click", function () {
            selectBarber(b.id, true);
          });
          barbersList.appendChild(btn);
        });

        /* ---------------- FAQ ---------------- */
        var faqList = $("#faq-list");
        FAQ.forEach(function (item, idx) {
          var wrap = document.createElement("div");
          wrap.className = "faq-item";
          var q = document.createElement("button");
          q.type = "button";
          q.className = "faq-q";
          q.setAttribute("aria-expanded", "false");
          q.innerHTML = "<span>" + item.q + '</span><span class="chev" aria-hidden="true">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>';
          var a = document.createElement("div");
          a.className = "faq-a";
          a.innerHTML = "<p>" + item.a + "</p>";
          q.addEventListener("click", function () {
            var open = wrap.classList.contains("open");
            faqList.querySelectorAll(".faq-item.open").forEach(function (el) {
              el.classList.remove("open");
              el.querySelector(".faq-a").style.maxHeight = "0px";
              el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
            });
            if (!open) {
              wrap.classList.add("open");
              a.style.maxHeight = a.scrollHeight + "px";
              q.setAttribute("aria-expanded", "true");
            }
          });
          wrap.appendChild(q);
          wrap.appendChild(a);
          faqList.appendChild(wrap);
        });

        /* ---------------- Formulário ---------------- */
        var form = $("#booking-form");
        var nameInput = $("#f-name");
        var phoneInput = $("#f-phone");
        var serviceSelect = $("#f-service");
        var barberSelect = $("#f-barber");
        var dateInput = $("#f-date");
        var slotsBox = $("#slots");
        var selectedSlot = null;

        SERVICES.forEach(function (s) {
          var opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = s.name + " — " + money(s.price);
          serviceSelect.appendChild(opt);
        });
        var noPref = document.createElement("option");
        noPref.value = "";
        noPref.textContent = "Sem preferência";
        barberSelect.appendChild(noPref);
        BARBERS.forEach(function (b) {
          var opt = document.createElement("option");
          opt.value = b.id;
          opt.textContent = b.name;
          barberSelect.appendChild(opt);
        });

        function todayISO(offsetDays) {
          var d = new Date();
          d.setDate(d.getDate() + (offsetDays || 0));
          var m = String(d.getMonth() + 1).padStart(2, "0");
          var day = String(d.getDate()).padStart(2, "0");
          return d.getFullYear() + "-" + m + "-" + day;
        }
        dateInput.min = todayISO(0);
        dateInput.max = todayISO(60);
        // pré-preenche com o próximo dia útil de atendimento (pula domingo)
        (function presetDate() {
          var d = new Date();
          if (d.getDay() === 0) d.setDate(d.getDate() + 1);
          var m = String(d.getMonth() + 1).padStart(2, "0");
          var day = String(d.getDate()).padStart(2, "0");
          dateInput.value = d.getFullYear() + "-" + m + "-" + day;
        })();

        function parseDate(value) {
          if (!value) return null;
          var parts = value.split("-");
          return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        }
        function formatDate(value) {
          var d = parseDate(value);
          if (!d) return "Escolha a data";
          var label = d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" });
          return label.replace(/\./g, "");
        }

        function buildSlots() {
          slotsBox.innerHTML = "";
          selectedSlot = null;
          var d = parseDate(dateInput.value);
          var hint = $("#date-hint");
          if (!d) {
            hint.textContent = "Escolha uma data para ver os horários livres.";
            updateSummary();
            return;
          }
          var dow = d.getDay();
          if (dow === 0) {
            hint.textContent = "Domingo a casa descansa — escolha de segunda a sábado.";
            updateSummary();
            return;
          }
          var lastHour = dow === 6 ? 17 : 19;
          hint.textContent = dow === 6
            ? "Sábado atendemos das 9h às 18h."
            : "De segunda a sexta, das 9h às 20h.";
          // alguns horários "ocupados" de forma estável por data, pra demonstração parecer real
          var seed = d.getDate() * 7 + d.getMonth() * 13 + dow * 3;
          var now = new Date();
          var isToday = dateInput.value === todayISO(0);
          var idx = 0;
          for (var h = 9; h <= lastHour; h++) {
            [0, 30].forEach(function (min) {
              if (h === lastHour && min === 30 && dow !== 6) return;
              var label = String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0");
              var btn = document.createElement("button");
              btn.type = "button";
              btn.className = "slot";
              btn.textContent = label;
              btn.dataset.slot = label;
              var busy = (seed + idx * 5) % 9 === 0 || (seed + idx * 3) % 11 === 0;
              var past = isToday && (h < now.getHours() || (h === now.getHours() && min <= now.getMinutes()));
              if (busy || past) {
                btn.disabled = true;
                btn.title = past ? "Horário já passou" : "Horário ocupado";
                btn.setAttribute("aria-label", label + (past ? " — horário já passou" : " — ocupado"));
              } else {
                btn.addEventListener("click", function () {
                  slotsBox.querySelectorAll(".slot.selected").forEach(function (el) { el.classList.remove("selected"); });
                  btn.classList.add("selected");
                  selectedSlot = label;
                  clearError("slot");
                  updateSummary();
                });
              }
              slotsBox.appendChild(btn);
              idx++;
            });
          }
          updateSummary();
        }

        function updateSummary() {
          var s = serviceById(serviceSelect.value);
          var b = barberById(barberSelect.value);
          $("#s-service").textContent = s ? s.name : "—";
          $("#s-duration").textContent = s ? s.duration + " minutos" : "—";
          $("#s-barber").textContent = b ? b.name : "Sem preferência";
          $("#s-date").textContent = formatDate(dateInput.value);
          $("#s-slot").textContent = selectedSlot || "Escolha o horário";
          $("#s-total").textContent = s ? money(s.price) : "R$ 0";
        }

        function markSelectedCards() {
          servicesList.querySelectorAll(".service").forEach(function (el) {
            el.classList.toggle("selected", el.dataset.service === serviceSelect.value);
          });
          barbersList.querySelectorAll(".barber").forEach(function (el) {
            el.classList.toggle("selected", el.dataset.barber === barberSelect.value);
          });
        }

        function goToBooking() {
          document.getElementById("agendar").scrollIntoView({ behavior: "smooth", block: "start" });
        }
        function selectService(id, scroll) {
          serviceSelect.value = id;
          markSelectedCards();
          updateSummary();
          clearError("service");
          if (scroll) {
            var s = serviceById(id);
            toast(s.name + " selecionado — agora é só escolher o horário");
            goToBooking();
          }
        }
        function selectBarber(id, scroll) {
          barberSelect.value = id;
          markSelectedCards();
          updateSummary();
          if (scroll) {
            var b = barberById(id);
            toast(b.short + " selecionado — escolha o dia e o horário");
            goToBooking();
          }
        }

        serviceSelect.addEventListener("change", function () { markSelectedCards(); updateSummary(); clearError("service"); });
        barberSelect.addEventListener("change", function () { markSelectedCards(); updateSummary(); });
        dateInput.addEventListener("change", function () { clearError("date"); buildSlots(); });

        /* máscara simples de WhatsApp */
        phoneInput.addEventListener("input", function () {
          var digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
          var out = digits;
          if (digits.length > 2) out = "(" + digits.slice(0, 2) + ") " + digits.slice(2);
          if (digits.length > 7) {
            var cut = digits.length === 11 ? 7 : 6;
            out = "(" + digits.slice(0, 2) + ") " + digits.slice(2, cut) + "-" + digits.slice(cut);
          }
          phoneInput.value = out;
          clearError("phone");
        });
        nameInput.addEventListener("input", function () { clearError("name"); });

        /* ---------------- Validação + confirmação ---------------- */
        function setError(key, msg) {
          var box = $("#e-" + key);
          if (box) { box.textContent = msg; box.classList.add("show"); }
          var input = { name: nameInput, phone: phoneInput, service: serviceSelect, date: dateInput }[key];
          if (input) input.classList.add("invalid");
        }
        function clearError(key) {
          var box = $("#e-" + key);
          if (box) { box.textContent = ""; box.classList.remove("show"); }
          var input = { name: nameInput, phone: phoneInput, service: serviceSelect, date: dateInput }[key];
          if (input) input.classList.remove("invalid");
        }

        var lastMessage = "";
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          var ok = true;
          var firstBad = null;

          var name = nameInput.value.trim();
          if (name.length < 2) { setError("name", "Conta pra gente seu nome."); ok = false; firstBad = firstBad || nameInput; }

          var digits = phoneInput.value.replace(/\D/g, "");
          if (digits.length < 10) { setError("phone", "Informe um WhatsApp válido com DDD."); ok = false; firstBad = firstBad || phoneInput; }

          var s = serviceById(serviceSelect.value);
          if (!s) { setError("service", "Escolha um serviço."); ok = false; firstBad = firstBad || serviceSelect; }

          var d = parseDate(dateInput.value);
          if (!d) { setError("date", "Escolha a data do atendimento."); ok = false; firstBad = firstBad || dateInput; }
          else if (dateInput.value < todayISO(0)) { setError("date", "Essa data já passou — escolha um dia daqui pra frente."); ok = false; firstBad = firstBad || dateInput; }
          else if (d.getDay() === 0) { setError("date", "Domingo a casa descansa — escolha de segunda a sábado."); ok = false; firstBad = firstBad || dateInput; }

          if (d && d.getDay() !== 0 && !selectedSlot) {
            setError("slot", "Escolha um horário livre acima.");
            ok = false;
          }

          if (!ok) {
            toast("Falta pouquinho — confira os campos destacados");
            if (firstBad) firstBad.focus({ preventScroll: false });
            return;
          }

          var b = barberById(barberSelect.value);
          var firstName = name.split(" ")[0];
          var code = "NC-" + Math.random().toString(36).slice(2, 6).toUpperCase();
          var dateLabel = d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });

          lastMessage =
            "Olá, Navalha & Co.! Quero agendar um horário.\n" +
            "Nome: " + name + "\n" +
            "Serviço: " + s.name + " (" + money(s.price) + ")\n" +
            "Barbeiro: " + (b ? b.name : "Sem preferência") + "\n" +
            "Data: " + dateLabel + " às " + selectedSlot + "\n" +
            "Código da reserva: " + code;

          $("#confirm-text").textContent =
            "Valeu, " + firstName + "! Seu " + s.name.toLowerCase() +
            (b ? " com " + b.short : "") + " ficou reservado para " + dateLabel +
            ", às " + selectedSlot + ". É só chegar 5 minutinhos antes.";
          $("#confirm-code").textContent = "Reserva " + code;
          $("#message-preview").textContent = lastMessage;

          form.style.display = "none";
          var conf = $("#confirmation");
          conf.classList.add("show");
          conf.scrollIntoView({ behavior: "smooth", block: "center" });
          toast("Agendamento confirmado na demonstração");
        });

        $("#copy-btn").addEventListener("click", function () {
          function done() { toast("Mensagem copiada"); }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(lastMessage).then(done, function () { fallbackCopy(); });
          } else {
            fallbackCopy();
          }
          function fallbackCopy() {
            var ta = document.createElement("textarea");
            ta.value = lastMessage;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); done(); }
            catch (e) { toast("Não consegui copiar — selecione a mensagem manualmente"); }
            document.body.removeChild(ta);
          }
        });

        $("#again-btn").addEventListener("click", function () {
          $("#confirmation").classList.remove("show");
          form.reset();
          presetDateAgain();
          buildSlots();
          markSelectedCards();
          updateSummary();
          form.style.display = "";
          goToBooking();
        });
        function presetDateAgain() {
          var d = new Date();
          if (d.getDay() === 0) d.setDate(d.getDate() + 1);
          var m = String(d.getMonth() + 1).padStart(2, "0");
          var day = String(d.getDate()).padStart(2, "0");
          dateInput.value = d.getFullYear() + "-" + m + "-" + day;
          serviceSelect.value = SERVICES[0].id;
          barberSelect.value = "";
        }

        /* estado inicial */
        serviceSelect.value = SERVICES[2].id; // combo em destaque
        buildSlots();
        markSelectedCards();
        updateSummary();

        /* ---------------- Reveal ao rolar ---------------- */
        var revealEls = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
              }
            });
          }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
          revealEls.forEach(function (el) { io.observe(el); });
        } else {
          revealEls.forEach(function (el) { el.classList.add("in"); });
        }

        /* ---------------- CTA flutuante mobile ---------------- */
        var sticky = $("#sticky-cta");
        var bookingVisible = false;
        var heroPassed = false;
        function syncSticky() {
          sticky.classList.toggle("show", heroPassed && !bookingVisible);
        }
        window.addEventListener("scroll", function () {
          heroPassed = window.scrollY > 560;
          syncSticky();
        }, { passive: true });
        if ("IntersectionObserver" in window) {
          var io2 = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) { bookingVisible = entry.isIntersecting; });
            syncSticky();
          }, { threshold: 0.08 });
          io2.observe(document.getElementById("agendar"));
        }

        $("#year").textContent = new Date().getFullYear();
      })();
