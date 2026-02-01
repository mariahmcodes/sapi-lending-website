// /src/app/api/submit-form/route.ts
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { formType, formData } = body || {};

    console.log("📩 Novo envio recebido:", formType, formData);

    if (!formType || !formData) {
      return NextResponse.json(
        { ok: false, error: "Dados inválidos." },
        { status: 400 }
      );
    }

    let subject = "";
    let htmlBody = "";

    // =========================
    // CRÉDITO
    // =========================
    if (formType === "CREDITO") {
      subject = "Nova solicitação de crédito";

      htmlBody = `
        <h2>Nova Solicitação de Crédito</h2>
        <p><strong>Nome:</strong> ${formData.nome}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Telefone:</strong> ${formData.telefone}</p>
        <p><strong>CPF:</strong> ${formData.cpf}</p>
        <p><strong>Empresa:</strong> ${formData.empresa}</p>
        <p><strong>CNPJ:</strong> ${formData.cnpj}</p>
        <p><strong>Valor desejado:</strong> ${formData.valor}</p>
        <p><strong>Prazo:</strong> ${formData.prazo} meses</p>
        <p><strong>Motivo:</strong> ${formData.motivo}</p>
        ${
          formData.mensagem
            ? `<p><strong>Mensagem:</strong> ${formData.mensagem}</p>`
            : ""
        }
      `;
    }

    // =========================
    // PARCERIA
    // =========================
    else if (formType === "PARCERIA") {
      subject = "Nova inscrição de parceria";

      htmlBody = `
        <h2>Nova Inscrição de Parceria</h2>
        <p><strong>Nome:</strong> ${formData.nome}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Telefone:</strong> ${formData.telefone}</p>
        <p><strong>Empresa:</strong> ${formData.nomeEmpresa}</p>
        <p><strong>Área de atuação:</strong> ${formData.areaAtuacao}</p>
        ${
          formData.mensagem
            ? `<p><strong>Mensagem:</strong> ${formData.mensagem}</p>`
            : ""
        }
      `;
    } else {
      return NextResponse.json(
        { ok: false, error: "Tipo de formulário inválido." },
        { status: 400 }
      );
    }

    // =========================
    // ENVIO COM RESEND
    // =========================
    await resend.emails.send({
  from: "Sapi Lending <jdi@sapilending.com>", 
  to: "client@sapilending.com",                   
  replyTo: formData.email,                        
  subject,
  html: htmlBody,
});


    console.log("✅ Email enviado com sucesso!");
    return NextResponse.json({ ok: true });

  } catch (err: any) {
    console.error("❌ Erro no envio:", err);
    return NextResponse.json(
      { ok: false, error: "Erro interno no servidor." },
      { status: 500 }
    );
  }
}
