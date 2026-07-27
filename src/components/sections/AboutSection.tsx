import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";


function AboutSection() {

  const highlights = [
    {
      title: "Experiencia empresarial",
      description:
        "He trabajado dentro de organizaciones donde pude conocer de primera mano los retos operativos, la gestión diaria y la importancia de procesos ordenados.",
    },
    {
      title: "Aprendizaje autodidacta",
      description:
        "He desarrollado conocimientos en desarrollo web, automatización, integración de herramientas y creación de soluciones digitales.",
    },
    {
      title: "Filosofía profesional",
      description:
        "Creo que la tecnología debe simplificar el trabajo de las personas y ayudar a las empresas a tomar mejores decisiones.",
    },
  ];


  return (
    <section
      id="sobre-mi"
      className="py-24 bg-white"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Sobre mí</p>
          <SectionTitle
            title="Mi historia y motivación"
            description="Una combinación de experiencia operativa, curiosidad tecnológica y enfoque en mejora de procesos."
            centered
          />
        </div>

        <div className="mb-16 max-w-3xl mx-auto text-center">

          <p className="text-lg text-slate-600 leading-relaxed">
            Soy una persona orientada a identificar problemas, ordenar procesos y buscar soluciones mediante tecnología.
            Mi objetivo es ayudar a empresas a reducir tareas manuales, mejorar la organización y aprovechar mejor su información.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {highlights.map((item) => (

            <Card key={item.title}>

              <h3 className="text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {item.description}
              </p>

            </Card>

          ))}

        </div>


      </Container>

    </section>
  );
}

export default AboutSection;


          {highlights.map((item) => (

            <Card key={item.title}>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>


              <p className="mt-4 text-slate-600">
                {item.description}
              </p>


            </Card>

          ))}


        </div>


      </Container>

    </section>
  );
}

export default AboutSection;