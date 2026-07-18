$gwx56_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_51 || [];
function gz$gwx56_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tagList']])
Z(z[0])
Z([3,'onClickTag'])
Z([3,'tag-item'])
Z([[7],[3,'index']])
Z([a,[3,'background-color: '],[[6],[[7],[3,'item']],[3,'label_background_color']],[3,';']])
Z([[6],[[7],[3,'item']],[3,'recommend_code']])
Z([[6],[[7],[3,'item']],[3,'icon_url']])
Z([3,'tag-icon'])
Z(z[9])
Z([[2,'>'],[[6],[[7],[3,'tagList']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_51=true;
var x=['./shangou/components/poi-recommend-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_51_1()
var oR1=_v()
_(r,oR1)
var xS1=function(fU1,oT1,cV1,gg){
var cY1=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2,'style',3],[],fU1,oT1,gg)
var oZ1=_v()
_(cY1,oZ1)
if(_oz(z,9,fU1,oT1,gg)){oZ1.wxVkey=1
var l11=_mz(z,'image',['class',10,'src',1],[],fU1,oT1,gg)
_(oZ1,l11)
}
oZ1.wxXCkey=1
oZ1.wxXCkey=3
_(cV1,cY1)
var oX1=_v()
_(cV1,oX1)
if(_oz(z,12,fU1,oT1,gg)){oX1.wxVkey=1
}
oX1.wxXCkey=1
return cV1
}
oR1.wxXCkey=4
_2z(z,2,xS1,e,s,gg,oR1,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/poi-recommend-tag/index.wxml'] = [$gwx56_XC_51, './shangou/components/poi-recommend-tag/index.wxml'];else __wxAppCode__['shangou/components/poi-recommend-tag/index.wxml'] = $gwx56_XC_51( './shangou/components/poi-recommend-tag/index.wxml' );
	;__wxRoute = "shangou/components/poi-recommend-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/poi-recommend-tag/index.js";define("shangou/components/poi-recommend-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=(e(require("../../app.js")),e(require("../../utils/sendEventToMach.js")));Component({properties:{recommend_items:{type:Object,value:{},observer:function(e){e&&e.length&&this.getRecommendItems(e)}}},data:{tagList:[]},ready:function(){},methods:{onClickTag:function(e){var t=e.currentTarget.dataset.index;try{var r=this.data.tagList[t].scheme;r&&(0,n.default)("wxappJumpRecommedTag",{scheme:r})}catch(e){}},handleLabs:function(e){var t={};return e&&e.length&&(t.recommend=e.map((function(e){return e.type})).join(",")||"-999",t.rank_label_info=e.map((function(e){return e.recommend_code||"-999"})).join(",")||"-999",t.rank_label_text=e.map((function(e){return e.content})).join(",")||"-999"),t},onShowTag:function(){var e=this;try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeToViewport().observe("#tag-container",(function(){(0,n.default)("wxappExposeItemsAnalyse",e.handleLabs(e.data.tagList||[]))}))}catch(e){console.error("监听模块曝光失败",e)}},addLength:function(e,t){var n=0;return/^[\u4e00-\u9fa5]+$/.test(e)?n+=e.length*(t+2):/^[.]+$/.test(e)?n+=e.length*(t-17):n+=e.length*(t-8.2),n},getTagWidth:function(e){for(var n=0;n<e.length;n++){var r=e[n];try{var a,i=0,o=t(r.content);try{for(o.s();!(a=o.n()).done;){var s=a.value;i+=this.addLength(s,24)}}catch(e){o.e(e)}finally{o.f()}r.tagWidth=19+(r.icon_url?27:0)+i}catch(e){console.error(e),r.tagWidth=0}}return e},getRecommendItems:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=[],r=502;this.getTagWidth(t),t.forEach((function(e){e.tagWidth<=502&&e.tagWidth<=r&&(n.push(e),r=r-e.tagWidth-10)})),this.setData({tagList:n},(function(){setTimeout(e.onShowTag.bind(e))}))}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/poi-recommend-tag/index.js'});require("shangou/components/poi-recommend-tag/index.js");