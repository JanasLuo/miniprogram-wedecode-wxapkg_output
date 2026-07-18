$gwx7_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_29 || [];
function gz$gwx7_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-wrap'])
Z([[2,'||'],[[2,'!=='],[[7],[3,'playIndex']],[[7],[3,'index']]],[[7],[3,'isPause']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'playIndex']],[[7],[3,'index']]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[7],[3,'playIndex']],[1,1]]]],[[2,'==='],[[7],[3,'index']],[[2,'+'],[[7],[3,'playIndex']],[1,1]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_29=true;
var x=['./detailpackage/component/video-wrap/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_29_1()
var aZH=_n('view')
_rz(z,aZH,'class',0,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,1,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,2,e,s,gg)){e2H.wxVkey=1
}
t1H.wxXCkey=1
e2H.wxXCkey=1
_(r,aZH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/video-wrap/index.wxml'] = [$gwx7_XC_29, './detailpackage/component/video-wrap/index.wxml'];else __wxAppCode__['detailpackage/component/video-wrap/index.wxml'] = $gwx7_XC_29( './detailpackage/component/video-wrap/index.wxml' );
	;__wxRoute = "detailpackage/component/video-wrap/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/video-wrap/index.js";define("detailpackage/component/video-wrap/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../service/handleVideoPlay.js");Component({properties:{playIndex:{type:Number,value:-1,observer:"videoChange"},name:String,index:Number,isPause:{type:Boolean,value:!1,observer:"statusChange"},poster:String,src:String,controls:{type:Boolean,value:!1}},data:{playIcon:"https://x.autoimg.cn/news/miniprogram/icon-player.png"},methods:{statusChange:function(e){this.data.playIndex===this.data.index&&(this.__changeTimer&&clearTimeout(this.__changeTimer),e?this.videoContext&&this.pauseClick():(console.log("点击开始？？？"),this.playClick()))},videoChange:function(e){var t=this;this.__changeTimer&&clearTimeout(this.__changeTimer),this.__changeTimer=setTimeout((function(){t.changeClick(e)}),0)},changeClick:function(e){e===this.data.index?(this.videoContext&&this.videoContext.seek(0),this.playClick()):this.pauseClick()},timeUpdate:function(e){this.triggerEvent("update",e.detail)},playEndClick:function(){this.triggerEvent("ended")},pauseClick:function(){this.videoContext&&this.videoContext.pause()},playClick:function(){var n=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.videoContext){e.next=4;break}return n.triggerEvent("play"),n.videoContext.play(),e.abrupt("return");case 4:return e.next=6,(0,i.handleVideoPlay)();case 6:e.sent?(n.videoContext=wx.createVideoContext("videoObj",n),n.playClick()):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){e.confirm&&(n.videoContext=wx.createVideoContext("videoObj",n),n.playClick(),(0,i.setPlayStatus)()),e.cancel&&(n.triggerEvent("pause"),n.setData({isPause:!0}))}});case 8:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/video-wrap/index.js'});require("detailpackage/component/video-wrap/index.js");