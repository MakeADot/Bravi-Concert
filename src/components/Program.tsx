import { EyeOff } from 'lucide-react';
import { findPrograms } from '../data/programs';
import { findSession } from '../data/sessions';

function programCaption(sessionId: string) {
  const session = findSession(sessionId);
  if (!session) return '곡 리스트';
  const [, month, day] = session.date.split('-');
  return `${Number(month)}월 ${Number(day)}일 곡 리스트`;
}

export default function Program({ sessionId }: { sessionId: string }) {
  const programs = findPrograms(sessionId);

  return (
    <section id="program" className="py-16 px-6 max-w-screen-md mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight">곡 리스트</h2>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{programCaption(sessionId)}</caption>
          <thead>
            <tr className="border-b border-bravi-line text-xs text-bravi-ink/45">
              <th scope="col" className="w-14 px-4 py-3 font-medium sm:px-5">
                No.
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                곡명
              </th>
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell sm:px-5">
                작곡 · 출처
              </th>
            </tr>
          </thead>
          <tbody>
            {programs.map((item) => (
              <tr key={item.id} className="border-b border-white/10 align-top">
                <th scope="row" className="px-4 py-2.5 font-mono text-sm font-medium text-bravi-deep sm:px-5">
                  {String(item.id).padStart(2, '0')}
                </th>
                <td className="px-3 py-2.5">
                  <span className="font-semibold text-bravi-ink">{item.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-bravi-ink/60 sm:hidden">
                    {item.source}
                    {item.note && <span className="mt-0.5 block text-bravi-ink/55">{item.note}</span>}
                  </span>
                </td>
                <td className="hidden px-4 py-2.5 text-bravi-ink/60 sm:table-cell sm:px-5">
                  {item.source}
                  {item.note && <span className="mt-0.5 block text-xs leading-relaxed text-bravi-ink/55">{item.note}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="encore-veil">
          <div className="relative z-10 px-4 py-3 sm:px-5">
            <span className="sr-only">
              앵콜은 곡명을 공개하지 않습니다. 공연이 끝나면 힘찬 박수를 보내 주세요. 박수가 이어지면 앵콜 한 곡을 더 들려드립니다.
            </span>
            <div aria-hidden="true">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-mono text-sm text-bravi-deep/80">Encore</span>
                <span className="font-semibold text-bravi-ink">앵콜</span>
                <span className="inline-flex items-center gap-1 rounded-md border border-bravi-deep/25 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-bravi-deep">
                  <EyeOff className="h-3 w-3" />
                  비공개
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-bravi-ink/75 sm:text-sm">
                공연이 끝나면 힘찬 박수를 보내 주세요. 박수가 이어지면 앵콜 한 곡을 더 들려드립니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
