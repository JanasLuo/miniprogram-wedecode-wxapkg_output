$gwx2_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_56 || [];
function gz$gwx2_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([3,'exchangeClick'])
Z([[7],[3,'item']])
Z([[2,'>'],[[7],[3,'timeDiff']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_56=true;
var x=['./activity-package/welfare/components/auto-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_56_1()
var o8J=_v()
_(r,o8J)
var c9J=function(lAK,o0J,aBK,gg){
var eDK=_v()
_(aBK,eDK)
if(_oz(z,2,lAK,o0J,gg)){eDK.wxVkey=1
var bEK=_mz(z,'auto-good',['bind:exchange',3,'itemdata',1,'showTimer',2],[],lAK,o0J,gg)
_(eDK,bEK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
return aBK
}
o8J.wxXCkey=4
_2z(z,0,c9J,e,s,gg,o8J,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-goods/index.wxml'] = [$gwx2_XC_56, './activity-package/welfare/components/auto-goods/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-goods/index.wxml'] = $gwx2_XC_56( './activity-package/welfare/components/auto-goods/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-goods/index.js";define("activity-package/welfare/components/auto-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},i=require("../../handleCountDown.js");Component({properties:{timeDiff:{type:Number,value:0},list:{type:Array,value:[]}},data:{timeDiffStr:"",exchangeShow:!1,productInfo:"",vTimerName:""},lifetimes:{detached:function(){this.data.vTimerName&&clearTimeout(this.data.vTimerName)}},methods:{onChange:function(e){(0,i.handleCountDown)(e.detail)?this.setData({timeDiffStr:(0,i.handleCountDown)(e.detail)}):this.hideGoods()},exchangeClick:(0,t.default)((function(e){this.triggerEvent("exchange",{exchangeProductInfo:e.detail})}),300),hideGoods:function(){var e=this;this.data.vTimerName&&clearTimeout(this.data.vTimerName),this.data.vTimerName=setTimeout((function(){e.triggerEvent("hide"),clearTimeout(e.data.vTimerName)}),200)}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-goods/index.js'});require("activity-package/welfare/components/auto-goods/index.js");