$gwx_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_65 || [];
function gz$gwx_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs'])
Z([3,'handleScroll'])
Z([3,'tabs-scroll-view'])
Z([1,true])
Z(z[3])
Z([[7],[3,'newScrollLeft']])
Z([3,'true'])
Z([1,false])
Z(z[7])
Z([3,'tab'])
Z([[7],[3,'tabList']])
Z([3,'tabId'])
Z([[2,'>'],[[6],[[7],[3,'tabList']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'lxTabView'])
Z([[7],[3,'index']])
Z(z[3])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'tab']],[3,'tabId']],[1,'--']],[[6],[[7],[3,'tab']],[3,'tabName']]])
Z([3,'handleTap'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]],[1,'tab-active tab'],[1,'tab']])
Z([[6],[[7],[3,'tab']],[3,'tabId']])
Z(z[15])
Z([[6],[[7],[3,'tab']],[3,'tabName']])
Z([[2,'+'],[[2,'+'],[[7],[3,'prefix']],[1,'-']],[[7],[3,'index']]])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabId']],[1,1999]])
Z([[6],[[6],[[7],[3,'tabList']],[[7],[3,'currentIndex']]],[3,'secondGrabTabs']])
Z([3,'secondTabClick'])
Z([3,'setNavBarHeight'])
Z([[7],[3,'currentSecondIndex']])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_65=true;
var x=['./components/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_65_1()
var tYX=_n('view')
_rz(z,tYX,'class',0,e,s,gg)
var b1X=_mz(z,'scroll-view',['bindscroll',1,'class',1,'enableFlex',2,'enhanced',3,'scrollLeft',4,'scrollX',5,'showScrollbar',6,'throttle',7],[],e,s,gg)
var o2X=_v()
_(b1X,o2X)
var x3X=function(f5X,o4X,c6X,gg){
var o8X=_v()
_(c6X,o8X)
if(_oz(z,12,f5X,o4X,gg)){o8X.wxVkey=1
var c9X=_mz(z,'lx-event',['bind:moduleOnShow',14,'data-index',1,'needTrigger',2,'uniqueKey',3],[],f5X,o4X,gg)
var o0X=_mz(z,'view',['bindtap',18,'class',1,'data-code',2,'data-index',3,'data-name',4,'id',5],[],f5X,o4X,gg)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,24,f5X,o4X,gg)){lAY.wxVkey=1
}
lAY.wxXCkey=1
_(c9X,o0X)
_(o8X,c9X)
}
o8X.wxXCkey=1
o8X.wxXCkey=3
return c6X
}
o2X.wxXCkey=4
_2z(z,10,x3X,e,s,gg,o2X,'tab','index','tabId')
_(tYX,b1X)
var eZX=_v()
_(tYX,eZX)
if(_oz(z,25,e,s,gg)){eZX.wxVkey=1
var aBY=_mz(z,'second-tabs',['bind:secondTabClick',26,'bind:setNavBarHeight',1,'currentIndex',2,'tabList',3],[],e,s,gg)
_(eZX,aBY)
}
eZX.wxXCkey=1
eZX.wxXCkey=3
_(r,tYX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/tabs/index.wxml'] = [$gwx_XC_65, './components/tabs/index.wxml'];else __wxAppCode__['components/tabs/index.wxml'] = $gwx_XC_65( './components/tabs/index.wxml' );
	;__wxRoute = "components/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/tabs/index.js";define("components/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator");require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{currentTab:{type:Number,value:0},currentIndex:{type:Number,value:0},currentSecondIndex:{type:Number,value:0},tabList:{type:Array,value:[]},tabHeight:{type:Number,value:82},tabWrapHeight:{type:Number,value:88}},observers:{tabList:function(e,t){e!==t&&this.triggerEvent("tabHeightChange")},currentIndex:function(e,t){e!==t&&this.triggerEvent("tabHeightChange")}},data:{newScrollLeft:0},ready:function(){this.triggerEvent("tabHeightChange")},methods:{handleTap:function(e){var t=e.currentTarget.dataset,r=t.code,n=t.name,a=t.index;a!==this.data.currentIndex&&(this.switchTab(a),this.triggerEvent("switchTab",{code:r,name:n,firstTabIndex:a,secondTabIndex:0}),this.triggerEvent("lxEvent",{type:"click",index:a}))},switchTab:function(e){var n=this;return r(t().mark((function r(){var a,i,c,s,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.getSwitchStyle(e);case 2:a=t.sent,i=a.activeBarStyle,c=void 0===i?"":i,s=a.newScrollLeft,l=void 0===s?0:s,n.setData({currentIndex:e,activeBarStyle:c,newScrollLeft:l});case 8:case"end":return t.stop()}}),r)})))()},getSwitchStyle:function(e){var t=this;return new Promise((function(r){t.scrollLeft||(t.scrollLeft=0);var n=t.scrollLeft,a=t.createSelectorQuery();a.selectAll(".tab").boundingClientRect(),a.select(".tabs-scroll-view").boundingClientRect(),a.exec((function(a){var i=a[0],c=a[1];if(i&&0!==i.length&&c){t.tabsRectData&&!t.data.isTopicTab&&0!==t.tabsRectData.length||(t.tabsRectData=i.map((function(e,t){return{tabIndex:t,toLeftPX:n+e.left,tabWidth:e.width}})));var s=t.tabsRectData.find((function(t){return t.tabIndex===e})),l=s.toLeftPX,o=s.tabWidth,u=l-(c.width-o)/2;r({newScrollLeft:u>0?u:0})}else r("")}))}))},handleScroll:function(e){var t=e.detail.scrollLeft;this.scrollLeft=t},lxTabView:function(e){var t=(e||{}).currentTarget.dataset.index;this.triggerEvent("lxEvent",{type:"view",index:t})},secondTabClick:function(t){var r=(t||{}).detail,n=this.data.currentIndex;this.setData({currentSecondGoodsIndex:r.index}),this.triggerEvent("switchTab",e(e({},r),{},{firstTabIndex:n,secondTabIndex:r.index}))},setNavBarHeight:function(){this.triggerEvent("setNavBarHeight")}}});
},{isPage:false,isComponent:true,currentFile:'components/tabs/index.js'});require("components/tabs/index.js");