/*
 * Arama motorları ve yapay zekâ araçları için makinece okunur veri (schema.org, JSON-LD).
 * Sayfada görünmez. "<" işareti kaçırılır ki metindeki bir etiket betiği kapatamasın.
 */
interface Props {
  data: object;
}

const JsonLd = ({ data }: Props) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

export default JsonLd;
