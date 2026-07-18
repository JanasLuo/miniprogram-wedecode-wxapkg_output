$gwx72_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_63 || [];
function gz$gwx72_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-ticket-container'])
Z([3,'e-ticket-info'])
Z([3,'ticket-info'])
Z([3,'name-container'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'firstTicket']],[3,'passengerName']]])
Z([3,'entrance'])
Z([3,'sub-title'])
Z([3,'检票口：'])
Z([3,'sub-content'])
Z([a,[[6],[[7],[3,'firstTicket']],[3,'checkIn']]])
Z([3,'seat-num'])
Z(z[7])
Z([3,'座位号：'])
Z(z[9])
Z([a,[[6],[[7],[3,'firstTicket']],[3,'seatNo']]])
Z([3,'code-container'])
Z([3,'showETicketModal'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'1']],[1,'qr-code'],[1,'bar-code']])
Z([a,[3,'data:image/png;base64,'],[[6],[[7],[3,'firstTicket']],[3,'qrCodeBase64']]])
Z([[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'2']])
Z([3,'bar-number'])
Z([a,[[6],[[7],[3,'firstTicket']],[3,'qrCode']]])
Z([[7],[3,'btnText']])
Z(z[17])
Z([3,'btn-text'])
Z([a,[[7],[3,'btnText']]])
Z([[7],[3,'isShowTicketModal']])
Z([3,'e-ticket-modal'])
Z([3,'e-ticket-modal-mask'])
Z([a,[3,'e-ticket-modal-view '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'1']],[1,'qr-code-modal-view'],[1,'bar-code-modal-view']]])
Z([[2,'==='],[[6],[[7],[3,'ticketListInfo']],[3,'length']],[1,1]])
Z([[8],'ticket',[[7],[3,'ticket']]])
Z([3,'e-ticket-slide'])
Z([3,'handleSwiperIndexChange'])
Z([3,'swiper-container'])
Z([3,'easeOutCubic'])
Z([3,'68rpx'])
Z(z[37])
Z([3,'ticket'])
Z([[7],[3,'ticketListInfo']])
Z([3,'index'])
Z([[9],[[9],[[8],'ticket',[[7],[3,'ticket']]],[[8],'index',[[7],[3,'index']]]],[[8],'swiperCurrent',[[7],[3,'swiperCurrent']]]])
Z(z[33])
Z([[2,'>'],[[6],[[7],[3,'ticketListInfo']],[3,'length']],[1,1]])
Z([3,'dots'])
Z(z[40])
Z([3,'unique'])
Z([a,[3,'dot'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'swiperCurrent']]],[1,' active'],[1,'']]])
Z([3,'closeTicketModal'])
Z([3,'e-ticket-modal-view-close'])
Z([3,'https://p0.meituan.net/travelcube/b5305f72b3121846bdec351f369a801c4113.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_63=true;
var x=['./bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml','./slide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_63_1()
var xA4B=e_[x[0]].i
_ai(xA4B,x[1],e_,x[0],1,1)
var oB4B=_n('view')
var cD4B=_n('view')
_rz(z,cD4B,'class',0,e,s,gg)
var oF4B=_n('view')
_rz(z,oF4B,'class',1,e,s,gg)
var cG4B=_n('view')
_rz(z,cG4B,'class',2,e,s,gg)
var oH4B=_n('view')
_rz(z,oH4B,'class',3,e,s,gg)
var lI4B=_n('text')
_rz(z,lI4B,'class',4,e,s,gg)
var aJ4B=_oz(z,5,e,s,gg)
_(lI4B,aJ4B)
_(oH4B,lI4B)
_(cG4B,oH4B)
var tK4B=_n('view')
_rz(z,tK4B,'class',6,e,s,gg)
var eL4B=_n('text')
_rz(z,eL4B,'class',7,e,s,gg)
var bM4B=_oz(z,8,e,s,gg)
_(eL4B,bM4B)
_(tK4B,eL4B)
var oN4B=_n('text')
_rz(z,oN4B,'class',9,e,s,gg)
var xO4B=_oz(z,10,e,s,gg)
_(oN4B,xO4B)
_(tK4B,oN4B)
_(cG4B,tK4B)
var oP4B=_n('view')
_rz(z,oP4B,'class',11,e,s,gg)
var fQ4B=_n('text')
_rz(z,fQ4B,'class',12,e,s,gg)
var cR4B=_oz(z,13,e,s,gg)
_(fQ4B,cR4B)
_(oP4B,fQ4B)
var hS4B=_n('text')
_rz(z,hS4B,'class',14,e,s,gg)
var oT4B=_oz(z,15,e,s,gg)
_(hS4B,oT4B)
_(oP4B,hS4B)
_(cG4B,oP4B)
_(oF4B,cG4B)
var cU4B=_n('view')
_rz(z,cU4B,'class',16,e,s,gg)
var lW4B=_mz(z,'image',['catchtap',17,'class',1,'src',2],[],e,s,gg)
_(cU4B,lW4B)
var oV4B=_v()
_(cU4B,oV4B)
if(_oz(z,20,e,s,gg)){oV4B.wxVkey=1
var aX4B=_n('view')
_rz(z,aX4B,'class',21,e,s,gg)
var tY4B=_n('text')
var eZ4B=_oz(z,22,e,s,gg)
_(tY4B,eZ4B)
_(aX4B,tY4B)
_(oV4B,aX4B)
}
oV4B.wxXCkey=1
_(oF4B,cU4B)
_(cD4B,oF4B)
var hE4B=_v()
_(cD4B,hE4B)
if(_oz(z,23,e,s,gg)){hE4B.wxVkey=1
var b14B=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var o24B=_oz(z,26,e,s,gg)
_(b14B,o24B)
_(hE4B,b14B)
}
hE4B.wxXCkey=1
_(oB4B,cD4B)
var fC4B=_v()
_(oB4B,fC4B)
if(_oz(z,27,e,s,gg)){fC4B.wxVkey=1
var x34B=_n('view')
_rz(z,x34B,'class',28,e,s,gg)
var o44B=_n('view')
_rz(z,o44B,'class',29,e,s,gg)
_(x34B,o44B)
var f54B=_n('view')
_rz(z,f54B,'class',30,e,s,gg)
var c64B=_v()
_(f54B,c64B)
if(_oz(z,31,e,s,gg)){c64B.wxVkey=1
var o84B=_v()
_(c64B,o84B)
var c94B=_oz(z,33,e,s,gg)
var o04B=_gd(x[0],c94B,e_,d_)
if(o04B){
var lA5B=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
o84B.wxXCkey=3
o04B(lA5B,lA5B,o84B,gg)
gg.f=cur_globalf
}
else _w(c94B,x[0],1,1191)
}
else{c64B.wxVkey=2
var aB5B=_mz(z,'swiper',['bindchange',34,'class',1,'easingFunction',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var tC5B=_v()
_(aB5B,tC5B)
var eD5B=function(oF5B,bE5B,xG5B,gg){
var fI5B=_n('swiper-item')
var cJ5B=_v()
_(fI5B,cJ5B)
var hK5B=_oz(z,43,oF5B,bE5B,gg)
var oL5B=_gd(x[0],hK5B,e_,d_)
if(oL5B){
var cM5B=_1z(z,42,oF5B,bE5B,gg) || {}
var cur_globalf=gg.f
cJ5B.wxXCkey=3
oL5B(cM5B,cM5B,cJ5B,gg)
gg.f=cur_globalf
}
else _w(hK5B,x[0],1,1491)
_(xG5B,fI5B)
return xG5B
}
tC5B.wxXCkey=2
_2z(z,40,eD5B,e,s,gg,tC5B,'ticket','index','index')
_(c64B,aB5B)
}
var h74B=_v()
_(f54B,h74B)
if(_oz(z,44,e,s,gg)){h74B.wxVkey=1
var oN5B=_n('view')
_rz(z,oN5B,'class',45,e,s,gg)
var lO5B=_v()
_(oN5B,lO5B)
var aP5B=function(eR5B,tQ5B,bS5B,gg){
var xU5B=_n('view')
_rz(z,xU5B,'class',48,eR5B,tQ5B,gg)
_(bS5B,xU5B)
return bS5B
}
lO5B.wxXCkey=2
_2z(z,46,aP5B,e,s,gg,lO5B,'item','index','unique')
_(h74B,oN5B)
}
var oV5B=_mz(z,'image',['catchtap',49,'class',1,'src',2],[],e,s,gg)
_(f54B,oV5B)
c64B.wxXCkey=1
h74B.wxXCkey=1
_(x34B,f54B)
_(fC4B,x34B)
}
fC4B.wxXCkey=1
fC4B.wxXCkey=3
_(r,oB4B)
xA4B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_63";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'] = [$gwx72_XC_63, './bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'] = $gwx72_XC_63( './bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/index.wxss'] = setCssToHead([".",[1],"e-ticket-info{background-color:#fafafa;border-radius:",[0,12],";margin-top:",[0,24],";padding:",[0,28]," ",[0,30],"}\n.",[1],"ticket-info{align-items:center;display:flex;justify-content:space-between}\n.",[1],"ticket-info .",[1],"name-container{max-width:",[0,104],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"ticket-info .",[1],"name-container .",[1],"name{color:#333;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,37],";text-align:left}\n.",[1],"ticket-info .",[1],"sub-title{color:rgba(0,0,0,.6);font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400}\n.",[1],"ticket-info .",[1],"sub-content{color:#000;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:400}\n.",[1],"code-container{margin-top:",[0,24],";min-height:",[0,114],";text-align:center}\n.",[1],"qr-code{height:",[0,200],";width:",[0,200],"}\n.",[1],"bar-code{height:",[0,114],";width:",[0,281],"}\n.",[1],"bar-number{color:#222;font-size:",[0,28],";line-height:",[0,28],";margin-top:",[0,4],"}\n.",[1],"bar-number,.",[1],"e-ticket-container .",[1],"btn-text{font-family:PingFangSC-Regular;font-weight:400}\n.",[1],"e-ticket-container .",[1],"btn-text{color:rgba(0,0,0,.6);font-size:",[0,26],";line-height:",[0,37],";margin-top:",[0,30],";text-align:center;width:100%}\n.",[1],"e-ticket-modal-mask{background:#000;height:100%;left:0;opacity:.6;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"e-ticket-modal-view{box-sizing:border-box;font-family:PingFangSC-Regular;left:0;position:fixed;text-align:center;width:100%;z-index:105}\n.",[1],"qr-code-modal-view{height:",[0,770],";top:calc(50% - ",[0,385],")}\n.",[1],"bar-code-modal-view{height:",[0,504],";top:calc(50% - ",[0,252],")}\n.",[1],"swiper-container{height:100%}\n.",[1],"dots{bottom:",[0,-30],";display:flex;justify-content:center;left:0;position:absolute;right:0}\n.",[1],"dot{background:#fff;border-radius:",[0,5],";height:",[0,10],";margin:0 ",[0,8],";opacity:.24;transition:all .6s;width:",[0,20],"}\n.",[1],"dot.",[1],"active{opacity:1;width:",[0,32],"}\n.",[1],"slide-container{background:#fff;border-radius:",[0,42],";box-sizing:border-box;height:100%;margin:0 auto;padding:",[0,48]," ",[0,60]," ",[0,60],";text-align:center;transition:all .5s ease-in-out;width:",[0,614],"}\n.",[1],"slide-inactive{transform:scale(.88)!important}\n.",[1],"slide-title{color:rgba(0,0,0,.84);font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600;letter-spacing:0;line-height:",[0,57],";text-align:center}\n.",[1],"slide-ticket-info{align-items:center;display:flex;justify-content:space-between;margin:",[0,36]," 0 ",[0,30],"}\n.",[1],"slide-ticket-info .",[1],"sub-title{color:rgba(0,0,0,.6);font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;text-align:left}\n.",[1],"slide-ticket-info .",[1],"sub-content{color:#333;font-family:MTfin-Regular3.0;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";text-align:left}\n.",[1],"slide-qr-container{align-items:center;background:#fff;border:1px solid #e5e5e5;border-radius:12px;display:flex;height:",[0,494],";justify-content:center;width:",[0,494],"}\n.",[1],"slide-qr-code{height:",[0,414],";width:",[0,414],"}\n.",[1],"slide-bar-code{height:",[0,150],";width:",[0,494],"}\n.",[1],"slide-bar-number{color:#222;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;line-height:",[0,36],";margin-top:",[0,18],"}\n.",[1],"e-ticket-modal-view-close{height:",[0,60],";margin-top:",[0,80],";width:",[0,60],"}\n",],undefined,{path:"./bus-miniprogram/pages/order-detail/components/e-ticket/index.wxss"});
}