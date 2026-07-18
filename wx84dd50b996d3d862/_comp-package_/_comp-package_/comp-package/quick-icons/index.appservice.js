$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isHide']]],[[2,'||'],[[7],[3,'clientType']],[[6],[[7],[3,'list']],[3,'length']]]])
Z([3,'icons-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'compList']],[3,'length']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'compList']],[3,'length']],[1,1]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./comp-package/quick-icons/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',1,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,2,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,3,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,4,e,s,gg)){cAB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(f7,c8)
}
f7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/quick-icons/index.wxml'] = [$gwx0_XC_2, './comp-package/quick-icons/index.wxml'];else __wxAppCode__['comp-package/quick-icons/index.wxml'] = $gwx0_XC_2( './comp-package/quick-icons/index.wxml' );
	;__wxRoute = "comp-package/quick-icons/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/quick-icons/index.js";define("comp-package/quick-icons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../service/location.js")),a=o(require("../../utils/debounce.js")),n=o(require("../../utils/util.js")),i=require("../../service/handleAdData.js");function o(e){return e&&e.__esModule?e:{default:e}}Component({options:{pureDataPattern:/^_/},properties:{refreshNumber:{type:Number,value:0,observer:function(e,t){if(e&&e!==t){if(!this.data.__compReady)return void console.warn("组件未准备完毕");if(!this.data.__compLoaded)return void console.warn("组件数据未加载完毕");if(!this.data.__compShow)return;this.getCompInfo()}}},trigger:{type:Boolean,value:!1},city:{type:Boolean,value:!1},list:{type:Array,value:[],observer:function(e){e&&e.length&&this.getCompInfo()}},clientType:{type:Number,value:0}},data:{__compShow:!1,__compReady:!1,__compLoaded:!1,__observerCard:null,isHide:!1,compList:[],current:0},lifetimes:{ready:function(){this.data.__compReady=!0,this.getCompInfo()},detached:function(){this.data.__observerCard&&this.data.__observerCard.disconnect()}},methods:{swiperChange:function(e){var t=this,r=e.detail.current;this.setData({current:r},(function(){t.iconsWrapperShow()}))},resourceClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data,o=i.trigger,s=i.compList[r][a];if(o)this.triggerEvent("sweet",s);else{var c=s.ReportPoint||s.reportPoint,u=s.SweetName||s.sweetName;c&&getApp().AH_STAT.Event.stat("evt","click",c,u),n.default.sweetJumpToNext(s)}})),getCompInfo:function(){var a=this;return t(e().mark((function t(){var n,o,s,c,u,d,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.data,o=n.city,s=n.list,c=n.clientType,!s.length){e.next=5;break}return a.data.__compLoaded=!0,a.renderList(s),e.abrupt("return");case 5:if(c){e.next=8;break}return console.error("请设置 clientType"),e.abrupt("return");case 8:if(a.data.__compLoaded=!1,u={clientType:c},!o){e.next=15;break}return e.next=13,r.default.getArea();case 13:d=e.sent,u.cityid=d.cityid;case 15:return e.next=17,(0,i.getPlainSweetByManager)(u);case 17:if(p=e.sent,a.data.__compLoaded=!0,p.length){e.next=22;break}return a.setData({isHide:!0}),e.abrupt("return");case 22:a.renderList(p);case 23:case"end":return e.stop()}}),t)})))()},renderList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=t.reduce((function(e,t,r,a){return r%5==0&&e.push(a.slice(r,r+5)),e}),[]);this.setData({compList:r},(function(){e.observerCardShow()}))},observerCardShow:function(){var e=this;this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerCard=this.createIntersectionObserver(this),this.data.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".icons-wrapper",(function(t){e.data.__compShow=!1,0!=t.intersectionRatio&&(e.data.__compShow=!0,e.iconsWrapperShow())}))},iconsWrapperShow:function(){var e=this.data;e.compList[e.current].map((function(e){var t=e.ShowPoint||e.showPoint,r=e.SweetName||e.sweetName;t&&getApp().AH_STAT.Event.stat("evt","show",t,r)}))}}});
},{isPage:false,isComponent:true,currentFile:'comp-package/quick-icons/index.js'});require("comp-package/quick-icons/index.js");