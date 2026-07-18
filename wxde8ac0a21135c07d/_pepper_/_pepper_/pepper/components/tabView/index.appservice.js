$gwx46_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_37 || [];
function gz$gwx46_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onRefresh'])
Z([3,'onScrollEvent'])
Z([3,'onLoad'])
Z([3,'tab-view-scroll'])
Z([1,200])
Z([3,'black'])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'refresherTriggered']])
Z([[2,'?:'],[[7],[3,'needResetTop']],[1,1],[1,'']])
Z([[7],[3,'scrollWithAnimation']])
Z([3,'after'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_37=true;
var x=['./pepper/components/tabView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_37_1()
var oLU=_mz(z,'scroll-view',['enableBackToTop',-1,'scrollY',-1,'bindrefresherrefresh',0,'bindscroll',1,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'refresherDefaultStyle',4,'refresherEnabled',5,'refresherTriggered',6,'scrollTop',7,'scrollWithAnimation',8],[],e,s,gg)
var fMU=_n('slot')
_(oLU,fMU)
var cNU=_n('view')
_rz(z,cNU,'slot',10,e,s,gg)
var hOU=_n('slot')
_rz(z,hOU,'name',11,e,s,gg)
_(cNU,hOU)
_(oLU,cNU)
_(r,oLU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/tabView/index.wxml'] = [$gwx46_XC_37, './pepper/components/tabView/index.wxml'];else __wxAppCode__['pepper/components/tabView/index.wxml'] = $gwx46_XC_37( './pepper/components/tabView/index.wxml' );
	;__wxRoute = "pepper/components/tabView/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/tabView/index.js";define("pepper/components/tabView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/utils"),t=!1;Component({properties:{tabList:{type:Array,value:[]},index:{type:Number,value:0},isLoading:{type:Boolean,value:!1},needResetTop:{type:Boolean,value:!1},scrollWithAnimation:{type:Boolean,value:!1},scrollCls:{type:String,value:""},refresherTriggered:{type:Boolean,value:!1},refresherEnabled:{type:Boolean,value:!1}},data:{_tabRect:[],_lineLeft:0,_scrollTop:0,_isScrollState:!1},ready:function(){var e=this,t=this.createSelectorQuery();t.selectAll(".tab-view-scroll").boundingClientRect(),t.exec((function(t){var l;if(null===(l=null==t?void 0:t[0])||void 0===l?void 0:l.length){var i=t[0][0];e.setData({viewHeight:i.height})}}))},methods:{onRefresh:function(){(0,e.triggerEvent)(this,"onRefresh")},onLoad:function(){t||(0,e.triggerEvent)(this,"onLoad")},onScrollEvent:function(l){var i=l.detail.scrollTop;if(i>24){if(!1===this.data._isScrollState){var o={scrollTop:0,scrollState:!0};o.scrollTop=i,o.scrollState=!0,(0,e.triggerEvent)(this,"pageScrollEvent",o),this.data._isScrollState=!0}!t&&i+this.data.viewHeight-l.detail.deltaY>l.detail.scrollHeight&&(t=!0,(0,e.triggerEvent)(this,"onListLoad"),setTimeout((function(){t=!1}),300))}else if(i<=24&&!0===this.data._isScrollState){var r={scrollTop:0,scrollState:!0};r.scrollTop=i,r.scrollState=!1,(0,e.triggerEvent)(this,"pageScrollEvent",r),this.data._isScrollState=!1}(0,e.triggerEvent)(this,"realTimePageScrollEvent",l.detail)}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/tabView/index.js'});require("pepper/components/tabView/index.js");