$gwx83_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_48 || [];
function gz$gwx83_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-video'])
Z([[2,'&&'],[[7],[3,'showVideo']],[[6],[[7],[3,'pullFlowData']],[3,'videoUrl']]])
Z([3,'onPaused'])
Z([3,'onPlay'])
Z([3,'onPlayEnd'])
Z([3,'fill'])
Z([3,'player'])
Z([3,'video'])
Z([3,'contain'])
Z([[6],[[7],[3,'pullFlowData']],[3,'blurredImg']])
Z([[7],[3,'safeArea']])
Z([[6],[[7],[3,'pullFlowData']],[3,'videoUrl']])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_48=true;
var x=['./pages/jd_live/components/topCard/noticeVideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_48_1()
var tWL=_n('view')
_rz(z,tWL,'class',0,e,s,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,1,e,s,gg)){eXL.wxVkey=1
var bYL=_mz(z,'video-player',['autoPlay',-1,'bind:paused',2,'bind:play',1,'bind:playend',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'src',9],[],e,s,gg)
_(eXL,bYL)
}
else{eXL.wxVkey=2
var oZL=_v()
_(eXL,oZL)
if(_oz(z,12,e,s,gg)){oZL.wxVkey=1
}
oZL.wxXCkey=1
}
eXL.wxXCkey=1
eXL.wxXCkey=3
_(r,tWL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = [$gwx83_XC_48, './pages/jd_live/components/topCard/noticeVideo/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = $gwx83_XC_48( './pages/jd_live/components/topCard/noticeVideo/index.wxml' );
	;__wxRoute = "pages/jd_live/components/topCard/noticeVideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/topCard/noticeVideo/index.js";define("pages/jd_live/components/topCard/noticeVideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{liveData:{type:Object,value:{}},pullFlowData:{type:Object,value:{}}},data:{showVideo:!1,_safeOffsetTop:0,safeArea:{top:0,bottom:0},isPaused:!0},lifetimes:{created:function(){},attached:function(){},ready:function(){this.player=this.selectComponent("#player");var t=wx.getSystemInfoSync();this.setData({_safeOffsetTop:t.statusBarHeight,"safeArea.top":0})},moved:function(){},detached:function(){}},methods:{startPlay:function(){this.setData({showVideo:!0}),this.onPlay()},onPlay:function(){this.setData({isPaused:!1})},onPaused:function(){this.setData({isPaused:!0})},onPlayEnd:function(){this.setData({showVideo:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/topCard/noticeVideo/index.js'});require("pages/jd_live/components/topCard/noticeVideo/index.js");