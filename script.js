// LOGIN

const formLogin = document.getElementById("form-login");

if (formLogin) {

    formLogin.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value;
        const senha = document.getElementById("senha").value;

        const nomeCorreto = "Lucas";
        const senhaCorreta = "2709";

        if (nome === nomeCorreto && senha === senhaCorreta) {

            alert("Login realizado com sucesso!");

            window.location.href = "home.html";

        } else {

            alert("Senha incorreta!\n\nDica: Aniversário Coconut");

        }

    });

}


// CADASTRO

const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {

    formCadastro.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("ISSO É SÓ PRA EU ESTUDAR 😭 Ignora o cadastro\n\nVocê já tem uma conta sim! Criei para você!\n\nTenta fazer login novamente");

        window.location.href = "index.html";

    });

}