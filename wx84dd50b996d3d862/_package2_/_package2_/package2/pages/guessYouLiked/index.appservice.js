$gwx6_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
function gz$gwx6_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'猜你喜欢'])
Z([[7],[3,'carss']])
Z([3,''])
Z([[7],[3,'item']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_17=true;
var x=['./package2/pages/guessYouLiked/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_17_1()
var cBE=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,cBE)
var hCE=_v()
_(r,hCE)
var oDE=function(oFE,cEE,lGE,gg){
var tIE=_n('guesscard')
_rz(z,tIE,'cardObj',3,oFE,cEE,gg)
_(lGE,tIE)
return lGE
}
hCE.wxXCkey=4
_2z(z,1,oDE,e,s,gg,hCE,'item','index','')
var eJE=_n('app-privacy-setting')
_rz(z,eJE,'id',4,e,s,gg)
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/guessYouLiked/index.wxml'] = [$gwx6_XC_17, './package2/pages/guessYouLiked/index.wxml'];else __wxAppCode__['package2/pages/guessYouLiked/index.wxml'] = $gwx6_XC_17( './package2/pages/guessYouLiked/index.wxml' );
	;__wxRoute = "package2/pages/guessYouLiked/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/guessYouLiked/index.js";define("package2/pages/guessYouLiked/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../requests/request.js")),t=n(require("../../../utils/cache/cacheutil.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){var n=this;t.default.get("cachekey.GuessYouLike").then((function(e){n.setData({carss:e})})).catch((function(e){console.warn(e),n.setData({carss:[]}),n.getLikes()}))},getLikes:function(){var t=this,n={data:{sessionid:getApp().globalData.openid||0,number:20,version:1,source:"m"}};e.default.getGuessLike(n).then((function(e){if(0==e.returncode){var n=e.result.list[0].car_list;n.forEach((function(e){e.min_price=e.min_price.slice(0,e.min_price.length-1),e.pricess=e.min_price+"-"+e.max_price})),t.setData({carss:n})}}))},onReady:function(){},onShow:function(){try{getApp().ah_stat().pvBegin("xuanche_cnxhgdye_pv")}catch(e){console.log(e)}},onHide:function(){try{getApp().ah_stat().pvEnd("xuanche_cnxhgdye_pv","猜你喜欢")}catch(e){console.log(e)}},onUnload:function(){try{getApp().ah_stat().pvEnd("xuanche_cnxhgdye_pv","猜你喜欢")}catch(e){console.log(e)}}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/guessYouLiked/index.js'});require("package2/pages/guessYouLiked/index.js");