$gwx56_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_61 || [];
function gz$gwx56_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1=[];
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
Z([3,'tab-icon'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/travelcube/fb45c979385308c7498827e0ff06dbf61206.png'])
Z([[6],[[6],[[7],[3,'tabList']],[[7],[3,'currentIndex']]],[3,'secondGrabTabs']])
Z([3,'secondTabClick'])
Z([3,'setNavBarHeight'])
Z([[7],[3,'currentSecondIndex']])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_61=true;
var x=['./shangou/components/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_61_1()
var fE3=_n('view')
_rz(z,fE3,'class',0,e,s,gg)
var hG3=_mz(z,'scroll-view',['bindscroll',1,'class',1,'enableFlex',2,'enhanced',3,'scrollLeft',4,'scrollX',5,'showScrollbar',6,'throttle',7],[],e,s,gg)
var oH3=_v()
_(hG3,oH3)
var cI3=function(lK3,oJ3,aL3,gg){
var eN3=_v()
_(aL3,eN3)
if(_oz(z,12,lK3,oJ3,gg)){eN3.wxVkey=1
var bO3=_mz(z,'lx-event',['bind:moduleOnShow',14,'data-index',1,'needTrigger',2,'uniqueKey',3],[],lK3,oJ3,gg)
var oP3=_mz(z,'view',['bindtap',18,'class',1,'data-code',2,'data-index',3,'data-name',4,'id',5],[],lK3,oJ3,gg)
var xQ3=_v()
_(oP3,xQ3)
if(_oz(z,24,lK3,oJ3,gg)){xQ3.wxVkey=1
var oR3=_mz(z,'image',['class',25,'mode',1,'src',2],[],lK3,oJ3,gg)
_(xQ3,oR3)
}
xQ3.wxXCkey=1
xQ3.wxXCkey=3
_(bO3,oP3)
_(eN3,bO3)
}
eN3.wxXCkey=1
eN3.wxXCkey=3
return aL3
}
oH3.wxXCkey=4
_2z(z,10,cI3,e,s,gg,oH3,'tab','index','tabId')
_(fE3,hG3)
var cF3=_v()
_(fE3,cF3)
if(_oz(z,28,e,s,gg)){cF3.wxVkey=1
var fS3=_mz(z,'second-tabs',['bind:secondTabClick',29,'bind:setNavBarHeight',1,'currentIndex',2,'tabList',3],[],e,s,gg)
_(cF3,fS3)
}
cF3.wxXCkey=1
cF3.wxXCkey=3
_(r,fE3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/tabs/index.wxml'] = [$gwx56_XC_61, './shangou/components/tabs/index.wxml'];else __wxAppCode__['shangou/components/tabs/index.wxml'] = $gwx56_XC_61( './shangou/components/tabs/index.wxml' );
	;__wxRoute = "shangou/components/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/tabs/index.js";define("shangou/components/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator");e(require("../../app.js"));Component({properties:{currentTab:{type:Number,value:0},currentIndex:{type:Number,value:0},currentSecondIndex:{type:Number,value:0},tabList:{type:Array,value:[]},tabHeight:{type:Number,value:82},tabWrapHeight:{type:Number,value:88}},observers:{tabList:function(e,t){e!==t&&this.triggerEvent("tabHeightChange")},currentIndex:function(e,t){e!==t&&this.triggerEvent("tabHeightChange")}},data:{newScrollLeft:0},ready:function(){this.triggerEvent("tabHeightChange")},methods:{handleTap:function(e){var t=e.currentTarget.dataset,r=t.code,n=t.name,a=t.index;a!==this.data.currentIndex&&(this.switchTab(a),this.triggerEvent("switchTab",{code:r,name:n,firstTabIndex:a,secondTabIndex:0}),this.triggerEvent("lxEvent",{type:"click",index:a}))},switchTab:function(e){var t=this;return n(r().mark((function n(){var a,i,c,s,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.getSwitchStyle(e);case 2:a=r.sent,i=a.activeBarStyle,c=void 0===i?"":i,s=a.newScrollLeft,l=void 0===s?0:s,t.setData({currentIndex:e,activeBarStyle:c,newScrollLeft:l});case 8:case"end":return r.stop()}}),n)})))()},getSwitchStyle:function(e){var t=this;return new Promise((function(r){t.scrollLeft||(t.scrollLeft=0);var n=t.scrollLeft,a=t.createSelectorQuery();a.selectAll(".tab").boundingClientRect(),a.select(".tabs-scroll-view").boundingClientRect(),a.exec((function(a){var i=a[0],c=a[1];if(i&&0!==i.length&&c){t.tabsRectData&&!t.data.isTopicTab&&0!==t.tabsRectData.length||(t.tabsRectData=i.map((function(e,t){return{tabIndex:t,toLeftPX:n+e.left,tabWidth:e.width}})));var s=t.tabsRectData.find((function(t){return t.tabIndex===e})),l=s.toLeftPX,u=s.tabWidth,o=l-(c.width-u)/2;r({newScrollLeft:o>0?o:0})}else r("")}))}))},handleScroll:function(e){var t=e.detail.scrollLeft;this.scrollLeft=t},lxTabView:function(e){var t=(e||{}).currentTarget.dataset.index;this.triggerEvent("lxEvent",{type:"view",index:t})},secondTabClick:function(e){var r=(e||{}).detail,n=this.data.currentIndex;this.setData({currentSecondGoodsIndex:r.index}),this.triggerEvent("switchTab",t(t({},r),{},{firstTabIndex:n,secondTabIndex:r.index}))},setNavBarHeight:function(){this.triggerEvent("setNavBarHeight")}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/tabs/index.js'});require("shangou/components/tabs/index.js");