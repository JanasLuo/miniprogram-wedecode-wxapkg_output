$gwx_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_120 || [];
function gz$gwx_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'navIcon']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_120=true;
var x=['./pages/common/page-container/components/icon-nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var cY8=_v()
_(r,cY8)
if(_oz(z,0,e,s,gg)){cY8.wxVkey=1
}
cY8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/page-container/components/icon-nav/index.wxml'] = [$gwx_XC_120, './pages/common/page-container/components/icon-nav/index.wxml'];else __wxAppCode__['pages/common/page-container/components/icon-nav/index.wxml'] = $gwx_XC_120( './pages/common/page-container/components/icon-nav/index.wxml' );
	;__wxRoute = "pages/common/page-container/components/icon-nav/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/page-container/components/icon-nav/index.js";define("pages/common/page-container/components/icon-nav/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("YI/l",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"YI/l":function(t,a,e){e.r(a);var i=e("rqVN"),n=e("RY8z"),r=[{icon:"https://img01.yzcdn.cn/weapp/wsc/rQqTLH.png?imageView2/2/w/200/h/200/q/75/format/png",action:"home",position:"right",style:"right: 0;",limit:{kdtId:["40912016"],page:["packages/goods/detail/index"]}},{icon:"https://img01.yzcdn.cn/weapp/wsc/fQQqOMx.png?imageView2/2/w/200/h/200/q/75/format/png",action:"contact",position:"right-bottom",limit:{kdtId:["40912016"],page:["packages/trade/order/list/index"]}},{icon:"https://img01.yzcdn.cn/weapp/wsc/fn0KMhb.png?imageView2/2/w/200/h/200/q/75/format/png",action:"jump-miniprogram",position:"right",style:"right: 0;margin-top: 60px;",extraData:{appid:"wxea304178344b8831"},limit:{kdtId:["40912016"],page:["packages/home/dashboard/index"]}}];Object(i.b)({data:{navIcon:[]},ready(){var t=[];r.forEach(a=>{(function(t){var a=t.limit||{};if(0===Object.keys(a).length)return!0;var e=a.kdtId||[],i=getApp().getKdtId();if(e.length>0&&e.indexOf(""+i)<0)return!1;var n=a.page||[];if(!(n.length>0))return!0;var r=getCurrentPages(),o=r[r.length-1].route;if(n.indexOf(o)>-1)return!0})(a)&&t.push({icon:a.icon,action:a.action,position:a.position,style:a.style,extraData:a.extraData||{}})}),t.length>0&&this.setYZData({navIcon:t})},methods:{onContactBack:n.a.contactBack,__handleWscPageNavIconClick(t){void 0===t&&(t={});var{currentTarget:a={}}=t,{dataset:e={}}=a,{action:i=""}=e;switch(i){case"home":wx.reLaunch({url:"/packages/home/dashboard/index"});}}}})}}));
},{isPage:false,isComponent:true,currentFile:'pages/common/page-container/components/icon-nav/index.js'});require("pages/common/page-container/components/icon-nav/index.js");