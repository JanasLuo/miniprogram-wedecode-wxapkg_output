$gwx52_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_3 || [];
function gz$gwx52_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter-price'])
Z([3,'onMaxValChange'])
Z([3,'onMinValChange'])
Z([[6],[[7],[3,'rangeTotal']],[1,1]])
Z([[6],[[7],[3,'rangeSelected']],[1,1]])
Z([[6],[[7],[3,'rangeTotal']],[1,0]])
Z([[6],[[7],[3,'rangeSelected']],[1,0]])
Z([[7],[3,'precision']])
Z([[7],[3,'showTips']])
Z([3,'onItemTap'])
Z([[7],[3,'rangeGaps']])
Z([[7],[3,'rangeItemActive']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_3=true;
var x=['./oversea-hotel/components/htc/components/composed/filter-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_3_1()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_mz(z,'ht-range-slider',['bind:MAX_VAL_CHANGED',1,'bind:MIN_VAL_CHANGED',1,'max',2,'maxVal',3,'min',4,'minVal',5,'precision',6,'showTips',7],[],e,s,gg)
_(oV,cW)
var oX=_mz(z,'ht-button-grid',['bind:ITEM_TAP',9,'dataSource',1,'selectedIDXs',2],[],e,s,gg)
_(oV,oX)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/composed/filter-price/index.wxml'] = [$gwx52_XC_3, './oversea-hotel/components/htc/components/composed/filter-price/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/composed/filter-price/index.wxml'] = $gwx52_XC_3( './oversea-hotel/components/htc/components/composed/filter-price/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/composed/filter-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/composed/filter-price/index.js";define("oversea-hotel/components/htc/components/composed/filter-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e}).apply(this,arguments)}var t="RANGE_SELECTED_CHANGE";Component({properties:{precision:{type:Number,value:50},rangeTotal:{type:Array,value:[0,500],observer:function(){this.setData({hint:this._resolveHint()})}},rangeSelected:{type:Array,value:[0,100],observer:function(){this.setData(e({hint:this._resolveHint()},this._resolveQuickFilter()))}},rangeItem:{type:Array,value:[],observer:function(){this.setData(e({hint:this._resolveHint()},this._resolveQuickFilter()))}},sliderContainerStyle:{type:String,value:""},hintType:{type:String,value:"lower"},showTips:{type:Boolean,value:!1},title:{type:String,value:"价格"}},data:{hint:"",rangeItemActive:[],rangeGaps:[]},ready:function(){this.setData(e({hint:this._resolveHint()},this._resolveQuickFilter()))},methods:{onMinValChange:function(e){var i=[e.detail,this.data.rangeSelected[1]];this.triggerEvent(t,i)},onMaxValChange:function(e){var i=e.detail,r=[this.data.rangeSelected[0],i];this.triggerEvent(t,r)},onItemTap:function(e){var i=e.detail.origin,r=this.data,n=r.rangeItemActive,a=r.rangeTotal,o=r.precision,s=n.indexOf(i.id)>-1?[a[0],a[1]+o]:i.id.split("~");this.triggerEvent(t,[Number(s[0]),Number(s[1])])},_resolveHint:function(){var e=this.data,t=e.rangeTotal,i=e.rangeSelected,r=e.hintType;return i[1]<i[0]&&-1!==i.indexOf(void 0)&&-1!==t.indexOf(void 0)||i[0]===t[0]&&i[1]>t[1]?"":"lower"===r&&i[0]===t[0]?"￥"+i[1]+"以下":i[1]>t[1]?"￥"+i[0]+"以上":"￥"+i[0]+"~"+i[1]},_resolveQuickFilter:function(){var e=this.data,t=e.rangeSelected,i=e.rangeItem,r=[],n=[];return i.length&&"number"==typeof i[0]?i.forEach((function(e,t){n.push({label:"￥"+e+(i[t+1]?"~"+i[t+1]:"以上"),id:e+"~"+(i[t+1]||999999)})})):n=[].concat(i),n.forEach((function(e){e.id===t[0]+"~"+t[1]&&(r=[e.id])})),{rangeItemActive:r,rangeGaps:n}}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/composed/filter-price/index.js'});require("oversea-hotel/components/htc/components/composed/filter-price/index.js");