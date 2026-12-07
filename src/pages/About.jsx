import { Link } from "react-router-dom";

// Information about what the app does, privacy guarantees, limits, and credits
export default function About() {
  return (
    <article className="card about-card">
      <h1>About &amp; Privacy</h1>

      <section>
        <h2>What this app does</h2>
        <p>
          Medical Report Simplifier turns confusing lab report numbers into
          calm, everyday language. It highlights which values are low, normal, or
          high compared to printed ranges and suggests helpful questions you can
          carry to your doctor&apos;s appointment.
        </p>
      </section>

      <section>
        <h2>Not a diagnosis or medical advice</h2>
        <p>
          This tool only explains lab terms in general words. It never gives a
          medical diagnosis, and it never suggests medicines, doses, or diets.
          Always discuss your report with a qualified doctor who knows your
          health history.
        </p>
      </section>

      <section>
        <h2>Your privacy</h2>
        <p>
          Your uploaded report is used only to create the explanation and is
          deleted right after processing. Nothing is saved in a database or in
          your browser&apos;s storage, and there are no user accounts or report
          histories. Refreshing or closing the page clears your results.
        </p>
      </section>

      <section>
        <h2>Limits</h2>
        <ul>
          <li>
            Blurry, dark, or cropped phone photos can cause values to be misread
            or marked unreadable.
          </li>
          <li>
            Explanations are based on general adult reference ranges and may not
            apply to children, pregnancy, or special medical conditions.
          </li>
          <li>
            This tool is for understanding your report only and is not a
            substitute for a doctor.
          </li>
        </ul>
      </section>

      <section>
        <h2>Credits</h2>
        <p>
          Built with open-source libraries including React, React Router,
          Supabase JS, and Vite, alongside AI-assisted document reading and
          plain-language explanation tools.
        </p>
      </section>

      <div>
        <Link to="/" className="btn btn-primary">
          Upload a report
        </Link>
      </div>
    </article>
  );
}

