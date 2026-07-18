$gwx15_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
function gz$gwx15_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-explain'])
Z([3,'hideExplain'])
Z([a,[3,'mt-modal mt-'],[[2,'?:'],[[7],[3,'hide']],[1,'hide'],[1,'']]])
Z([3,'list'])
Z([[7],[3,'content']])
Z([3,'mt-icon'])
Z([3,'explain'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/migrate-explain-'],[[7],[3,'index']],[3,'.png']])
Z([[7],[3,'order']])
Z([a,[3,'mt-'],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'sibarData']],[3,'orderModalShow']]],[[6],[[7],[3,'migrateExplain']],[3,'hide']]],[1,''],[1,'dontmove']]])
Z([3,'mt-panel mt-show-panel mt-first-panel'])
Z([3,'mt-show'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([[10],[[7],[3,'seatsInfo']]])
Z([3,'seats'])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]])
Z([a,[3,'mt-order-info mt-'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]],[1,''],[1,'filter-gray']]])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]])
Z([3,'mt-stamp'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'orderStatusMap']],[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'order']],[3,'uniqueStatus']]],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-finish.png']])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]])
Z([[6],[[7],[3,'exchange']],[3,'originId']])
Z([[6],[[7],[3,'exchange']],[3,'exchangeCode']])
Z([[6],[[7],[3,'exchange']],[3,'codeList']])
Z([[6],[[7],[3,'exchange']],[3,'qrcode']])
Z(z[19])
Z([a,[3,'https://wx.maoyan.com/qr?text\x3d'],z[25]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'!=='],[[6],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]],[3,'status']],[1,2]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([3,'mt-ticket-state'])
Z([[2,'=='],[[6],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]],[3,'status']],[1,1]])
Z([3,'mt-ticket-state-icon'])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-box.png'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-ticket.png'])
Z(z[31])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-fail.png'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]]])
Z(z[29])
Z(z[31])
Z(z[19])
Z([[6],[[6],[[7],[3,'abnormalStatusMap']],[[6],[[7],[3,'order']],[3,'uniqueStatus']]],[3,'icon']])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]])
Z(z[34])
Z([[2,'&&'],[[2,'!='],[[7],[3,'source']],[1,'orderlist']],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]]])
Z([[2,'||'],[[6],[[7],[3,'relation']],[3,'relatedDeal']],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']]])
Z([3,'mt-panel'])
Z([[6],[[7],[3,'relation']],[3,'relatedDeal']])
Z([3,'onTapNavi'])
Z([a,[3,'mt-related-deal '],[[2,'?:'],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']],[1,'mt-one-px-border-bottom'],[1,'']]])
Z([3,'/pt-skyline/order/order-list'])
Z([3,'mt-icon-snack'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/snack.png'])
Z([3,'mt-path'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/path.png'])
Z([[6],[[7],[3,'relation']],[3,'relatedDiscountCard']])
Z([3,'jumpToMemberCard'])
Z([3,'mt-related-deal'])
Z([[6],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']],[3,'jumpUrl']])
Z([3,'mt-icon-discount'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/discount-card.png'])
Z(z[54])
Z(z[55])
Z([[6],[[7],[3,'cinema']],[3,'id']])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'2443'])
Z([3,'mt-order mt-panel'])
Z([3,'mt-button-box'])
Z([[6],[[7],[3,'migrate']],[3,'display']])
Z([[2,'||'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']],[[6],[[7],[3,'refund']],[3,'refundProgress']]])
Z([[2,'||'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]]])
Z([3,'mt-tips-container mt-one-px-border-top'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]])
Z([3,'mt-tip-icon'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/support-'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'allow']]]],z[7][3]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]])
Z(z[74])
Z([a,z[75][1],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'allow']]]],z[7][3]])
Z([3,'onTapMap'])
Z([3,'mt-map'])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/map.png'])
Z([[6],[[7],[3,'sibarData']],[3,'orderModalShow']])
Z([3,'closeOrderModal'])
Z([3,'mt-order-modal'])
Z([3,'mt-title mt-popups mt-single-line'])
Z([3,'mt-modal-icon'])
Z([3,'mt-modal-succeed-lil'])
Z([3,'https://s0.pipi.cn/wxapp/images/order/ordermodal-success-lil.png'])
Z(z[84])
Z([3,'mt-modal-close'])
Z([3,'https://s0.pipi.cn/wxapp/images/order/ordermodal-closed.png'])
Z([3,'jumpToAdLink'])
Z([3,'mt-image'])
Z([[6],[[7],[3,'sibarData']],[3,'link']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'sibarData']],[3,'imageUrl']])
Z([[6],[[7],[3,'sibarData']],[3,'showAdLabel']])
Z([3,'mt-ad-icon'])
Z([3,'widthFix'])
Z([3,'//obj.pipi.cn/festatic/common/image/a5b381377ca02b4ccd0734d70bc9e100.png'])
Z([[10],[[7],[3,'migrateExplain']]])
Z(z[0])
Z([3,'migrateModalCancel'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'migrateModalCancel'],[1,'migrateModalConfirm']])
Z([3,'关闭'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'知道了'],[1,'查看退款进度']])
Z([[2,'!'],[[7],[3,'migrateModalShow']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]])
Z(z[29])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/checked.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_13=true;
var x=['./movie/pages/order/order.wxml','./_seats-info.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
d_[x[0]]["modal-explain"]=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
var b=x[0]+':modal-explain'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/order.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'image',['class',5,'data-id',1,'src',2],[],cF,fE,gg)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,4,oD,e,s,gg,xC,'list','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
var x3Q=e_[x[0]].i
var o4Q=e_[x[0]].j
_ai(x3Q,x[1],e_,x[0],1,1)
var f5Q=_v()
_(r,f5Q)
if(_oz(z,8,e,s,gg)){f5Q.wxVkey=1
var h7Q=_n('view')
_rz(z,h7Q,'class',9,e,s,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',10,e,s,gg)
var tCR=_n('view')
_rz(z,tCR,'class',11,e,s,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,12,e,s,gg)){eDR.wxVkey=1
}
var bER=_v()
_(tCR,bER)
var oFR=_oz(z,14,e,s,gg)
var xGR=_gd(x[0],oFR,e_,d_)
if(xGR){
var oHR=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
bER.wxXCkey=3
xGR(oHR,oHR,bER,gg)
gg.f=cur_globalf
}
else _w(oFR,x[0],1,1599)
eDR.wxXCkey=1
_(o0Q,tCR)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,15,e,s,gg)){lAR.wxVkey=1
var fIR=_n('view')
_rz(z,fIR,'class',16,e,s,gg)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,17,e,s,gg)){cJR.wxVkey=1
var oLR=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(cJR,oLR)
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,21,e,s,gg)){hKR.wxVkey=1
var cMR=_n('view')
var oNR=_v()
_(cMR,oNR)
if(_oz(z,22,e,s,gg)){oNR.wxVkey=1
}
var lOR=_v()
_(cMR,lOR)
if(_oz(z,23,e,s,gg)){lOR.wxVkey=1
}
var aPR=_v()
_(cMR,aPR)
if(_oz(z,24,e,s,gg)){aPR.wxVkey=1
}
var tQR=_v()
_(cMR,tQR)
if(_oz(z,25,e,s,gg)){tQR.wxVkey=1
var eRR=_mz(z,'image',['mode',26,'src',1],[],e,s,gg)
_(tQR,eRR)
}
oNR.wxXCkey=1
lOR.wxXCkey=1
aPR.wxXCkey=1
tQR.wxXCkey=1
tQR.wxXCkey=3
_(hKR,cMR)
}
cJR.wxXCkey=1
cJR.wxXCkey=3
hKR.wxXCkey=1
hKR.wxXCkey=3
_(lAR,fIR)
}
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,28,e,s,gg)){aBR.wxVkey=1
var bSR=_n('view')
_rz(z,bSR,'class',29,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,30,e,s,gg)){oTR.wxVkey=1
var xUR=_n('view')
var oVR=_mz(z,'image',['class',31,'mode',1,'src',2],[],e,s,gg)
_(xUR,oVR)
var fWR=_n('image')
_rz(z,fWR,'src',34,e,s,gg)
_(xUR,fWR)
_(oTR,xUR)
}
else{oTR.wxVkey=2
var cXR=_mz(z,'image',['class',35,'mode',1,'src',2],[],e,s,gg)
_(oTR,cXR)
}
oTR.wxXCkey=1
oTR.wxXCkey=3
oTR.wxXCkey=3
_(aBR,bSR)
}
else if(_oz(z,38,e,s,gg)){aBR.wxVkey=2
var hYR=_n('view')
_rz(z,hYR,'class',39,e,s,gg)
var c1R=_mz(z,'image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(hYR,c1R)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,43,e,s,gg)){oZR.wxVkey=1
var o2R=_n('image')
_rz(z,o2R,'src',44,e,s,gg)
_(oZR,o2R)
}
oZR.wxXCkey=1
oZR.wxXCkey=3
_(aBR,hYR)
}
lAR.wxXCkey=1
lAR.wxXCkey=3
aBR.wxXCkey=1
aBR.wxXCkey=3
aBR.wxXCkey=3
_(h7Q,o0Q)
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,45,e,s,gg)){o8Q.wxVkey=1
}
var c9Q=_v()
_(h7Q,c9Q)
if(_oz(z,46,e,s,gg)){c9Q.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',47,e,s,gg)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,48,e,s,gg)){a4R.wxVkey=1
var e6R=_mz(z,'navigator',['catchtap',49,'class',1,'data-url',2],[],e,s,gg)
var b7R=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(e6R,b7R)
var o8R=_mz(z,'image',['class',54,'src',1],[],e,s,gg)
_(e6R,o8R)
_(a4R,e6R)
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,56,e,s,gg)){t5R.wxVkey=1
var x9R=_mz(z,'view',['bindtap',57,'class',1,'data-url',2],[],e,s,gg)
var o0R=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(x9R,o0R)
var fAS=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(x9R,fAS)
_(t5R,x9R)
}
a4R.wxXCkey=1
a4R.wxXCkey=3
t5R.wxXCkey=1
t5R.wxXCkey=3
_(c9Q,l3R)
}
var cBS=_mz(z,'bannerAd',['cinemaId',64,'movieId',1,'positionId',2],[],e,s,gg)
_(h7Q,cBS)
var hCS=_n('view')
_rz(z,hCS,'class',67,e,s,gg)
var cES=_n('view')
_rz(z,cES,'class',68,e,s,gg)
var oFS=_v()
_(cES,oFS)
if(_oz(z,69,e,s,gg)){oFS.wxVkey=1
}
var lGS=_v()
_(cES,lGS)
if(_oz(z,70,e,s,gg)){lGS.wxVkey=1
}
oFS.wxXCkey=1
lGS.wxXCkey=1
_(hCS,cES)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,71,e,s,gg)){oDS.wxVkey=1
var aHS=_n('view')
_rz(z,aHS,'class',72,e,s,gg)
var tIS=_v()
_(aHS,tIS)
if(_oz(z,73,e,s,gg)){tIS.wxVkey=1
var bKS=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(tIS,bKS)
}
var eJS=_v()
_(aHS,eJS)
if(_oz(z,76,e,s,gg)){eJS.wxVkey=1
var oLS=_mz(z,'image',['class',77,'src',1],[],e,s,gg)
_(eJS,oLS)
}
tIS.wxXCkey=1
tIS.wxXCkey=3
eJS.wxXCkey=1
eJS.wxXCkey=3
_(oDS,aHS)
}
oDS.wxXCkey=1
oDS.wxXCkey=3
_(h7Q,hCS)
var xMS=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
var oNS=_mz(z,'image',['mode',81,'src',1],[],e,s,gg)
_(xMS,oNS)
_(h7Q,xMS)
o8Q.wxXCkey=1
c9Q.wxXCkey=1
c9Q.wxXCkey=3
_(f5Q,h7Q)
}
var c6Q=_v()
_(r,c6Q)
if(_oz(z,83,e,s,gg)){c6Q.wxVkey=1
var fOS=_mz(z,'view',['bindtap',84,'class',1],[],e,s,gg)
var cPS=_n('view')
_rz(z,cPS,'class',86,e,s,gg)
var oRS=_n('view')
_rz(z,oRS,'class',87,e,s,gg)
var cSS=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(oRS,cSS)
var oTS=_mz(z,'image',['bindtap',90,'class',1,'src',2],[],e,s,gg)
_(oRS,oTS)
_(cPS,oRS)
var lUS=_mz(z,'image',['bindtap',93,'class',1,'data-link',2,'mode',3,'src',4],[],e,s,gg)
_(cPS,lUS)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,98,e,s,gg)){hQS.wxVkey=1
var aVS=_mz(z,'image',['class',99,'mode',1,'src',2],[],e,s,gg)
_(hQS,aVS)
}
hQS.wxXCkey=1
hQS.wxXCkey=3
_(fOS,cPS)
_(c6Q,fOS)
}
var tWS=_v()
_(r,tWS)
var eXS=_oz(z,103,e,s,gg)
var bYS=_gd(x[0],eXS,e_,d_)
if(bYS){
var oZS=_1z(z,102,e,s,gg) || {}
var cur_globalf=gg.f
tWS.wxXCkey=3
bYS(oZS,oZS,tWS,gg)
gg.f=cur_globalf
}
else _w(eXS,x[0],1,8840)
var x1S=_mz(z,'modal',['bindcancel',104,'bindconfirm',1,'cancelText',2,'confirmText',3,'hidden',4,'noCancel',5],[],e,s,gg)
var o2S=_mz(z,'image',['class',110,'src',1],[],e,s,gg)
_(x1S,o2S)
_(r,x1S)
_ic(x[2],e_,x[0],e,s,r,gg);
f5Q.wxXCkey=1
f5Q.wxXCkey=3
c6Q.wxXCkey=1
c6Q.wxXCkey=3
x3Q.pop()
o4Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/order.wxml'] = [$gwx15_XC_13, './movie/pages/order/order.wxml'];else __wxAppCode__['movie/pages/order/order.wxml'] = $gwx15_XC_13( './movie/pages/order/order.wxml' );
	;__wxRoute = "movie/pages/order/order";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/order.js";define("movie/pages/order/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../scripts/movie.js"),require("../../scripts/user.js");var a=require("../../scripts/global.js"),r=require("../../scripts/page.js"),o=require("../../scripts/date2.js"),i=require("./_seats-info.js"),n=require("../../scripts/advert.js"),s=!1,d={hasShownTimeout:!1,data:{sibarData:{orderModalShow:!1,imageUrl:"",titleDesc:"",link:"",showAdLabel:!1,adId:"",materialId:""},migrateModalShow:!1,refundProgressMap:{0:"申请退款",1:"退款中",2:"退款成功",3:"退款失败"},migrateProgressMap:{0:"申请改签",1:"改签中",2:"已改签",3:"改签失败",4:"改签失败",5:"改签失败",6:"改签失败",7:"改签失败"},migrateExplain:{hide:!0,content:[]},abnormalStatusMap:{6:{title:"正在出票...",icon:"https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-box.png"},7:{title:"出票失败",icon:"https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-fail.jpg"}},orderStatusMap:{70:"https://obj.pipi.cn/festatic/common/image/13a76d0a8840b4b9c79c9ad85c2e4a3f.png",81:"https://obj.pipi.cn/festatic/common/image/9484a6f9a7e19b49dcaba7c81cee2e2c.png",82:"https://obj.pipi.cn/festatic/common/image/92d9621a25143a102ca79f3486e12467.png",83:"https://obj.pipi.cn/festatic/common/image/7779d933ec8cfe1d354d1026c08b7615.png"}},val_cid:"c_movie_27epzcuf",onLoad:function(e){this.options=e,this.seatsInfo=new i({page:this}),this.setData(e),d.val_val={custom:{orderId:this.options.orderId}}},onShow:function(){var e=this;a.user().then((function(){e.onPullDownRefresh()}))},onPullDownRefresh:function(){this.getOrderInfo(this.options)},jumpToMemberCard:function(e){var t=e.currentTarget.dataset.url;a.goto(t)},fetchSibar:function(t,r){var o=this;n.fetch({positionIds:"2442",cinemaId:t&&t.id,movieId:r},(function(i){if(i&&i[0]&&i[0].content&&i[0].content.url&&i[0].link){o.setData({sibarData:e(e({orderModalShow:!0},i[0]),{},{imageUrl:i[0].content.url})}),o.options.showPopup=!1;try{var n=i[0];o.stats("view","b_cy70t5em",{movie_id:r,cinemaid:t&&t.id,ad_id:o.data.sibarData&&o.data.sibarData.adId,custom:{positionId:"2442",materialId:n&&n.materialId,ci:a.$location.city?a.$location.city.id:0}},{cid:"c_hw1gt8n5",category:"rediantong"})}catch(e){}}}))},closeOrderModal:function(){this.setData({sibarData:{orderModalShow:!1,imageUrl:"",link:""}})},jumpToAdLink:function(e){try{var r=this.data,o=r.movie,i=r.cinema,n=r.sibarData;this.stats("b_xmm5sgjk",{ad_id:n&&n.adId,movie_id:o&&o.id,cinemaid:i&&i.id,custom:{positionId:"2442",ci:a.$location.city?a.$location.city.id:0,materialId:n&&n.materialId,scheme:""}},{cid:"c_hw1gt8n5",category:"rediantong"})}catch(e){}var s=e.target.dataset.link;/^(http?:\/\/|https?:\/\/)/.test(s)&&(s="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(s))),t.navigateTo({url:s}),this.setData({sibarData:{orderModalShow:!1,imageUrl:"",link:""}})},getOrderInfo:function(e){var r=this;return a.request().get("/queryorder/v1/detail.json").query({orderId:e.orderId,clientType:"touch",channelId:a.channelId}).header({token:a.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(e){return e.body.data})).then((function(a){if(0===a.order.uniqueStatus&&!e.frombuy)throw t.redirectTo({url:"./buy?orderId="+a.id+"&fromList=1"}),new Error("notpay");if(2===a.order.uniqueStatus)throw r.hasShownTimeout||(r.hasShownTimeout=!0,t.showModal({content:"支付超时",showCancel:!1,complete:function(){t.navigateBack()}})),new Error("notpay");return a})).then((function(e){return e.showTime=e.show.showTimeRangeDesc||"".concat(o(e.show.startTime).toString("MM月dd日 HH:mm")," - ").concat(o(e.show.endTime).toString("HH:mm")),e})).then((function(t){t.exchange||(t.exchange={}),t.exchange.originIdChunk=a.code(t.exchange.originId),t.exchange.exchangeCodeChunk=a.code(t.exchange.exchangeCode),r.seatsInfo.render(t.sectionSeats||[]),r.setData(t),r.setData({migrateModalShow:!("true"!=r.data.migratesuccess||"target"!=t.migrate.role||!t.migrate.target||2!=t.migrate.target.status||t.order.refundStatus||t.order.exchangeStatus||s)});var o=t.migrate.role,i=t.migrate[o];if((6==t.order.uniqueStatus||i&&1==i.status&&"target"==o||e.frombuy&&0===t.order.uniqueStatus)&&setTimeout((function(){r.getOrderInfo(e)}),2e3),-1!==[1,2].indexOf(t.order.fixStatus))try{this.stats("b_movie_vqi0zej8_mv",{order_id:t.id,custom:{status:t.order.fixStatus,seq_user_type:+(t.sectionSeats.length>1),seq_no_type:+!!t.sectionSeats[0].sectionName}})}catch(e){}if(1===t.order.fixStatus&&r.options.showPopup)try{r.fetchSibar(t.cinema,t.movie.id)}catch(e){}})).catch((function(e){var t=e&&e.res&&e.res.data.error;if(t&&-1===[100002].indexOf(t.code)&&r.reportError({message:"核心业务-订单详情-".concat(t.message),error:t}),e instanceof Error&&"notpay"===e.message)return console.log("movie/pages/order/order: 未支付订单");r.data.id?r.handleError(e):r.handleError(e,"page")}))},onTapMap:function(){var e=this.data.cinema;t.openLocation({name:e.name,latitude:Number(e.lat),longitude:Number(e.lng),address:e.address})},onTapMobile:function(e){var r=[e.target.dataset.mobile];t.showActionSheet({itemList:r,itemColor:a.theme,success:function(e){var a=e.cancel,o=e.tapIndex;a||t.makePhoneCall({phoneNumber:r[o]})}})},applyRefund:function(){var e=this,t=this.data,r=t.refund,o=t.orderId,i=t.source;r.allow||r.refundProgress?a.request().get("/queryorder/v1/refunddetail.json").header({token:a.$user.token}).query({token:a.$user.token,orderId:o}).host("api").ta().end().then((function(e){var t=e.body.data.status,r={url:"/movie/pages/order/refund/apply?orderId="+o};t&&(r={url:"/movie/pages/order/refund/detail?orderId="+o}),"orderlist"==i&&(r.url+="&source="+i),a.goto(r.url)})).catch((function(t){var a=t&&t.res&&t.res.data.error;a&&-1===[100002].indexOf(a.code)&&e.reportError({message:"核心业务-退款详情-".concat(a.message),error:a}),e.handleError(t)})):this.toast(r.notAllowRefundReason)},showExplain:function(){var e=this;a.request().get("/order/v6/"+this.data.orderId+"/migrate.json").query({clientType:"touch",channelId:a.channelId}).header("token",a.$user.token).header("content-type","multipart/form-data").host("api").ta().end().then((function(t){var a=t.body.data,r={content:[]};if(a.allow){r.hide=!1;for(var o=1;o<4;o++)r.content.push(a["explain"+o].split("\n"));e.setData({migrateExplain:r})}else e.toast(a.denyReason)})).catch((function(t){e.handleError(t)}))},hideExplain:function(e){if("explain"!==e.target.dataset.id){var t=this.data;t.migrateExplain.hide=!0,this.setData(t)}},applyMigrate:function(){var e=this.data,a=e.cinema,r=e.movie,i=e.show,n=e.orderId,s=e.source,d=e.seats,c=o(i.startTime).toString("yyyy-MM-dd"),u={url:"/movie/pages/cinema/cinema?cinemaId="+a.id+"&movieId="+r.id+"&movieName="+r.name+"&day="+c+"&sourceOrderId="+n+"&seatCount="+d.count};"orderlist"==s?(u.url+="&source="+s,t.navigateTo(u)):t.redirectTo(u)},onHide:function(){this.data.migrateExplain.hide=!1},migrateModalConfirm:function(){t.redirectTo({url:"/movie/pages/order/refund/detail?orderId="+this.data.id})},migrateModalCancel:function(){s=!0,this.setData({migrateModalShow:!1})},back:function(){t.navigateBack()}};r(d);
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/order.js'});require("movie/pages/order/order.js");