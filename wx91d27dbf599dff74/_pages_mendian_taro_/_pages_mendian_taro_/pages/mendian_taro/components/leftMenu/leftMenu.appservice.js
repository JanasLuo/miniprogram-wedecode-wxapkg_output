$gwx23_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_22 || [];
function gz$gwx23_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'toupper'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'menu'])
Z([[7],[3,'tabScrollTop']])
Z([[7],[3,'scrollEnable']])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'listHeight']],[[2,'+'],[[7],[3,'listHeight']],[1,'px']],[1,'100%']],[3,';']])
Z([[7],[3,'categoryList']])
Z([3,'cateId'])
Z([3,'onLeftMenuTap'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,'actived'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_22=true;
var x=['./pages/mendian_taro/components/leftMenu/leftMenu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_22_1()
var tMH=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',0,'bindscrolltoupper',1,'bindtouchend',1,'bindtouchstart',2,'class',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var eNH=_v()
_(tMH,eNH)
var bOH=function(xQH,oPH,oRH,gg){
var cTH=_mz(z,'view',['catchtap',10,'class',1,'data-index',2,'data-item',3],[],xQH,oPH,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,14,xQH,oPH,gg)){hUH.wxVkey=1
}
hUH.wxXCkey=1
_(oRH,cTH)
return oRH
}
eNH.wxXCkey=2
_2z(z,8,bOH,e,s,gg,eNH,'item','index','cateId')
_(r,tMH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = [$gwx23_XC_22, './pages/mendian_taro/components/leftMenu/leftMenu.wxml'];else __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = $gwx23_XC_22( './pages/mendian_taro/components/leftMenu/leftMenu.wxml' );
	;__wxRoute = "pages/mendian_taro/components/leftMenu/leftMenu";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/leftMenu/leftMenu.js";define("pages/mendian_taro/components/leftMenu/leftMenu.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({properties:{categoryList:{type:Array,value:[]},isShowRing:{type:Boolean,value:!1,observer:function(t,e,a){this.updateHeight()}}},data:{scrollEnable:!1,current:0,tabScrollTop:0,isIphoneX:(0,t.getGlobalData)().systemInfo.notch},attached:function(){this.scrollTop=0,this.barHeight=2*this.toPx(72),(0,t.getGlobalData)().skuId&&this.setData({scrollEnable:!0})},ready:function(){this.updateHeight()},methods:{updateHeight:function(){var e=(0,t.getGlobalData)().systemInfo.system;e&&e.toLowerCase().indexOf("ios")>-1&&this.setData({listHeight:(0,t.getGlobalData)().systemInfo.screenHeight-(0,t.getGlobalData)().navHeight-this.toPx(88)-(this.data.isShowRing?35:0)})},onLeftMenuTap:function(t){this.lastTimeStamp&&t.timeStamp-this.lastTimeStamp<300||(this.lastTimeStamp=t.timeStamp,this.updateCurrent(t.currentTarget.dataset.index),this.triggerEvent("tapLeftMenu",t.currentTarget.dataset))},touchStart:function(t){this.setData({startY:t.touches[0].clientY})},touchEnd:function(t){var e=t.changedTouches[0].clientY-this.data.startY;this.scrollTop<5&&e>60&&this.triggerEvent("pageDown")},onScroll:function(t){this.scrollTop=t.detail.scrollTop},toupper:function(){this.arriveTop=!0},updateCurrent:function(t){this.setData({current:t}),this.scrollPosition(t)},scrollPosition:function(e){var a=this,i=wx.createSelectorQuery().in(this);i.selectAll(".item").boundingClientRect(),i.exec(function(i){i=i[0];for(var o=0,s=.8*((0,t.getGlobalData)().systemInfo.windowHeight-a.barHeight),n=0;n<e;n++)o+=i[n].height;o>s?a.setData({tabScrollTop:o+i[e].height-s/2}):a.setData({tabScrollTop:0})})},toPx:function(e){return e/750*(0,t.getGlobalData)().systemInfo.windowWidth}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/leftMenu/leftMenu.js'});require("pages/mendian_taro/components/leftMenu/leftMenu.js");