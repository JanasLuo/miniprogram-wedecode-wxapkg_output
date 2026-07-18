$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'page-common-pay'])
Z([3,'#F2F2F2'])
Z([3,'支付订单'])
Z([[2,'==='],[[7],[3,'showError']],[1,null]])
Z([[2,'==='],[[7],[3,'showError']],[1,true]])
Z([3,'doPay'])
Z([3,'pay-btn'])
Z([3,'立即支付'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./pages/common/pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',1,e,s,gg)
var cF=_mz(z,'navbar',['backgroundColor',2,'title',1],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
else if(_oz(z,5,e,s,gg)){fE.wxVkey=2
}
else{fE.wxVkey=3
var hG=_mz(z,'fish-button',['bind:click',6,'class',1,'text',2],[],e,s,gg)
_(fE,hG)
}
fE.wxXCkey=1
fE.wxXCkey=3
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/pay/index.wxml'] = [$gwx5_XC_1, './pages/common/pay/index.wxml'];else __wxAppCode__['pages/common/pay/index.wxml'] = $gwx5_XC_1( './pages/common/pay/index.wxml' );
	;__wxRoute = "pages/common/pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/pay/index.js";define("pages/common/pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8451],{xOXf:function(r,o,e){var i=e("3+UJ");(0,i.Zb)("CommonPay").printInfo,Page({data:{visible:!1,price:"",orderId:"",showError:null},onLoad:function(r){var o=!r.orderId||!r.price;this.setData({orderId:r.orderId,price:r.price,showError:o}),o?((0,i.CF)("缺少订单id"),setTimeout((function(){wx.navigateBack()}),1e3)):(0,i.wd)({orderId:this.data.orderId}).catch((function(){wx.navigateBack()}))},doPay:function(){}})}},function(r){r.O(0,[9986,2993],(function(){return"xOXf",r(r.s="xOXf")})),r.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/common/pay/index.js'});require("pages/common/pay/index.js");