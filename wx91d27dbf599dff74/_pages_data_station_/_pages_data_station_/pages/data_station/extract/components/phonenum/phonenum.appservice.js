$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'showList']],[3,'length']],[1,0]],[[7],[3,'showLayer']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./pages/data_station/extract/components/phonenum/phonenum.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/data_station/extract/components/phonenum/phonenum.wxml'] = [$gwx43_XC_2, './pages/data_station/extract/components/phonenum/phonenum.wxml'];else __wxAppCode__['pages/data_station/extract/components/phonenum/phonenum.wxml'] = $gwx43_XC_2( './pages/data_station/extract/components/phonenum/phonenum.wxml' );
	;__wxRoute = "pages/data_station/extract/components/phonenum/phonenum";__wxRouteBegin = true;__wxAppCurrentFile__="pages/data_station/extract/components/phonenum/phonenum.js";define("pages/data_station/extract/components/phonenum/phonenum.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var n={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n.default=t,n}function n(t){if(Array.isArray(t)){for(var n=0,e=Array(t.length);n<t.length;n++)e[n]=t[n];return e}return Array.from(t)}var e=require("../../../../../bases/component"),a=t(require("../../../../../common/modal/modal.js")),r=t(require("../../../../../common/localStorage.js"));new e.JDComponent({properties:{phonenum:{type:String,observer:function(t){console.log("------newVal",t),this.handleLayer()}}},data:{showLayer:!1,historyList:[],showList:[]},attached:function(){var t=this;console.log("-------num",this.data.phonenum);var e={};r.get("data_station_phonenum_list",null).then(function(a){a&&(a=(a=JSON.parse(a)).sort(function(t,n){return n.time-t.time}),e.historyList=[].concat(n(a))),t.setData(e)})},methods:{delNum:function(t){var e=this,a=t.currentTarget.dataset.num,o={},s=e.data.showList.filter(function(t,n){return t.num!=a}),i=e.data.historyList.filter(function(t,n){return t.num!=a});o.showList=[].concat(n(s)),o.historyList=[].concat(n(i)),e.setData(o),r.set("data_station_phonenum_list",JSON.stringify(i),"1000d")},delAllNum:function(t){var n=this;a.show({title:"",content:"确定要清空所有历史记录的手机号码吗？",maxHeight:"360",align:"center",showCancel:!0,cancelText:"取消",cancelColor:"#000",confirmText:"确定",confirmColor:"#e93b3d",success:function(){var t={};t.showList=[],t.historyList=[],n.setData(t),r.set("data_station_phonenum_list",JSON.stringify([]),"1000d")}})},selectNum:function(t){var n={},e=t.currentTarget.dataset.num;n.phonenum=e,n.showLayer=!1,this.setData(n)},handleLayer:function(){var t=this;if(this.data.phonenum&&this.data.historyList.length>0){var n={},e=[];this.data.historyList.forEach(function(n,a){n.num.indexOf(t.data.phonenum.replace(/\s+/g,""))>-1&&e.push(n)}),n.showList=[].concat(e),e.length>0&&this.data.phonenum.replace(/\s+/g,"").length<11?n.showLayer=!0:n.showLayer=!1,console.log("transform--------"),this.setData(n),this.transform()}},hideLayer:function(){this.setData({showLayer:!1}),this.transform()},transform:function(){var t={};t.phonenum=this.data.phonenum.replace(/\s+/g,""),t.showLayer=this.data.showLayer,this.triggerEvent("phonenumevent",t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/data_station/extract/components/phonenum/phonenum.js'});require("pages/data_station/extract/components/phonenum/phonenum.js");