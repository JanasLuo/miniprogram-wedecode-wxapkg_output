$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]])
Z([3,'onScrollReport'])
Z([3,'art-project-item'])
Z([3,'true'])
Z([3,'idx'])
Z([3,'tourGroupProject'])
Z([[6],[[6],[[7],[3,'item']],[3,'tourInfoVo']],[3,'tourGroupProjectVoList']])
Z([3,'gotoProjectDetail'])
Z([a,[3,'art-project-content scroll-view-stats '],[[2,'?:'],[[6],[[7],[3,'tourGroupProject']],[3,'hasCountDown']],[1,'hasCountDown'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'tourInfoVo']],[3,'tourGroupProjectVoList']],[3,'length']],[1,1]],[1,'width100'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'tourGroupProject']],[3,'styleClass']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'clickLeftOrRight']],[1,'left']],[1,'slide-left'],[1,'']]])
Z([[6],[[7],[3,'tourGroupProject']],[3,'jumpDetailUrl']])
Z([[6],[[7],[3,'tourGroupProject']],[3,'performanceId']])
Z([[6],[[6],[[7],[3,'tourGroupProject']],[3,'dataSeed']],[3,'viewBid']])
Z([[6],[[6],[[7],[3,'tourGroupProject']],[3,'dataSeed']],[3,'val_lab']])
Z([3,'art-info'])
Z([[6],[[7],[3,'tourGroupProject']],[3,'hasCountDown']])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[7],[3,'idx']]])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'tourGroupProject']],[3,'onSaleTime']])
Z([[6],[[7],[3,'tourGroupProject']],[3,'saleText']])
Z([[2,'==='],[[6],[[7],[3,'tourGroupProject']],[3,'btnText']],[1,'去抢票']])
Z([[2,'!'],[[6],[[7],[3,'tourGroupProject']],[3,'styleClass']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./pages/show/list/component/artistList-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var fE=_v()
_(r,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,1,oH,hG,gg)){lK.wxVkey=1
var aL=_mz(z,'scroll-view',['enableFlex',-1,'scrollX',-1,'bindscroll',2,'class',1,'scrollWithAnimation',2],[],oH,hG,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'view',['bind:tap',8,'class',1,'data-jumpdetailurl',2,'data-performanceId',3,'data-view_bid',4,'data-view_lab',5],[],oP,bO,gg)
var hU=_n('view')
_rz(z,hU,'class',14,oP,bO,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,15,oP,bO,gg)){oV.wxVkey=1
var lY=_mz(z,'art-count-down',['artProjectIndex',16,'bind:onCountDownFinish',1,'endTime',2],[],oP,bO,gg)
_(oV,lY)
}
var cW=_v()
_(hU,cW)
if(_oz(z,19,oP,bO,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,20,oP,bO,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
oX.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,21,oP,bO,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(xQ,fS)
return xQ
}
tM.wxXCkey=4
_2z(z,7,eN,oH,hG,gg,tM,'tourGroupProject','idx','')
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,0,cF,e,s,gg,fE,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/artistList-v2/index.wxml'] = [$gwx15_XC_1, './pages/show/list/component/artistList-v2/index.wxml'];else __wxAppCode__['pages/show/list/component/artistList-v2/index.wxml'] = $gwx15_XC_1( './pages/show/list/component/artistList-v2/index.wxml' );
	;__wxRoute = "pages/show/list/component/artistList-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/artistList-v2/index.js";define("pages/show/list/component/artistList-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../scripts/show/activity"),r=(e=t)&&e.__esModule?e:{default:e},i=require("../../../../../scripts/show/utils"),o=getApp();o.MovieComponent({options:{multipleSlots:!0},properties:{list:{type:Array,default:[]},categoryId:{type:String,default:""},categoryName:{type:String,default:""}},observers:{},data:{activeIndex:0,clickLeftOrRight:"right",artList:[]},attached:function(){var e=this;setTimeout((function(){e.onScrollReport()}),0)},methods:{handleChooseArt:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(o,a){try{var c=t[o](a),n=c.value}catch(e){return void r(e)}if(!c.done)return Promise.resolve(n).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(n)}("next")}))}}(regeneratorRuntime.mark((function r(){var i,o,a,c,n;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=e.currentTarget.dataset.index,o=t.data,a=o.categoryName,c=o.categoryId,n=o.list,i!==t.data.activeIndex){r.next=7;break}return t.setTag("movie",{c_6yPP8:{bid:"b_movie_eundh7k9_mc",category:a,category_id:c,celebrity_id:n[i].celebrityId,index:i}}),t.stats("b_movie_eundh7k9_mc",{category_id:c,index:i,celebrity_id:n[i].celebrityId}),t.gotoArtDetail(),r.abrupt("return");case 7:t.setData({activeIndex:i,clickLeftOrRight:i>=t.data.activeIndex?"right":"left"},(function(){t.scrollIntoView()})),t.setTag("movie",{c_6yPP8:{bid:"b_movie_eundh7k9_mc",category:a,category_id:c,celebrity_id:n[i].celebrityId,index:i}}),t.stats("b_movie_eundh7k9_mc",{category_id:c,index:i,celebrity_id:n[i].celebrityId}),t.reportProjectMv(i);case 11:case"end":return r.stop()}}),r,t)})))()},reportProjectMv:function(e){for(var t=this.data,r=t.categoryName,i=t.categoryId,o=t.list[e].tourInfoVo.tourGroupProjectVoList,a=0;a<2;a++)o[a]&&this.stats("view","b_movie_34r244u4_mv",{performance_id:o[a].performanceId,category_id:i,category:r})},gotoProjectDetail:function(e){var t=e.currentTarget.dataset,r=t.performanceid,a=t.jumpdetailurl,c=this.data,n=c.categoryName,d=c.categoryId;r&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_34r244u4_mc",category:n,category_id:d,performance_id:r}}),this.stats("b_movie_34r244u4_mc",{category_id:d,performance_id:r}),o.goto(a?(0,i.transformShowDetailUrl)(a):"/pages/show/detail/index?id="+r))},gotoArtDetail:function(){var e=this.data.list[this.data.activeIndex]||{},t=e.jumpUrl,i=e.celebrityId,o=this.data,a=o.categoryName,c=o.categoryId,n=o.activeIndex;t&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_mpfq12r1_mc",category:a,category_id:c,celebrity_id:i,index:n}}),this.stats("b_movie_mpfq12r1_mc",{category_id:c,celebrity_id:i,index:n}),r.default.jumpPageOrWeb(t))},onCountDownFinish:function(e){this.triggerEvent("onCountDownFinish",e.detail)},scrollIntoView:function(){var e=this;setTimeout((function(){e.artScroller?e.artScroller.scrollIntoView("#artScrollEl-"+e.data.activeIndex):wx.createSelectorQuery().in(e).select("#artScrollview").node().exec((function(t){t&&t.length&&t[0]&&(e.artScroller=t[0].node,e.artScroller.scrollIntoView("#artScrollEl-"+e.data.activeIndex))}))}),220)},onScrollReport:function(){o.page().onScrollView()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/artistList-v2/index.js'});require("pages/show/list/component/artistList-v2/index.js");