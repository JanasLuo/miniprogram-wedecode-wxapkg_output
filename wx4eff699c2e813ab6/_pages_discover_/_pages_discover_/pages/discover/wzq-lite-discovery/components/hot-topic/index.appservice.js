$gwx21_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_22 || [];
function gz$gwx21_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'topicList']])
Z(z[0])
Z([3,'__l'])
Z([[7],[3,'categoryId']])
Z([3,'data-v-43d4227a'])
Z([[7],[3,'item']])
Z([[7],[3,'reportPrefix']])
Z([[6],[[7],[3,'item']],[3,'topic_id']])
Z([[7],[3,'index']])
Z([[2,'+'],[1,'c80099fa-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_22=true;
var x=['./pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_22_1()
var oFF=_v()
_(r,oFF)
var fGF=function(hIF,cHF,oJF,gg){
var oLF=_mz(z,'topic-item',['bind:__l',4,'categoryId',1,'class',2,'item',3,'reportPrefix',4,'topicId',5,'topicIndex',6,'vueId',7],[],hIF,cHF,gg)
_(oJF,oLF)
return oJF
}
oFF.wxXCkey=4
_2z(z,2,fGF,e,s,gg,oFF,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'] = [$gwx21_XC_22, './pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'];else __wxAppCode__['pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml'] = $gwx21_XC_22( './pages/discover/wzq-lite-discovery/components/hot-topic/index.wxml' );
	;__wxRoute = "pages/discover/wzq-lite-discovery/components/hot-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/discover/wzq-lite-discovery/components/hot-topic/index.js";define("pages/discover/wzq-lite-discovery/components/hot-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/discover/wzq-lite-discovery/components/hot-topic/index"],{"0816":function(e,t,n){n.r(t);var o=n("a34a"),r=n.n(o),c=n("ed09");function i(e,t,n,o,r,c,i){try{var a=e[c](i),s=a.value}catch(e){return void n(e)}a.done?t(s):Promise.resolve(s).then(o,r)}n("5f03");var a={components:{topicItem:function(){Promise.all([n.e("common/vendor"),n.e("/pages/discover/wzq-lite-discovery/components/hot-topic/topic-item")]).then(function(){return resolve(n("1724"))}.bind(null,n)).catch(n.oe)}},props:{categoryId:{type:String,default:null},reportPrefix:{type:String,default:null}},setup:function(e,t){var n,o,a=t.emit,s=Object(c.inject)("stockBridge"),p=Object(c.ref)([]),u=Object(c.ref)(!1),l=function(e){return s.request("https://wzq.tenpay.com/group/newstockgroup/comment/indexTopicAggregation","GET",e)},d=(n=r.a.mark((function e(){var t,n,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!u.value){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,t={},e.next=6,l(t);case 6:n=e.sent,(o=n.data)&&(p.value=o),a("refreshSuccess",p),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(2),a("refreshFail");case 17:case"end":return e.stop()}}),e,null,[[2,13]])})),o=function(){var e=this,t=arguments;return new Promise((function(o,r){var c=n.apply(e,t);function a(e){i(c,o,r,a,s,"next",e)}function s(e){i(c,o,r,a,s,"throw",e)}a(void 0)}))},function(){return o.apply(this,arguments)});return Object(c.onMounted)((function(){d()})),{topicList:p,refresh:d}}},s=(n("749e0"),n("2877")),p=Object(s.a)(a,(function(){this.$createElement;this._self._c}),[],!1,null,"43d4227a",null);t.default=p.exports},"749e0":function(e,t,n){var o=n("c177");n.n(o).a},c177:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/discover/wzq-lite-discovery/components/hot-topic/index-create-component",{"/pages/discover/wzq-lite-discovery/components/hot-topic/index-create-component":function(e,t,n){n("543d").createComponent(n("0816"))}},[["/pages/discover/wzq-lite-discovery/components/hot-topic/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/discover/wzq-lite-discovery/components/hot-topic/index.js'});require("pages/discover/wzq-lite-discovery/components/hot-topic/index.js");