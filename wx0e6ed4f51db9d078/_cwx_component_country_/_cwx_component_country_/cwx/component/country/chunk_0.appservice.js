$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'currentLetter']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./cwx/component/country/country.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var xC=_n('perinfo-protect-float')
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cwx/component/country/country.wxml'] = [$gwx7_XC_0, './cwx/component/country/country.wxml'];else __wxAppCode__['cwx/component/country/country.wxml'] = $gwx7_XC_0( './cwx/component/country/country.wxml' );
	;__wxRoute = "cwx/component/country/country";__wxRouteBegin = true;__wxAppCurrentFile__="cwx/component/country/country.js";define("cwx/component/country/country.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../cwx.js"),e=[],a="A",o=0;do{if(e.push(a),"Z"==a)break;o++}while((a=String.fromCharCode(a.charCodeAt(0)+1))&&o<30);var n={};e.forEach((function(t){n[t]=[]}));var r=null,s=null,c=!1;(0,t.CPage)({pageId:"",data:{title:"选择国家或者地区",toHash:"",hotAreas:[{cn:"中国大陆",code:"86"},{cn:"中国香港",code:"852"},{cn:"中国澳门",code:"853"},{cn:"中国台湾",code:"886"}]},_sortData:function(a){a&&a.forEach(function(t){n[t.py.charAt(0).toUpperCase()].push(t)}.bind(this)),r={letterArray:e,letterDict:n,codesArray:a},this.setData(r),t.cwx.setStorageSync("cwx_country_codes",JSON.stringify(r))},onLoad:function(a){this.setData(Object.assign({},this.data,a.data)),t.cwx.showToast({title:"加载中..",icon:"loading",duration:1e4,complete:function(){}}),null==(r=t.cwx.getStorageSync("cwx_country_codes"))||""==r?t.cwx.request({url:"/restapi/soa2/12687/GetCountryCode",success:function(e){this._sortData(e.data.countryInfoList),setTimeout((function(){t.cwx.hideToast()}),1e3)}.bind(this),fail:function(a){t.cwx.showToast({title:"接口请求失败..",icon:"loading",duration:300,complete:function(){t.cwx.hideToast()}}),r={letterArray:e,letterDict:n,codesArray:[]},this.setData(r)}.bind(this)}):(r=JSON.parse(r),this.setData(r),setTimeout((function(){t.cwx.hideToast()}),1e3))},onReady:function(){t.cwx.setNavigationBarTitle({title:this.data.title})},onHashChange:function(t){this.setData({currentLetterTop:t.currentTarget.offsetTop-12,currentLetter:t.currentTarget.dataset.letter,toHash:"hash_"+t.currentTarget.dataset.letter.toUpperCase()}),c=!0,clearTimeout(s);var e=this;s=setTimeout((function(){c=!1,e.setData({currentLetter:""})}),600)},onHashChangeToHot:function(){this.setData({toHash:"hash_hot",currentLetter:""}),c=!0,clearTimeout(s),s=setTimeout((function(){c=!1}),600)},onHashChangeToBottom:function(){this.setData({toHash:"hash_end",currentLetter:""}),c=!0,clearTimeout(s),s=setTimeout((function(){c=!1}),600)},bindScroll:function(){c||this.setData({toHash:"",currentLetter:""})},chooseArea:function(t){this.setData({selectedCode:t.currentTarget.dataset.area});var e=this,a=r.codesArray.find((function(t){return t.code==e.data.selectedCode}));this.invokeCallback(a),this.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'cwx/component/country/country.js'});require("cwx/component/country/country.js");