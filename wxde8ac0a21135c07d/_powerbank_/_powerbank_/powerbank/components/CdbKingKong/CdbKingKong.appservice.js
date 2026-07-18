$gwx92_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_29 || [];
function gz$gwx92_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'entry'])
Z([[7],[3,'kingKongList']])
Z(z[0])
Z([3,'kingKong-item _div data-v-45d38001'])
Z([[6],[[7],[3,'entry']],[3,'tipText']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'data-v-45d38001']],[1,'kingKong-item-container']],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'entry']],[3,'needLogin']],[[2,'!'],[[7],[3,'isLogin']]]],[1,''],[1,'hide']]],[[2,'?:'],[[6],[[7],[3,'entry']],[3,'showAnimation']],[1,'zoomOut bounceInUp'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'getLoginCode']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'kingKongList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[7],[3,'isLogging']])
Z([3,'none'])
Z([3,'true'])
Z([3,'_img data-v-45d38001'])
Z([[6],[[7],[3,'entry']],[3,'icon']])
Z(z[6])
Z([[4],[[5],[[5],[[5],[[5],[1,'data-v-45d38001']],[1,'kingKong-item-container']],[[2,'?:'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'entry']],[3,'needLogin']],[[2,'!'],[[7],[3,'isLogin']]]]],[1,''],[1,'hide']]],[[2,'?:'],[[6],[[7],[3,'entry']],[3,'showAnimation']],[1,'zoomOut bounceInUp'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'onClickEntry']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'kingKongList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_29=true;
var x=['./powerbank/components/CdbKingKong/CdbKingKong.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_29_1()
var oBH=_v()
_(r,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_n('view')
_rz(z,oHH,'class',4,fEH,oDH,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,5,fEH,oDH,gg)){cIH.wxVkey=1
}
var oJH=_mz(z,'button',['bindtap',6,'class',1,'data-event-opts',2,'disabled',3,'hoverClass',4,'plain',5],[],fEH,oDH,gg)
var lKH=_mz(z,'image',['class',12,'src',1],[],fEH,oDH,gg)
_(oJH,lKH)
_(oHH,oJH)
var aLH=_mz(z,'button',['bindtap',14,'class',1,'data-event-opts',2],[],fEH,oDH,gg)
var tMH=_mz(z,'image',['class',17,'src',1],[],fEH,oDH,gg)
_(aLH,tMH)
_(oHH,aLH)
cIH.wxXCkey=1
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=4
_2z(z,2,xCH,e,s,gg,oBH,'entry','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/CdbKingKong/CdbKingKong.wxml'] = [$gwx92_XC_29, './powerbank/components/CdbKingKong/CdbKingKong.wxml'];else __wxAppCode__['powerbank/components/CdbKingKong/CdbKingKong.wxml'] = $gwx92_XC_29( './powerbank/components/CdbKingKong/CdbKingKong.wxml' );
	;__wxRoute = "powerbank/components/CdbKingKong/CdbKingKong";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/CdbKingKong/CdbKingKong.js";define("powerbank/components/CdbKingKong/CdbKingKong.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../npm/@mtfe/mt-power-api/index.js").wx,t=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(t.webpackJsonp=t.webpackJsonp||[]).push([["components/CdbKingKong/CdbKingKong"],{"08cc":function(n,t,e){e.r(t);var o=e("8dd0"),r=e.n(o);for(var i in o)"default"!==i&&function(n){e.d(t,n,(function(){return o[n]}))}(i);t.default=r.a},"41f6":function(n,t,e){},4614:function(n,t,e){e.d(t,"b",(function(){return o})),e.d(t,"c",(function(){return r})),e.d(t,"a",(function(){}));var o=function(){var n=this.$createElement;this._self._c},r=[]},"8dd0":function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=a(o("a34a")),i=o("2f62"),c=a(o("9a58"));function a(n){return n&&n.__esModule?n:{default:n}}function u(n,t,e,o,r,i,c){try{var a=n[i](c),u=a.value}catch(n){return void e(n)}a.done?t(u):Promise.resolve(u).then(o,r)}function s(n,t){var e=Object.keys(n);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(n);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(n,t).enumerable}))),e.push.apply(e,o)}return e}function f(n,t,e){return t in n?Object.defineProperty(n,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):n[t]=e,n}var l={name:"CdbKingKong",props:{list:{type:Array,required:!0}},data:function(){return{currentEntry:{},isLogging:!1,kingKongList:this.list}},computed:function(n){for(var t=1;t<arguments.length;t++){var e=null!=arguments[t]?arguments[t]:{};t%2?s(Object(e),!0).forEach((function(t){f(n,t,e[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(e)):s(Object(e)).forEach((function(t){Object.defineProperty(n,t,Object.getOwnPropertyDescriptor(e,t))}))}return n}({},(0,i.mapState)(["isLogin"])),watch:{list:{handler:function(n){this.kingKongList=n}}},methods:{login:function(n){var t=this;this.isLogin||(this.isLogging=!0,c.default.login(n).then((function(n){console.log("手机号授权登录结果:",n),"succ"===n.status&&t.$emit("".concat(t.currentEntry.callBackName))})).finally((function(){t.isLogging=!1})))},onGetPhoneNumber:function(n){this.login(n)},getLoginCode:function(t){var e,o=this;return(e=r.default.mark((function e(){var i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o.currentEntry=t,!o.isLogin){e.next=3;break}return e.abrupt("return");case 3:if(!o.isLogging){e.next=6;break}return n.showToast({title:"正在处理请稍后",icon:"loading"}),e.abrupt("return");case 6:return o.isLogging=!0,console.log("调起cardLogin"),e.next=10,c.default.cardLogin();case 10:i=e.sent,console.log("result:",i),(null==i?void 0:i.token)&&o.$emit("".concat(o.currentEntry.callBackName)),console.log("here!!!!!"),o.isLogging=!1;case 15:case"end":return e.stop()}}),e)})),function(){var n=this,t=arguments;return new Promise((function(o,r){var i=e.apply(n,t);function c(n){u(i,o,r,c,a,"next",n)}function a(n){u(i,o,r,c,a,"throw",n)}c(void 0)}))})()},onClickEntry:function(n){console.log("onClickEntry??"),this.$emit("".concat(n.callBackName))}}};e.default=l},c020:function(n,t,e){e.r(t);var o=e("4614"),r=e("08cc");for(var i in r)"default"!==i&&function(n){e.d(t,n,(function(){return r[n]}))}(i);e("fe57");var c=e("f0c5"),a=Object(c.a)(r.default,o.b,o.c,!1,null,"45d38001",null,!1,o.a,void 0);t.default=a.exports},fe57:function(n,t,e){var o=e("41f6");e.n(o).a}}]),(t.webpackJsonp=t.webpackJsonp||[]).push(["components/CdbKingKong/CdbKingKong-create-component",{"components/CdbKingKong/CdbKingKong-create-component":function(n,t,e){e("543d").createComponent(e("c020"))}},[["components/CdbKingKong/CdbKingKong-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/CdbKingKong/CdbKingKong.js'});require("powerbank/components/CdbKingKong/CdbKingKong.js");