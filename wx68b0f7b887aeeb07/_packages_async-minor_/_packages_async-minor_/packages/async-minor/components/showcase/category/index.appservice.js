$gwx57_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_74 || [];
function gz$gwx57_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'>'],[[7],[3,'activeTitleIndex']],[[2,'-'],[1,1]]])
Z([3,'handleScroll'])
Z([3,'handleGroupTouchStart'])
Z([3,'groups'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'shouldCheckActive']]],[[2,'+'],[1,'group-'],[[7],[3,'activeIndex']]],[1,null]])
Z([1,true])
Z(z[6])
Z([[7],[3,'categoryList']])
Z([[7],[3,'index']])
Z([3,'group'])
Z([a,[3,'group-'],z[9]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'banner']],[[6],[[6],[[7],[3,'item']],[3,'banner']],[3,'imageUrl']]])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'item']],[3,'banner']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'path']])
Z([3,'linkIndex'])
Z([3,'link'])
Z([[6],[[7],[3,'item']],[3,'subCategoryList']])
Z([[7],[3,'linkIndex']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'appId']])
Z(z[14])
Z(z[15])
Z(z[21])
Z(z[16])
Z([[7],[3,'link']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'path']])
Z([[6],[[7],[3,'link']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_74=true;
var x=['./packages/async-minor/components/showcase/category/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_74_1()
var o8Q=_n('view')
_rz(z,o8Q,'class',0,e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,1,e,s,gg)){c9Q.wxVkey=1
}
var o0Q=_mz(z,'scroll-view',['bindscroll',2,'bindtouchstart',1,'class',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
var aBR=function(eDR,tCR,bER,gg){
var xGR=_mz(z,'view',['class',10,'id',1],[],eDR,tCR,gg)
var oHR=_v()
_(xGR,oHR)
if(_oz(z,12,eDR,tCR,gg)){oHR.wxVkey=1
var fIR=_mz(z,'a',['appId',13,'bind:contactback',1,'bind:navigate',2,'im',3,'itemInfo',4,'linkType',5,'path',6],[],eDR,tCR,gg)
_(oHR,fIR)
}
var cJR=_v()
_(xGR,cJR)
var hKR=function(cMR,oLR,oNR,gg){
var aPR=_mz(z,'a',['appId',24,'bind:contactback',1,'bind:navigate',2,'customClass',3,'im',4,'itemInfo',5,'linkType',6,'path',7],[],cMR,oLR,gg)
var tQR=_v()
_(aPR,tQR)
if(_oz(z,32,cMR,oLR,gg)){tQR.wxVkey=1
}
tQR.wxXCkey=1
_(oNR,aPR)
return oNR
}
cJR.wxXCkey=4
_2z(z,22,hKR,eDR,tCR,gg,cJR,'link','linkIndex','{{ linkIndex }}')
oHR.wxXCkey=1
oHR.wxXCkey=3
_(bER,xGR)
return bER
}
lAR.wxXCkey=4
_2z(z,8,aBR,e,s,gg,lAR,'item','index','{{ index }}')
_(o8Q,o0Q)
c9Q.wxXCkey=1
_(r,o8Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = [$gwx57_XC_74, './packages/async-minor/components/showcase/category/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = $gwx57_XC_74( './packages/async-minor/components/showcase/category/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/category/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/category/index.js";define("packages/async-minor/components/showcase/category/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wKxz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,t,i){i.d(t,"a",function(){return a});i("taYb"),i("7WUL");function a(e){var{extraData:t={}}=e;return{linkType:"weapplink"===e.linkType&&2==t.linkType?"otherWeapp":e.linkType||"",appId:t.otherWeappAppid||"",path:t.otherWeappLink||"",useShortLink:+t.useShortLink||0,shortLink:t.shortLink||""}}},wKxz:function(e,t,i){i.r(t);var a=i("Fcif"),r=i("taYb"),n=i("a1Mm"),s=i("zwWb"),o=i("9KEa"),c=i("94yW"),{windowHeight:l,system:h}=Object(o.b)(),d=-1!==h.indexOf("Android");Component({properties:{componentData:{type:Object,value:{},observer:"init"},extraData:{type:Object,value:{}}},data:{categoryList:[],skeletonNumList:[],activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},attached(){this.obList=[],this.groupHeightList=[],this.bannerHeightList=[],this.top=0,this._handleScroll=null},ready(){this.initObserver()},detached(){this.emptyObserver()},methods:{init(){var{categoryList:e=[]}=r.a.toCamelCase(this.properties.componentData);e=e.map(e=>{var{subCategoryList:t=[],banner:i={}}=e;return t.forEach(e=>{e.imageUrl=Object(n.a)(e.imageUrl,"!400x0.jpg"),e.navInfo=Object(c.a)(e)}),i.imageUrl&&(i.imageUrl=Object(n.a)(i.imageUrl,"!650x0.jpg")),Object(a.a)({},e,{navInfo:Object(c.a)(i),subCategoryList:t,banner:i})}),this.setData({categoryList:e,skeletonNumList:this.getSkeletonNumList(e),activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},()=>{this.calcGroupHeight()})},getSkeletonNumList:e=>e.map(e=>{var t=3-e.subCategoryList.length%3;return 3===t?0:t}),initObserver(){var e=this.createIntersectionObserver();e.relativeToViewport().observe(".hairline",e=>{0===e.intersectionRatio?this.setData({navFixed:!0}):this.setData({navFixed:!1})}),this.obList.push(e)},emptyObserver(){this.obList.forEach(e=>{e.disconnect()}),this.obList=[]},calcGroupHeight(){wx.createSelectorQuery().in(this).selectAll(".group").boundingClientRect(e=>{e&&(this.groupHeightList=e.map(e=>e.height))}).exec(),wx.createSelectorQuery().in(this).selectAll(".groups >>> .banner").boundingClientRect(e=>{if(e&&0!==e.length){var t=0;this.bannerHeightList=this.data.categoryList.map(i=>i.banner&&i.banner.imageUrl?e[t++].height:0)}}).exec(),wx.createSelectorQuery().in(this).select(".category").boundingClientRect(e=>{e&&(this.top=d?e.top:e.top/2)}).exec()},handleScroll(e){this._handleScroll||this.createScrollHandler(),this._handleScroll(e)},createScrollHandler(){this._handleScroll=Object(s.a)(e=>{var{scrollTop:t,deltaY:i}=e.detail,{activeIndex:a,activeTitleIndex:r,shouldCheckActive:n,navFixed:s}=this.data;if(this.fixCategoryContainer(s,i),n){var[o,c]=this.getActiveIndex(t),h={activeTitleIndex:c};if(a!==o)h.activeIndex=o,wx.createSelectorQuery().in(this).select("#nav-item-"+o).boundingClientRect(e=>{var t=e.top;wx.createSelectorQuery().in(this).select(".nav").scrollOffset(e=>{h.navScrollTop=t+e.scrollTop-l/3,this.setData(h)}).exec()}).exec();else{if(r===c)return;this.setData(h)}}},100)},fixCategoryContainer(e,t,i){void 0===i&&(i=30),e&&t>i&&wx.pageScrollTo({scrollTop:this.top,duration:0})},getActiveIndex(e){var t=0,i=0,a=-1;return this.groupHeightList.some((r,n)=>{var{banner:s={}}=this.data.categoryList[n];return t+r>e?(i=n,a=s.imageUrl&&t+this.bannerHeightList[n]>e?-1:n,!0):(t+=r,!1)}),[i,a]},handleNavClick(e){var{navIndex:t}=e.currentTarget.dataset,{banner:i={}}=this.data.categoryList[t],a={activeIndex:t,shouldCheckActive:!1};i.imageUrl?a.activeTitleIndex=-1:a.activeTitleIndex=t,this.setData(a)},handleGroupTouchStart(){var{shouldCheckActive:e}=this.data;e||this.setData({shouldCheckActive:!0})},handleNavigate(e){var{detail:t={}}=e;this.triggerEvent("navigate",t)},handleContactBack(e){var{detail:t={}}=e;this.triggerEvent("contactback",t)}}})},zwWb:function(e,t,i){var a=i("Ix7h");t.a=a.a}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/category/index.js'});require("packages/async-minor/components/showcase/category/index.js");