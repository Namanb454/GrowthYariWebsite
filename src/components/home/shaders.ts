/**
 * The hero landscape. Every applicant is three bars standing on the floor.
 * As the page scrolls (`m` goes from 0 to 1) the same bars fly together and become the cells of one call's voice print.
 */
const head = `#version 300 es
precision highp float;precision highp int;
float h1(float n){return fract(sin(n*12.9898+4.1)*4375.5453);}
vec3 rp(float p,float x){x=clamp(x,0.,1.)*3.;vec3 n=vec3(.0824,.0471,.1059);
 vec3 a=x<1.?mix(n,vec3(.243,.173,.408),x):x<2.?mix(vec3(.243,.173,.408),vec3(.537,.443,.831),x-1.):mix(vec3(.537,.443,.831),vec3(.871,.831,1.),x-2.);
 vec3 b=x<1.?mix(n,vec3(.463,.110,.282),x):x<2.?mix(vec3(.463,.110,.282),vec3(1.,.408,.510),x-1.):mix(vec3(1.,.408,.510),vec3(1.,.925,.910),x-2.);return mix(a,b,p);}
`;

export const barsVertex = (seatX: number, seatZ: number, front: number) => `${head}layout(location=0)in vec3 p;layout(location=1)in vec3 nr;uniform sampler2D S;uniform float t,T,m,mir,lvl,dim;uniform vec3 en,ptr;uniform vec4 rect;uniform mat4 P;uniform vec2 spk,foc[4];uniform float amt[4];uniform ivec4 G;
out vec3 col;
void main(){int i=gl_InstanceID,a=i/3;float b=float(i%3)-1.,A=float(a),H=h1(A),H2=h1(A+517.);
 float gx=float(a%G.z),gz=float(a/G.z),far=gz/float(G.w);
 vec2 c=vec2((gx-float(G.z-1)*.5+mod(gz,2.)*.5)*${seatX},${front}-gz*${seatZ});
 float d=distance(c,spk),near=exp(-d*d/.045),pool=exp(-d*d/1.5)*lvl,E=en.y;
 float act=smoothstep(.55,1.,sin(t*.42+H*44.)),beat=abs(sin(t*(3.+H*4.)+A*1.7+b*2.1));
 float ring=lvl*exp(-d*.62)*(.5+.5*sin(d*6.-t*6.5))*(.35+E);
 float mouse=ptr.z*exp(-dot(c-ptr.xy,c-ptr.xy)/.16);
 float eb=b<-.5?en.x:b>.5?en.z:en.y;
 float hh=.045+.035*beat+act*(1.-min(1.,pool*1.3))*(.07+.15*beat)*(b==0.?1.2:.8)+ring*.2*(.6+.4*H2)+pool*(1.-near)*E*.1*H2+near*lvl*(.2+eb*.8)+mouse*(.16+.22*beat);
 float wide=1.+near*lvl*1.15;
 vec3 w=vec3(c.x+b*.046*wide+p.x*.03*wide,(p.y+.5)*hh*mir,c.y+p.z*.03*wide);
 float k=smoothstep(H*.38,.62+H*.38,m);
 vec4 q=P*vec4(w,1.);vec3 n=q.xyz/q.w;
 int cx=i%G.x,cy=i/G.x;float u=(float(cx)+.5)/float(G.x),v=(float(cy)+.5)/float(G.y);
 vec3 f=vec3(rect.x+(u*2.-1.)*rect.z+p.x*2.*rect.z/float(G.x)*.84,rect.y+(v*2.-1.)*rect.w+p.y*2.*rect.w/float(G.y)*.84,-p.z*.01);
 float arc=sin(k*3.1416);vec3 o=mix(n,f,k);o.xy+=arc*vec2((H-.5)*.34,(H2-.35)*.42);
 gl_Position=vec4(o,1.);
 float y=p.y+.5,warm=clamp(pool*1.15,0.,1.);
 float lum=.13+y*(.16+act*.38+mouse*.5)+ring*.22*y+pool*(.16+.3*y)+near*lvl*(.3+.28*y);
 vec3 cr=mix(rp(0.,lum),rp(1.,lum),warm)*(nr.y>.5?1.18:abs(nr.x)>.5?.66:1.);
 float fog=smoothstep(1.02,.38,far);vec3 nt=vec3(.0824,.0471,.1059);cr=mix(nt,cr,fog);
 if(mir<0.)cr=mix(nt,cr,.34*(1.-y*.8)*(1.-smoothstep(0.,.25,m)));
 vec4 s=texelFetch(S,ivec2(cx,cy),0);float tt=u*T,ev=0.;
 for(int j=0;j<4;j++)ev=max(ev,amt[j]*smoothstep(foc[j].x-.12,foc[j].x+.02,tt)*(1.-smoothstep(foc[j].y-.02,foc[j].y+.12,tt)));
 vec3 fl=rp(s.g,.09+pow(s.r,.8)*1.05);fl=mix(fl,mix(nt,fl,.26),dim*(1.-ev));
 col=mix(cr,fl,smoothstep(.3,.95,k));}`;

export const barsFragment = `#version 300 es
precision highp float;in vec3 col;out vec4 o;void main(){o=vec4(col,1.);}`;

/** The light the speaker throws on the floor. */
export const floorVertex = `${head}layout(location=0)in vec3 p;uniform mat4 P;out vec2 g;void main(){g=vec2(p.x*14.,p.z*10.-1.2);gl_Position=P*vec4(g.x,0.,g.y,1.);}`;
export const floorFragment = `${head}in vec2 g;uniform vec2 spk;uniform float lvl,t,m;uniform vec3 en;out vec4 o;void main(){float d=distance(g,spk);
 float a=exp(-d*d/1.1)*(.16+.3*en.y)+exp(-d*.8)*.09*pow(.5+.5*sin(d*6.-t*6.5),6.)*(.4+en.y);o=vec4(vec3(1.,.36,.47)*a*lvl*(1.-smoothstep(0.,.3,m)),0.);}`;
