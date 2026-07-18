$gwx71_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_5 || [];
function gz$gwx71_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_5=true;
var x=['./pages/marketing/socialSink/index/components/music-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_5_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = [$gwx71_XC_5, './pages/marketing/socialSink/index/components/music-btn/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = $gwx71_XC_5( './pages/marketing/socialSink/index/components/music-btn/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/music-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/music-btn/index.js";define("pages/marketing/socialSink/index/components/music-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=require("../../../utils/const");new t.JDComponent({externalClasses:["music-position"],properties:{musicUrl:{type:String,value:""}},behaviors:[],data:{innerAudioContext:void 0,isPlay:!0,isShow:!1,IMG:e.IMG},lifetimes:{created:function(){},attached:function(){},ready:function(){console.log("music__ready");var t=this.data.musicUrl;if(/(m4a)|(mav)|(mp3)|(aac)$/.test(t)){var e=wx.createInnerAudioContext({useWebAudioImplement:!1});e.src=t,e.loop=!0,e.play(),this.setData({innerAudioContext:e,isShow:!0})}else this.setData({isShow:!1})},moved:function(){},detached:function(){this.setData({isPlay:!1}),this.data.innerAudioContext&&this.data.innerAudioContext.stop()}},pageLifetimes:{show:function(){console.log("page_show"),this.setData({isPlay:!0}),this.data.innerAudioContext&&this.data.innerAudioContext.play()},hide:function(){console.log("page_hide"),this.setData({isPlay:!1}),this.data.innerAudioContext&&this.data.innerAudioContext.pause()}},methods:{playMusic:function(){var t=this.data,e=t.isPlay,i=t.innerAudioContext;console.log("isPlay",e),e?i.pause():i.play(),this.setData({isPlay:!e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/music-btn/index.js'});require("pages/marketing/socialSink/index/components/music-btn/index.js");