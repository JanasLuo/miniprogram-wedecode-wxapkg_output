$gwx71_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_7 || [];
function gz$gwx71_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'pageData']],[3,'videoUrl']])
Z([[7],[3,'isObjectState']])
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_7=true;
var x=['./pages/marketing/socialSink/index/components/vedioComp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_7_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,1,e,s,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
if(_oz(z,2,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
h9.wxXCkey=1
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = [$gwx71_XC_7, './pages/marketing/socialSink/index/components/vedioComp/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = $gwx71_XC_7( './pages/marketing/socialSink/index/components/vedioComp/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/vedioComp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/vedioComp/index.js";define("pages/marketing/socialSink/index/components/vedioComp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s]);return e.default=t,e}(require("../../../../../../common/localStorage"));new t.JDComponent({properties:{isObjectState:{type:Boolean,value:!1},pageData:{type:Object,value:{}}},data:{lastVedioHeight:3e3,progressBottom:100,screenWidth:0,screenHeight:0},created:function(){getApp().event.on("set_sacialSink_vedio_progress",this.dealProgress.bind(this));var t=wx.getSystemInfoSync();this.setData({screenWidth:t.screenWidth,screenHeight:t.screenHeight}),console.log("这里啊",t.screenWidth,t.screenHeight)},detached:function(){getApp().event.off("set_sacialSink_vedio_progress",this.dealProgress.bind(this)),this.timer&&this.$clearTimeout(this.timer)},methods:{dealProgress:function(t){if(!(!this.data.isObjectState||this.data.lastVedioHeight<=0||this.data.screenWidth<=0||this.data.screenHeight<=0)){var e=100-t/(this.data.lastVedioHeight-this.data.screenHeight)*100;e<=0&&(e=0),e<this.data.progressBottom&&this.setData({progressBottom:e})}},loadedmetadata:function(t){var e=t.detail,s=e.width,a=e.height*this.data.screenWidth/s;this.setData({lastVedioHeight:a}),this.setStorage()},setStorage:function(){var t=this;if(this.data.isObjectState){var s=((this.data.pageData||{}).blessRewardInfo||{}).groupId,a="socialSink_vedeo_toast_"+(void 0===s?"":s);e.get(a,"").then(function(s){if(!s){var i=new Date((new Date).setHours(0,0,0,0)+864e5-1);e.set(a,"1",{expire:i}),t.setData({showToast:!0}),t.timer=t.$setTimeout(function(){t.setData({showToast:!1})},3e3)}})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/vedioComp/index.js'});require("pages/marketing/socialSink/index/components/vedioComp/index.js");