import sys
root=sys.argv[1]
p=root+'/src/components/marketplace/NavMenu.jsx'; s=open(p).read()
a='''const desktopLinks = [
  { label: "Help With a Bill", page: "cant-afford-medical-bill" },'''
assert a in s
s=s.replace(a,'''const desktopLinks = [
  { label: "Home", page: "Home", href: "/" },
  { label: "Help With a Bill", page: "cant-afford-medical-bill" },''')
a='''          {desktopLinks.map(({ label, page }) => {
            const href = createPageUrl(page);
            const active = currentPath === href.toLowerCase();'''
assert a in s
s=s.replace(a,'''          {desktopLinks.map(({ label, page, href: fixedHref }) => {
            const href = fixedHref || createPageUrl(page);
            const active = page === "Home"
              ? currentPath === "/" || currentPath === "/home"
              : currentPath === href.toLowerCase();''')
open(p,'w').write(s)

p=root+'/src/pages/Home.jsx'; s=open(p).read()
a='''              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 mb-6 sm:mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5bc8f5] shadow-[0_0_10px_#5bc8f5]" />
                The medical financing marketplace
              </motion.div>
'''
assert a in s; s=s.replace(a,'')
start=s.index('              <div className="grid sm:grid-cols-2 gap-3 max-w-xl">')
end=s.index('            {/* Product preview */}')
new='''              <div className="grid sm:grid-cols-2 gap-3 max-w-xl">
                {[
                  { to: "/cant-afford-medical-bill", path: "have_bill", icon: FileText, title: "I already have a bill", sub: "Lower it, get help, or set up a payment plan", cta: "Start here" },
                  { to: createPageUrl("Onboarding"), path: "planning", icon: CalendarClock, title: "I'm planning care", sub: "Compare financing before a procedure", cta: "Compare options" },
                ].map(({ to, path, icon: Icon, title, sub, cta }) => (
                  <Link
                    key={path}
                    to={to}
                    onClick={() => track("home_path_clicked", { path })}
                    className="group flex items-start gap-3 rounded-2xl glass p-4 sm:p-5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-none hover:bg-white hover:text-foreground hover:shadow-[0_20px_50px_-20px_rgba(19,55,236,0.7)] focus-visible:outline-none focus-visible:bg-none focus-visible:bg-white focus-visible:text-foreground active:bg-none active:bg-white active:text-foreground"
                  >
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-white flex-shrink-0 transition-colors group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{title}</span>
                      <span className="block text-sm text-white/65 mt-0.5 transition-colors group-hover:text-muted-foreground group-focus-visible:text-muted-foreground group-active:text-muted-foreground">{sub}</span>
                      <span className="inline-flex items-center gap-1 text-sm text-[#8fd8f8] font-semibold mt-2.5 transition-colors group-hover:text-primary group-focus-visible:text-primary group-active:text-primary">{cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 mt-5">
                <Link to="/ExplainMyBill" className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-foreground hover:border-white">
                  <FileSearch className="w-4 h-4 text-[#8fd8f8] group-hover:text-primary" />
                  Explain my bill <span className="text-white/50 group-hover:text-muted-foreground">· free tool</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link to={createPageUrl("Calculators")} className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-foreground hover:border-white">
                  <Calculator className="w-4 h-4 text-[#8fd8f8] group-hover:text-primary" />
                  Financial calculators
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

'''
s=s[:start]+new+s[end:]
s=s.replace('import { Shield, Star, Users, FileText, CalendarClock, ArrowRight, ArrowUpRight,','import { Shield, Star, Users, FileText, FileSearch, Calculator, CalendarClock, ArrowRight, ArrowUpRight,')
open(p,'w').write(s)
print("ok")
