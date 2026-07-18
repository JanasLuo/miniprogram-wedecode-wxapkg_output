$gwx16_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_30 || [];
function gz$gwx16_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'tabList']],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([3,'index-tab-wrapper'])
Z([[2,'!'],[[7],[3,'hideHeader']]])
Z([3,'index-tab-content'])
Z([[7],[3,'tabList']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'id']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_30=true;
var x=['./pages/show/detail/components/index-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_30_1()
var oXI=_v()
_(r,oXI)
if(_oz(z,0,e,s,gg)){oXI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',1,e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,2,e,s,gg)){cZI.wxVkey=1
}
var h1I=_n('view')
_rz(z,h1I,'class',3,e,s,gg)
var o2I=_v()
_(h1I,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_n('slot')
_rz(z,e8I,'name',6,l5I,o4I,gg)
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=2
_2z(z,4,c3I,e,s,gg,o2I,'item','index','id')
var b9I=_n('slot')
_(h1I,b9I)
_(fYI,h1I)
cZI.wxXCkey=1
_(oXI,fYI)
}
oXI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = [$gwx16_XC_30, './pages/show/detail/components/index-tab/index.wxml'];else __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = $gwx16_XC_30( './pages/show/detail/components/index-tab/index.wxml' );
	;__wxRoute = "pages/show/detail/components/index-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/index-tab/index.js";define("pages/show/detail/components/index-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({externalClasses:[],options:{multipleSlots:!0},properties:{tabList:{type:Array,value:[],observer:function(){}},fixedTop:{type:Number,value:0},scrollWrapperId:{type:String,value:""},isNewDetail:{type:Boolean,value:!0},hideHeader:{type:Boolean}},data:{activeId:""},ready:function(){var e=(this.data.tabList[0]||{}).id;this.setData({activeId:e}),this.triggerEvent("tabChange",e),this.handelPageScroll()},methods:{handelPageScroll:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),c=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,a,i,o,c,u,s,l,p,d;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=wx.getSystemInfoSync(),a=n.windowHeight,i=t.data.fixedTop+e.rpx2px(100),o=!0,c=!1,u=void 0,r.prev=5,s=regeneratorRuntime.mark((function e(){var r,n,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=p.value,e.next=3,new Promise((function(e,t){wx.createSelectorQuery().select("#"+r.id).boundingClientRect().exec((function(t){e(t[0])}))}));case 3:if(n=e.sent){e.next=6;break}return e.abrupt("return","continue");case 6:if(o=n.top,c=n.height,!(Math.min(a,o+c)-Math.max(i,o)>0)){e.next=12;break}return t.setData({activeId:r.id}),t.triggerEvent("tabChange",r.id),e.abrupt("return","break");case 12:case"end":return e.stop()}}),e,t)})),l=t.data.tabList[Symbol.iterator]();case 8:if(o=(p=l.next()).done){r.next=19;break}return r.delegateYield(s(),"t0",10);case 10:d=r.t0,r.t1=d,r.next="continue"===r.t1?14:"break"===r.t1?15:16;break;case 14:return r.abrupt("continue",16);case 15:return r.abrupt("break",19);case 16:o=!0,r.next=8;break;case 19:r.next=25;break;case 21:r.prev=21,r.t2=r.catch(5),c=!0,u=r.t2;case 25:r.prev=25,r.prev=26,!o&&l.return&&l.return();case 28:if(r.prev=28,!c){r.next=31;break}throw u;case 31:return r.finish(28);case 32:return r.finish(25);case 33:case"end":return r.stop()}}),r,t,[[5,21,25,33],[26,,28,32]])})))()},handleTabClick:function(t){var r=(t.currentTarget.dataset||{}).id;if(r){var n=e.rpx2px(100);wx.createSelectorQuery().select("#"+this.data.scrollWrapperId).boundingClientRect().exec((function(e){if(e[0]){var t=e[0].top;wx.createSelectorQuery().select("#"+r).boundingClientRect().exec((function(e){if(e[0]){var a=e[0].top;wx.pageScrollTo({scrollTop:a-t-n})}else wx.pageScrollTo({selector:"#"+r})}))}else wx.pageScrollTo({selector:"#"+r})}))}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/index-tab/index.js'});require("pages/show/detail/components/index-tab/index.js");