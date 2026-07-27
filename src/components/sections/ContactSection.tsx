import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";


function ContactSection() {

  return (
    <section
      id="contacto"
      className="py-24 bg-slate-950 text-white"
    >

      <Container>

        <div className="max-w-3xl">

          <SectionTitle
            theme="dark"
            title="Hablemos sobre automatización"
            description="Cuéntame qué proceso consume tiempo en tu empresa y revisemos cómo podría mejorarse mediante tecnología."
          />


          <form className="mt-10 grid gap-5">


            <input            
              type="text"
              placeholder="Nombre"
              className="rounded-lg px-4 py-3 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            <input
              type="email"
              placeholder="Correo electrónico"
              className="rounded-lg px-4 py-3 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            <input
              type="text"
              placeholder="Empresa"
              className="rounded-lg px-4 py-3 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            <select
              className="rounded-lg px-4 py-3 bg-white text-slate-900"
            >

              <option>
                Tipo de automatización que necesita
              </option>

              <option>
                Seguimiento de clientes
              </option>

              <option>
                Gestión de tareas internas
              </option>

              <option>
                Reportes automáticos
              </option>

              <option>
                Inventarios
              </option>

              <option>
                Otro proceso
              </option>

            </select>


            <textarea
              rows={5}
              placeholder="Describe brevemente el proceso que quieres mejorar"
              className="rounded-lg px-4 py-3 bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            <div className="mt-4">

              <Button>
                Enviar solicitud
              </Button>

            </div>


          </form>


        </div>


      </Container>

    </section>
  );
}

export default ContactSection;