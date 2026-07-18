$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position:relative'])
Z([[7],[3,'showTitle']])
Z([[7],[3,'inputValue']])
Z([[7],[3,'isSearched']])
Z([[2,'&&'],[[7],[3,'searchResult']],[[2,'>'],[[6],[[7],[3,'searchResult']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./components/search/inputbox/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var eTB=_n('view')
_rz(z,eTB,'style',0,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,1,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,2,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,3,e,s,gg)){xWB.wxVkey=1
var oXB=_v()
_(xWB,oXB)
if(_oz(z,4,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/search/inputbox/index.wxml'] = [$gwx_XC_7, './components/search/inputbox/index.wxml'];else __wxAppCode__['components/search/inputbox/index.wxml'] = $gwx_XC_7( './components/search/inputbox/index.wxml' );
	;__wxRoute = "components/search/inputbox/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/search/inputbox/index.js";define("components/search/inputbox/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/http"),e=require("../common");Component({properties:{wordKey:{type:String,value:"",observer:function(t,e){t?this.setData({inputValue:t,btnSearchTxt:"取消"}):this.setData({inputValue:t,btnSearchTxt:"搜索"})}},showTitle:{type:Boolean,value:!0}},data:{focus:!1,btnSearchTxt:"搜索",searchResult:[],isSearched:!1,searchedKeySuggestion:"",inputValue:"",lockRequestSearchSuggestion:!1},methods:{requestSearch:function(){var a=this;if(!this.data.lockRequestSearchSuggestion&&this.data.inputValue&&this.data.searchedKeySuggestion!==this.data.inputValue)try{this.setData({lockRequestSearchSuggestion:!0}),(0,t.requestFromMS)("/gw/generic/base/h5/m/realTimeSearch",{inputValue:this.data.inputValue,type:"MALL"}).then((function(t){var i=t||{},s=(i.resultCode,i.resultData||{}),n=s.success,r=s.value;if(n&&(a.setData({lockRequestSearchSuggestion:!1,searchedKeySuggestion:a.data.inputValue}),r.length)){var u=r||[];u=u.map((function(t){return t.title&&a.data.inputValue&&(t.nameHtml=(0,e.filterItem)(t.title,a.data.inputValue)),t})),a.setData({searchResult:u})}}))}catch(t){this.lockRequestSearchSuggestion=!1}},delInput:function(t){"取消"==this.data.btnSearchTxt&&this.setData({btnSearchTxt:"搜索"}),this.setData({isSearched:!1,inputValue:"",searchResult:[],searchedKeySuggestion:""}),this.triggerEvent("delWord")},onInputSearchInput:function(t){var e=this,a=t.detail.value;a?(this.setData({btnSearchTxt:"搜索",isSearched:!0,inputValue:a}),this.triggerEvent("showSearchList",!0),setTimeout((function(){e.requestSearch()}),150)):(this.triggerEvent("showSearchList",!1),this.setData({searchedKeySuggestion:"",btnSearchTxt:"搜索",isSearched:!1,inputValue:"",searchResult:[]}))},onFocusInput:function(t){this.setData({focus:!0})},onInputBlur:function(t){this.setData({focus:!1})},onConfirm:function(){this.onSearch("confirm")},onSearch:function(t){"搜索"==this.data.btnSearchTxt||"confirm"==t?this.data.inputValue.trim()?(this.setData({btnSearchTxt:"取消",isSearched:!1}),this.triggerEvent("search",this.data.inputValue.trim())):this.setData({focus:!0}):(this.setData({inputValue:"",btnSearchTxt:"搜索",isSearched:!1}),this.triggerEvent("cancel"))},onSearchByItem:function(t){var e=t.currentTarget.dataset,a=(e.index,e.item);if(a.title){var i=a.title.replace(/<\/?.+?>/g,"").replace(/ /g,"");this.setData({btnSearchTxt:"取消",isSearched:!1,inputValue:i}),this.triggerEvent("search",i)}}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'components/search/inputbox/index.js'});require("components/search/inputbox/index.js");