$gwx_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_99 || [];
function gz$gwx_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'sku-container'])
Z([3,'min-height: 50%;max-height: 80%;border-radius: 32rpx 32rpx 0 0;'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([[7],[3,'safeguard']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'aspectFill'])
Z([[7],[3,'productImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_99=true;
var x=['./pages/activity/groupPurchasing/coach/components/Sku/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_99_1()
var hI1=_mz(z,'van-popup',['closeable',-1,'bind:close',0,'class',1,'customStyle',1,'position',2,'show',3],[],e,s,gg)
var oJ1=_v()
_(hI1,oJ1)
var cK1=function(lM1,oL1,aN1,gg){
var eP1=_n('oss-image')
_rz(z,eP1,'url',7,lM1,oL1,gg)
_(aN1,eP1)
return aN1
}
oJ1.wxXCkey=4
_2z(z,5,cK1,e,s,gg,oJ1,'item','index','index')
var bQ1=_mz(z,'oss-image',['mode',8,'url',1],[],e,s,gg)
_(hI1,bQ1)
_(r,hI1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_99";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/groupPurchasing/coach/components/Sku/index.wxml'] = [$gwx_XC_99, './pages/activity/groupPurchasing/coach/components/Sku/index.wxml'];else __wxAppCode__['pages/activity/groupPurchasing/coach/components/Sku/index.wxml'] = $gwx_XC_99( './pages/activity/groupPurchasing/coach/components/Sku/index.wxml' );
	;__wxRoute = "pages/activity/groupPurchasing/coach/components/Sku/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/groupPurchasing/coach/components/Sku/index.js";define("pages/activity/groupPurchasing/coach/components/Sku/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("miniprogram-computed").behavior;Component({behaviors:[e],properties:{show:Boolean,sku:{type:Object,value:null,observer:function(){this.initSKU()}},productImage:String},data:{virtualPrice:0,selected:[],safeguard:[{title:"平台十年经营保障",icon:"/miniprogram/safeguard-1.png"},{title:"24小时服务",icon:"/miniprogram/safeguard-2.png"},{title:"购课退款无忧",icon:"/miniprogram/safeguard-2.png"}]},computed:{selectedSku:function(e){if(!e.sku)return 0;var t=e.sku.list,i=null;if(e.selected.every((function(e){return""!==e})))for(var s=e.selected.join("-"),r=0;r<t.length;r++){var a=t[r];if(a.key===s){i=a;break}}return i},skuTitle:function(e){var t="请选择套餐属性";if(e.sku){var i=e.sku.list;if(e.selected.every((function(e){return""!==e})))for(var s=e.selected.join("-"),r=0;r<i.length;r++){var a=i[r];if(a.key===s){t="已选："+a.labelNames.join("，");break}}else if(e.selected[0])for(var n=0;n<i.length;n++){var l=i[n];if(l.keys[0]===e.selected[0]){t="已选："+l.labelNames[0];break}}else if(e.selected[1])for(var c=0;c<i.length;c++){var o=i[c];if(o.keys[1]===e.selected[1]){t="已选："+o.labelNames[1];break}}else t="请选择套餐属性"}return t},price:function(e){if(!e.sku)return 0;var t=e.sku.list,i=0;if(e.selected.every((function(e){return""!==e})))for(var s=e.selected.join("-"),r=0;r<t.length;r++){var a=t[r];if(a.key===s){i=a.totalAmount;break}}else if(e.selected[0])for(var n=0;n<t.length;n++){var l=t[n];if(l.keys[0]===e.selected[0]){i=l.price;break}}return i}},methods:{initSKU:function(){this.resetSelected(),this.initAllSpecDisabled()},resetSelected:function(){var e=this.data.sku.selectedKey.split("-")||[],t=new Array(this.data.sku.specs.length).fill("");e.forEach((function(e,i){e&&(t[i]=e)})),this.setData({selected:t})},initAllSpecDisabled:function(){var e=this,t=this.data.sku;t.specs.forEach((function(t,i){t.list.forEach((function(t){t.disabled=e.checkOptional(t,i)}))})),this.setData({sku:t})},checkOptional:function(e,t){var i=this,s=JSON.parse(JSON.stringify(this.data.selected));return s[t]=e.value,!this.data.sku.list.some((function(e){for(var t=0,r=0;r<s.length;r++)(s[r]===e.keys[r]||""===s[r])&&t++;return t===i.data.sku.specs.length}))},onChangeSpec:function(e){var t=e.currentTarget.dataset,i=t.value,s=t.disabled,r=t.specIndex;if(!s){var a=this.data.selected;a[r]===i?a[r]="":a[r]=i,this.setData({selected:a}),console.log(a,"selected"),this.initAllSpecDisabled(),this.triggerEvent("change",{selected:a})}},onSubmit:function(){this.triggerEvent("submit",{selected:this.data.selected,selectedSku:this.data.selectedSku})},onClose:function(){this.setData({show:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/groupPurchasing/coach/components/Sku/index.js'});require("pages/activity/groupPurchasing/coach/components/Sku/index.js");