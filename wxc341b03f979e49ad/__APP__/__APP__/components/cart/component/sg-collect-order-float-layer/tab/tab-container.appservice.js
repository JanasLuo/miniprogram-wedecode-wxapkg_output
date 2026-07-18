$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'marketingTabList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'tabItem'])
Z([[7],[3,'marketingTabList']])
Z([3,'type'])
Z([3,'b_waimai_wn4av1dv_mv'])
Z([3,'height:100%'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getTabLxParams']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'index']]],[[6],[[7],[3,'tabItem']],[3,'type']]],[[7],[3,'finalPoiId']]],[[6],[[7],[3,'tabItem']],[3,'extend_info']]],[[6],[[7],[3,'tabItem']],[3,'complete_status']]]])
Z([3,'onTabItemClicked'])
Z([3,'tab-item-out-style'])
Z([[7],[3,'index']])
Z([[7],[3,'tabItem']])
Z([a,[3,'tab-label-item-'],z[10]])
Z([[12],[[6],[[7],[3,'tools']],[3,'canShowVerticalDivider']],[[5],[[5],[[5],[[7],[3,'index']]],[[6],[[7],[3,'marketingTabList']],[3,'length']]],[[7],[3,'tabSelectedIndex']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'shouldShowLeftPart']],[[5],[[5],[[5],[[7],[3,'index']]],[[6],[[7],[3,'marketingTabList']],[3,'length']]],[[7],[3,'tabSelectedIndex']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'canShowTickImage']],[[5],[[5],[[6],[[7],[3,'tabItem']],[3,'type']]],[[6],[[7],[3,'tabItem']],[3,'complete_status']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'shouldShowRightPart']],[[5],[[5],[[5],[[7],[3,'index']]],[[6],[[7],[3,'marketingTabList']],[3,'length']]],[[7],[3,'tabSelectedIndex']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./components/cart/component/sg-collect-order-float-layer/tab/tab-container.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var lWJ=_v()
_(r,lWJ)
if(_oz(z,0,e,s,gg)){lWJ.wxVkey=1
var aXJ=_v()
_(lWJ,aXJ)
var tYJ=function(b1J,eZJ,o2J,gg){
var o4J=_mz(z,'lx-expose',['bid',5,'fixStyle',1,'lab',2],[],b1J,eZJ,gg)
var f5J=_mz(z,'view',['bindtap',8,'class',1,'data-index',2,'data-item',3,'id',4],[],b1J,eZJ,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,13,b1J,eZJ,gg)){c6J.wxVkey=1
}
var h7J=_v()
_(f5J,h7J)
if(_oz(z,14,b1J,eZJ,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(f5J,o8J)
if(_oz(z,15,b1J,eZJ,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(f5J,c9J)
if(_oz(z,16,b1J,eZJ,gg)){c9J.wxVkey=1
}
c6J.wxXCkey=1
h7J.wxXCkey=1
o8J.wxXCkey=1
c9J.wxXCkey=1
_(o4J,f5J)
_(o2J,o4J)
return o2J
}
aXJ.wxXCkey=4
_2z(z,3,tYJ,e,s,gg,aXJ,'tabItem','index','type')
}
lWJ.wxXCkey=1
lWJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/cart/component/sg-collect-order-float-layer/tab/tab-container.wxml'] = [$gwx_XC_18, './components/cart/component/sg-collect-order-float-layer/tab/tab-container.wxml'];else __wxAppCode__['components/cart/component/sg-collect-order-float-layer/tab/tab-container.wxml'] = $gwx_XC_18( './components/cart/component/sg-collect-order-float-layer/tab/tab-container.wxml' );
	;__wxRoute = "components/cart/component/sg-collect-order-float-layer/tab/tab-container";__wxRouteBegin = true;__wxAppCurrentFile__="components/cart/component/sg-collect-order-float-layer/tab/tab-container.js";define("components/cart/component/sg-collect-order-float-layer/tab/tab-container.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../utils/get-poi-id.js"));require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{marketingTabList:{type:Array,value:[]},tabSelectedIndex:{type:Number,value:0},poiId:{type:String,value:""},poi_id_str:{type:String,value:""}},data:{finalPoiId:""},lifetimes:{attached:function(){var t=(0,e.default)(this.properties.poiId,this.properties.poi_id_str);this.setData({finalPoiId:t})}},methods:{onTabItemClicked:function(e){var t=e.currentTarget.dataset,i=t.index,r=t.item;this.triggerEvent("onTabChangeEvent",{index:i,item:r})}}});
},{isPage:false,isComponent:true,currentFile:'components/cart/component/sg-collect-order-float-layer/tab/tab-container.js'});require("components/cart/component/sg-collect-order-float-layer/tab/tab-container.js");