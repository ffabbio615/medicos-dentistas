import type { MouseEvent } from "react";
import "./BeAVolunteer.scss";



export default function BeAVolunteer() {

    const volunteerTasks = [
        {
            title: "Impacto Direto",
            description: "Sua dedicação salva vidas e transforma comunidades",
        },
        {
            title: "Crescimento Pessoal",
            description: "Desenvolva habilidades e cresça profissionalmente",
        },
        {
            title: "Comunidade",
            description: "Faça parte de uma rede de profissionais comprometidos",
        },
    ];

    function sendForm(e: MouseEvent){
        e.preventDefault();
        const name = document.getElementById("txtName") as HTMLInputElement | null;
        const email = document.getElementById("txtEmail") as HTMLInputElement | null;
        const tel = document.getElementById("txtTel") as HTMLInputElement | null;
        const message = document.getElementById("txtMessage") as HTMLInputElement | null;

        if (name && email && tel){
            if(name.value !== "" && email.value !== "" && tel.value !== ""){
                alert("Formulário enviado com sucesso!");
                if (message) clearFields(name, email, tel, message);
                clearFields(name, email, tel);
            }else{
                alert("Preencha o formulário corretamente!");
            }
        }
    }

    const clearFields = (name: HTMLInputElement, email: HTMLInputElement, tel: HTMLInputElement, message?: HTMLInputElement) =>{
        if (name && email && tel){
            name.value = "";
            email.value = "";
            tel.value = "";
            if (message) message.value = "";
        }
    }

    return (
        <>
            <section className="be-volunteer-section">
                <div className="volunteer-title-container">
                    <h1>Seja voluntário</h1>
                    <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>
                </div>
                <div className="volunteer-tasks-container">
                    {
                        volunteerTasks.map((task, index) => (
                            <div key={index} className="task-item">
                                <p className="task-title">{task.title}</p>
                                <p className="task-description">{task.description}</p>
                            </div>
                        ))
                    }
                </div>
            </section>

            <section className="volunteer-registration-section">
                <form className="volunteer-form" method="post">
                    <p className="form-title">Inscrição para Voluntários</p>
                    <label htmlFor="txtName">Dados Pessoais</label>
                    <input id="txtName" type="text" placeholder="Seu Nome *"></input>
                    <input id="txtEmail" type="email" placeholder="Seu E-mail *"></input>
                    <input id="txtTel" type="number" placeholder="Seu Telefone *"></input>
                    <label htmlFor="txtMessage">Mensagem Adicional</label>
                    <textarea id="txtMessage" placeholder="Conte-nos porque você que ser voluntário..."></textarea>
                    <p className="form-advise-text">Entraremos em contato para mais informações</p>
                    <button onClick={(e)=> sendForm(e)}>Enviar Inscrição</button>
                </form>
            </section>
        </>
    );
}