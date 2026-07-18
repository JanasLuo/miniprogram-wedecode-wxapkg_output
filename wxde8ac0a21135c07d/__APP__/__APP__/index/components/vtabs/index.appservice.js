$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'weui-vtabs'])
Z([3,'weui-vtabs-bar__scrollview'])
Z([a,[3,'weui-vtabs-item__'],[[7],[3,'currentView']]])
Z([3,'scrollBottom'])
Z([3,'weui-vtabs-content__scrollview'])
Z([3,'200rpx'])
Z([[7],[3,'contentScrollTop']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./index/components/vtabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
var tCK=_n('view')
_rz(z,tCK,'class',0,e,s,gg)
var eDK=_mz(z,'scroll-view',['scrollY',-1,'class',1,'scrollIntoView',1],[],e,s,gg)
_(tCK,eDK)
var bEK=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',3,'class',1,'lowerThreshold',2,'scrollTop',3],[],e,s,gg)
var oFK=_n('slot')
_(bEK,oFK)
_(tCK,bEK)
_(r,tCK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/components/vtabs/index.wxml'] = [$gwx_XC_26, './index/components/vtabs/index.wxml'];else __wxAppCode__['index/components/vtabs/index.wxml'] = $gwx_XC_26( './index/components/vtabs/index.wxml' );
	;__wxRoute = "index/components/vtabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/components/vtabs/index.js";define("index/components/vtabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),e=require("../../../utils/performance.js"),i=require("../../../utils/pt-report.js");(0,e.fstComponent)({options:{addGlobalClass:!0,pureDataPattern:/^_/,multipleSlots:!0},properties:{activeTab:{type:Number,value:0},vtabs:{type:Array,value:[]}},data:{currentView:0,contentScrollTop:0,_heightRecords:[],_contentHeight:{}},observers:{},relations:{"../vtabs-content/index":{type:"child",linked:function(t){var e=this;this.data._containerHeight||this.getContainerHeight(),t.calcHeight((function(i){e.data._contentHeight[t.data.tabIndex]=i.height,e._calcHeightTimer&&clearTimeout(e._calcHeightTimer),e._calcHeightTimer=setTimeout((function(){e.calcHeight()}),100)}))},unlinked:function(t){delete this.data._contentHeight[t.data.tabIndex]}}},lifetimes:{attached:function(){this.getContainerHeight(),this.scrollTop=0}},methods:{getContainerHeight:function(){var t=this;this.createSelectorQuery().select(".weui-vtabs-content__scrollview").boundingClientRect((function(e){e&&(t.data._containerHeight=e.height)})).exec()},calcHeight:function(){for(var t=this.data.vtabs.length,e=this.data._contentHeight,i=[],a=0,n=0;n<t;n++)i[n]=a+(e[n]||0),a=i[n];this.data._heightRecords=i},scrollTabBar:function(t){var e=this.data.vtabs.length;if(0!==e){var i=t<6?0:t-5;i>=e&&(i=e-1),this.setData({currentView:i})}},handleTabClick:function(t){(0,i.recordAction)("tabs_first_click",{type:"func"}),(0,i.recordAction)("tabs_second_render",{type:"render"});var e=t.currentTarget.dataset,a=e.index,n=e.key;this.setData({contentScrollTop:0}),this.triggerEvent("tabclick",{index:a,title:n})},setScrollTop:function(t){this.setData({contentScrollTop:t||0})},scrollBottom:function(){t.default.emit("emitTabReachBottom",this.data.activeTab)}}});
},{isPage:false,isComponent:true,currentFile:'index/components/vtabs/index.js'});require("index/components/vtabs/index.js");