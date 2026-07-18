$gwx92_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_1 || [];
function gz$gwx92_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'letter-preview-wrap data-v-e4544014'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-e4544014'])
Z([[4],[[5],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,false])
Z([3,'center'])
Z([3,'2243faec-1'])
Z(z[1])
Z(z[3])
Z([[7],[3,'formData']])
Z([3,'2243faec-2'])
Z([[7],[3,'isLoadingSubmit']])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_1=true;
var x=['./powerbank/activeLoveLetter/components/letterPreview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_1_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var cF=_mz(z,'navigation-bar',['bind:__l',1,'catchtouchmove',1,'class',2,'data-event-opts',3,'showBack',4,'titleLayout',5,'vueId',6],[],e,s,gg)
_(oD,cF)
var hG=_mz(z,'letter-content',['bind:__l',8,'class',1,'formData',2,'vueId',3],[],e,s,gg)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/activeLoveLetter/components/letterPreview.wxml'] = [$gwx92_XC_1, './powerbank/activeLoveLetter/components/letterPreview.wxml'];else __wxAppCode__['powerbank/activeLoveLetter/components/letterPreview.wxml'] = $gwx92_XC_1( './powerbank/activeLoveLetter/components/letterPreview.wxml' );
	;__wxRoute = "powerbank/activeLoveLetter/components/letterPreview";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/activeLoveLetter/components/letterPreview.js";define("powerbank/activeLoveLetter/components/letterPreview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();require("../common/vendor.js"),(e.webpackJsonp=e.webpackJsonp||[]).push([["activeLoveLetter/components/letterPreview"],{"0a39":function(e,t,n){n.d(t,"b",(function(){return a})),n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return o}));var o={navigationBar:function(){return n.e("components/navigationBar/navigationBar").then(n.bind(null,"3b59"))}},a=function(){var e=this.$createElement;this._self._c},i=[]},"174b":function(e,t,n){n.r(t);var o=n("0a39"),a=n("6f5d");for(var i in a)"default"!==i&&function(e){n.d(t,e,(function(){return a[e]}))}(i);n("45fe");var r=n("f0c5"),c=Object(r.a)(a.default,o.b,o.c,!1,null,"e4544014",null,!1,o.a,void 0);t.default=c.exports},"283a":function(e,t,n){},"45fe":function(e,t,n){var o=n("283a");n.n(o).a},"6f5d":function(e,t,n){n.r(t);var o=n("f9d9"),a=n.n(o);for(var i in o)"default"!==i&&function(e){n.d(t,e,(function(){return o[e]}))}(i);t.default=a.a},f9d9:function(e,t,n){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o,a=(o=n("beb0"))&&o.__esModule?o:{default:o},i=n("4d1e");var r={components:{letterContent:function(){n.e("activeLoveLetter/components/letterContent").then(function(){return resolve(n("65e6"))}.bind(null,n)).catch(n.oe)}},props:{formData:{type:Object,default:function(){return{content:""}}},bizId:{type:Number,default:-1}},data:function(){return{isLoadingSubmit:!1,activeUrl:""}},mounted:function(){a.default.sendMV("TEMP_520_BACK_EDIT"),a.default.sendMV("TEMP_520_SUBMIT_SEND")},methods:{goBack:function(){var e=this;a.default.sendMC("TEMP_520_BACK_EDIT"),setTimeout((function(){e.$emit("back")}),1e3)},onSubmit:function(){var t=this;a.default.sendMC("TEMP_520_SUBMIT_SEND"),this.isLoadingSubmit=!0,(0,i.sendPrivateLetter)({bizId:this.bizId}).then((function(n){var o=n.sendResult,a=n.activityAwardResult,i=n.sendRestNum;o&&setTimeout((function(){e.redirectTo({url:"/activeLoveLetter/pages/afterSend?activityAwardResult=".concat(a,"&sendRestNum=").concat(i,"&mobile=").concat(t.formData.receiverMobile)})}),1e3)})).finally((function(){setTimeout((function(){t.isLoadingSubmit=!1}),1e3)}))},handleBackAction:function(){getCurrentPages().length>1?e.navigateBack():e.reLaunch({url:"/pages/index/index"})}}};t.default=r}).call(this,n("543d").default)}}]),(e.webpackJsonp=e.webpackJsonp||[]).push(["activeLoveLetter/components/letterPreview-create-component",{"activeLoveLetter/components/letterPreview-create-component":function(e,t,n){n("543d").createComponent(n("174b"))}},[["activeLoveLetter/components/letterPreview-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/activeLoveLetter/components/letterPreview.js'});require("powerbank/activeLoveLetter/components/letterPreview.js");