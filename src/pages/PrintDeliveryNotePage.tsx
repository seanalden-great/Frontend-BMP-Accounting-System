// src/pages/PrintDeliveryNotePage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type SaleItem = {
  id: number;
  product_sku: string;
  quantity: number;
  product?: { name: string; unit?: string };
};

type Sale = {
  id: number;
  date: string;
  reference_no: string;
  notes: string;
  contact?: { name: string; address?: string; phone?: string };
  items?: SaleItem[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export default function PrintDeliveryNotePage() {
  const { id } = useParams<{ id: string }>();
  const [sale, setSale] = useState<Sale | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE}/sales`, {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((r) => r.json())
      .then((json) => {
        const list: Sale[] = json.data || [];
        const found = list.find((s) => String(s.id) === String(id)) || null;
        setSale(found);
        if (found) {
          document.title = `Surat Jalan - ${found.reference_no || `#${found.id}`}`;
          setTimeout(() => window.print(), 300);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ padding: 20 }}>Memuat Surat Jalan...</div>;
  if (!sale) return <div style={{ padding: 20 }}>Dokumen Surat Jalan tidak ditemukan.</div>;

  // Ekstrak nomor Surat Jalan dari catatan sistem
  const sjMatch = (sale.notes || "").match(/\[No\. SJ:\s*(.*?)\]/);
  const sjNumber = sjMatch ? sjMatch[1] : "-";

  const todayLong = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div style={{ fontFamily: "'Helvetica', 'Arial', sans-serif", fontSize: 11, color: "#333", margin: 0, padding: 16, background: "#fff", minHeight: "100vh" }}>
      <style>{`
        @page { size: A5 landscape; margin: 10mm; }
        @media print { .no-print { display: none !important; } }
      `}</style>

      <button
        type="button"
        className="no-print"
        onClick={() => window.print()}
        style={{
          marginBottom: 15,
          padding: "8px 12px",
          cursor: "pointer",
          background: "#333",
          color: "#fff",
          border: "none",
          borderRadius: 4,
          fontWeight: "bold",
        }}
      >
        🖨️ Cetak A5 Landscape
      </button>

      {/* HEADER */}
      <div style={{ borderBottom: "2px solid #333", paddingBottom: 8, marginBottom: 15, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: "bold", fontFamily: "'Arial Black', sans-serif" }}>
            PT. MEKATATA PERKASA MAKMUR
          </div>
          <div style={{ fontSize: 10, marginTop: 3 }}>
            Jl. Contoh Alamat Perusahaan No. 123, Kota Anda<br />
            Telp: (021) 1234-5678 | Email: admin@mekatata.com
          </div>
        </div>
        <div style={{ fontSize: 18, fontWeight: "bold", letterSpacing: 2, color: "#333", textAlign: "right", lineHeight: 1.2 }}>
          SURAT JALAN<br />
          <span style={{ fontSize: 11, fontWeight: "normal", letterSpacing: 1 }}>
            (DELIVERY NOTE)
          </span>
        </div>
      </div>

      {/* INFO GRID */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
        <div style={{ width: "48%", lineHeight: 1.5 }}>
          <p style={{ margin: "0 0 3px 0" }}>
            <strong style={{ display: "inline-block", width: 100 }}>Kepada Yth,</strong>
          </p>
          <p style={{ margin: 0, fontSize: 13 }}>
            <b>{sale.contact?.name || "-"}</b>
          </p>
          <p style={{ margin: "3px 0" }}>{sale.contact?.address || "Alamat tidak tercatat"}</p>
          <p style={{ margin: 0 }}>Telp: {sale.contact?.phone || "-"}</p>
        </div>

        <div style={{ width: "48%", lineHeight: 1.5, textAlign: "right" }}>
          <p style={{ margin: 0 }}>
            <strong>No. Pesanan (SO):</strong> {sale.reference_no || `#${sale.id}`}<br />
            <strong>No. Surat Jalan:</strong> <b>{sjNumber}</b><br />
            <strong>Tanggal Kirim:</strong> {todayLong}
          </p>
        </div>
      </div>

      <p style={{ marginBottom: 8, fontWeight: "bold" }}>
        Harap diterima dengan baik barang-barang di bawah ini:
      </p>

      {/* TABEL ITEM */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 15 }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #333", padding: "6px 8px", backgroundColor: "#f1f5f9", textAlign: "center", fontSize: 10, textTransform: "uppercase", width: "5%" }}>No.</th>
            <th style={{ border: "1px solid #333", padding: "6px 8px", backgroundColor: "#f1f5f9", textAlign: "center", fontSize: 10, textTransform: "uppercase", width: "22%" }}>Kode SKU</th>
            <th style={{ border: "1px solid #333", padding: "6px 8px", backgroundColor: "#f1f5f9", textAlign: "center", fontSize: 10, textTransform: "uppercase", width: "53%" }}>Nama Barang / Deskripsi</th>
            <th style={{ border: "1px solid #333", padding: "6px 8px", backgroundColor: "#f1f5f9", textAlign: "center", fontSize: 10, textTransform: "uppercase", width: "10%" }}>Qty</th>
            <th style={{ border: "1px solid #333", padding: "6px 8px", backgroundColor: "#f1f5f9", textAlign: "center", fontSize: 10, textTransform: "uppercase", width: "10%" }}>Satuan</th>
          </tr>
        </thead>
        <tbody>
          {(sale.items || []).map((item, idx) => (
            <tr key={item.id}>
              <td style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center" }}>
                {idx + 1}
              </td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center", fontFamily: "monospace" }}>
                {item.product_sku}
              </td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", fontWeight: "bold" }}>
                {item.product?.name || "Produk tidak dikenal"}
              </td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center", fontSize: 13, fontWeight: "bold" }}>
                {item.quantity.toLocaleString("id-ID")}
              </td>
              <td style={{ border: "1px solid #333", padding: "6px 8px", textAlign: "center" }}>
                {item.product?.unit || "Pcs"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* CATATAN */}
      <div style={{ fontSize: 9.5, fontStyle: "italic", color: "#555", lineHeight: 1.4 }}>
        Catatan: Surat Jalan ini merupakan bukti sah penyerahan fisik barang. Barang yang sudah dibeli dan diterima dengan baik tidak dapat ditukar atau dikembalikan. Risiko kerusakan/kehilangan setelah serah terima menjadi tanggung jawab pembeli sepenuhnya.
      </div>

      {/* TANDA TANGAN */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 25, textAlign: "center" }}>
        <div style={{ width: "28%" }}>
          <p style={{ margin: 0 }}>Penerima / Pelanggan,</p>
          <div style={{ borderTop: "1px solid #333", marginTop: 50, width: "90%", marginLeft: "auto", marginRight: "auto", paddingTop: 4, fontWeight: "bold", fontSize: 10 }}>
            ( Tanda Tangan &amp; Cap )
          </div>
        </div>
        <div style={{ width: "28%" }}>
          <p style={{ margin: 0 }}>Pengirim / Supir,</p>
          <div style={{ borderTop: "1px solid #333", marginTop: 50, width: "90%", marginLeft: "auto", marginRight: "auto", paddingTop: 4, fontWeight: "bold", fontSize: 10 }}>
            ( Nama Terang / Nomor Polisi )
          </div>
        </div>
        <div style={{ width: "28%" }}>
          <p style={{ margin: 0 }}>Hormat Kami,</p>
          <div style={{ borderTop: "1px solid #333", marginTop: 50, width: "90%", marginLeft: "auto", marginRight: "auto", paddingTop: 4, fontWeight: "bold", fontSize: 10 }}>
            PT. Berlian Mandiri Perkasa
          </div>
        </div>
      </div>
    </div>
  );
}