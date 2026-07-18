$gwx16_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_49 || [];
function gz$gwx16_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasMask']])
Z([3,'onCloseTap'])
Z([3,'noop'])
Z([a,[3,'popup '],[[2,'?:'],[[6],[[7],[3,'info']],[3,'class']],[[6],[[7],[3,'info']],[3,'class']],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_49=true;
var x=['./pages/show/detail/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_49_1()
var fOL=_v()
_(r,fOL)
if(_oz(z,0,e,s,gg)){fOL.wxVkey=1
var cPL=_n('v-mask')
_rz(z,cPL,'bind:click',1,e,s,gg)
_(fOL,cPL)
}
var hQL=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oRL=_v()
_(hQL,oRL)
if(_oz(z,4,e,s,gg)){oRL.wxVkey=1
}
var cSL=_n('slot')
_(hQL,cSL)
oRL.wxXCkey=1
_(r,hQL)
fOL.wxXCkey=1
fOL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = [$gwx16_XC_49, './pages/show/detail/components/popup/index.wxml'];else __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = $gwx16_XC_49( './pages/show/detail/components/popup/index.wxml' );
	;__wxRoute = "pages/show/detail/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/popup/index.js";define("pages/show/detail/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({options:{multipleSlots:!0},properties:{info:{type:Object,value:null,observer:function(t){var i=this.data.history,s=i[i.length-1];(s&&s.type)!==t.type&&(i.push(t),this.setData({history:i}))}}},data:{hasMask:!0,history:[]},methods:{onBackTap:function(){var t=this.data.history;t.pop(),this.setData({history:t}),this.triggerEvent("flip",this._getTopOfHistory())},onCloseTap:function(){this.triggerEvent("tapclose"),this._clearHistory()},_clearHistory:function(){this.setData({history:[]})},_getTopOfHistory:function(){return this.data.history[this.data.history.length-1]},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/popup/index.js'});require("pages/show/detail/components/popup/index.js");