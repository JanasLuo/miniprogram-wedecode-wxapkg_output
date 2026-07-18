$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderCell'])
Z([3,'onTapNavi'])
Z([a,[3,'./wepiao-detail?orderId\x3d'],[[6],[[7],[3,'order']],[3,'id']]])
Z([3,'order-info one-px-border-both'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'buttonText']]]])
Z([[7],[3,'orderList']])
Z([[10],[[7],[3,'item']]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./pages/order/wepiao-orders.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["orderCell"]=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var b=x[0]+':orderCell'
r.wxVkey=b
gg.f=$gdc(f_["./pages/order/wepiao-orders.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['catchtap',1,'data-url',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var cMR=e_[x[0]].j
var lOR=_v()
_(r,lOR)
var aPR=function(eRR,tQR,bSR,gg){
var xUR=_v()
_(bSR,xUR)
var oVR=_oz(z,8,eRR,tQR,gg)
var fWR=_gd(x[0],oVR,e_,d_)
if(fWR){
var cXR=_1z(z,7,eRR,tQR,gg) || {}
var cur_globalf=gg.f
xUR.wxXCkey=3
fWR(cXR,cXR,xUR,gg)
gg.f=cur_globalf
}
else _w(oVR,x[0],1,1233)
return bSR
}
lOR.wxXCkey=2
_2z(z,6,aPR,e,s,gg,lOR,'item','index','')
var oNR=_v()
_(r,oNR)
if(_oz(z,9,e,s,gg)){oNR.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oNR.wxXCkey=1
cMR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/wepiao-orders.wxml'] = [$gwx8_XC_25, './pages/order/wepiao-orders.wxml'];else __wxAppCode__['pages/order/wepiao-orders.wxml'] = $gwx8_XC_25( './pages/order/wepiao-orders.wxml' );
	;__wxRoute = "pages/order/wepiao-orders";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/wepiao-orders.js";define("pages/order/wepiao-orders.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{orderList:[]},onShow:function(){this.getOrderList()},getOrderList:function(){var t=this;e.request().get("/queryorder/v1/weipiao/user/orders.json").header({token:e.$user.token}).query({channelId:e.channelId}).host("api").ta().end().then((function(e){return e.body.data})).then((function(e){t.setData({orderList:e.orders})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/wepiao-orders.js'});require("pages/order/wepiao-orders.js");