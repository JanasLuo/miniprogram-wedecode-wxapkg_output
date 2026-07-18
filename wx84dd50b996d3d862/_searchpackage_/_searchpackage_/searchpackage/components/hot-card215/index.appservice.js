$gwx4_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
function gz$gwx4_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hotCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_0=true;
var x=['./searchpackage/components/hot-card215/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/components/hot-card215/index.wxml'] = [$gwx4_XC_0, './searchpackage/components/hot-card215/index.wxml'];else __wxAppCode__['searchpackage/components/hot-card215/index.wxml'] = $gwx4_XC_0( './searchpackage/components/hot-card215/index.wxml' );
	;__wxRoute = "searchpackage/components/hot-card215/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/components/hot-card215/index.js";define("searchpackage/components/hot-card215/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=(t=require("../../../utils/debounce"))&&t.__esModule?t:{default:t};Component({properties:{itemdata:{type:Object,value:[]}},data:{hotCard:null},lifetimes:{attached:function(){var t=this.data,e=t.itemdata,a=t.hotCard;if(e&&e.jsonObject.data.list.length&&((a=e.jsonObject.data.list[0]).titles=a.title.replace(/<\/B>/gi,"<B>").split("<B>").map((function(t,e){var a={text:t};return e%2&&(a.style="color: #FC0A0A;font-size:32rpx;"),a}))),a.m_url){var o=!1;a.m_url.indexOf("dealer")>-1&&(o=!0);["https://mf.autohome.com.cn/v3/4194","https://mf.autohome.com.cn/v3/4213","https://mf.autohome.com.cn/v3/4215","https://mf.autohome.com.cn/v3/4217","https://mf.autohome.com.cn/v3/4219"].includes(a.m_url.split("?")[0])&&(o=!0,a.m_url.split("#")[1]&&(a.m_url=a.m_url.split("#")[0])),o&&(this.setData({hotCard:a}),getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_hot_show"))}}},methods:{jumpHotCard:(0,e.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_cilck");var e=t.currentTarget.dataset.url;wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(e))})}))}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/components/hot-card215/index.js'});require("searchpackage/components/hot-card215/index.js");