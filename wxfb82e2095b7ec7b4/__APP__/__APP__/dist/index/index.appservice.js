$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handlerScroll'])
Z([[7],[3,'scrollTop']])
Z([[12],[[6],[[7],[3,'parse']],[3,'setScrollStyle']],[[5],[[7],[3,'height']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./dist/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var o2C=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',0,'scrollTop',1,'style',1],[],e,s,gg)
var x3C=_n('slot')
_(o2C,x3C)
_(r,o2C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/index/index.wxml'] = [$gwx_XC_16, './dist/index/index.wxml'];else __wxAppCode__['dist/index/index.wxml'] = $gwx_XC_16( './dist/index/index.wxml' );
	;__wxRoute = "dist/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="dist/index/index.js";define("dist/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["i-class"],properties:{height:{type:String,value:"300"},itemHeight:{type:Number,value:18}},relations:{"../index-item/index":{type:"child",linked:function(){this._updateDataChange()},linkChanged:function(){this._updateDataChange()},unlinked:function(){this._updateDataChange()}}},data:{scrollTop:0,fixedData:[],current:0,timer:null,startTop:0,itemLength:0,currentName:"",isTouches:!1},methods:{loop:function(){},_updateDataChange:function(){var t=this,e=this.getRelationNodes("../index-item/index"),a=e.length,i=this.data.fixedData;a>0&&(this.data.timer&&(clearTimeout(this.data.timer),this.setData({timer:null})),this.data.timer=setTimeout((function(){var a=[];e.forEach((function(t){t.data.name&&-1===i.indexOf(t.data.name)&&(a.push(t.data.name),t.updateDataChange())})),t.setData({fixedData:a,itemLength:e.length}),t.setTouchStartVal()}),0),this.setData({timer:this.data.timer}))},handlerScroll:function(t){var e=this,a=t.detail.scrollTop;this.getRelationNodes("../index-item/index").forEach((function(t,i){var n=t.data,r=n.top+n.height;a<r&&a>=n.top&&e.setData({current:i,currentName:n.currentName})}))},getCurrentItem:function(t){var e=this.getRelationNodes("../index-item/index"),a={};return(a=e[t].data).total=e.length,a},triggerCallback:function(t){this.triggerEvent("change",t)},handlerFixedTap:function(t){var e=t.currentTarget.dataset.index,a=this.getCurrentItem(e);this.setData({scrollTop:a.top,currentName:a.currentName,isTouches:!0}),this.triggerCallback({index:e,current:a.currentName})},handlerTouchMove:function(t){var e=this.data,a=(t.touches[0]||{}).pageY-e.startTop,i=Math.ceil(a/e.itemHeight);i=i>=e.itemLength?e.itemLength-1:i;var n=this.getCurrentItem(i);n.name!==this.data.currentName&&wx.vibrateShort(),this.setData({scrollTop:n.top,currentName:n.name,isTouches:!0}),this.triggerCallback({index:i,current:n.name})},handlerTouchEnd:function(){this.setData({isTouches:!1})},setTouchStartVal:function(){var t=this;wx.createSelectorQuery().in(this).select(".i-index-fixed").boundingClientRect((function(e){t.setData({startTop:e.top})})).exec()}}});
},{isPage:false,isComponent:true,currentFile:'dist/index/index.js'});require("dist/index/index.js");