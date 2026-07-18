$gwx83_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_29 || [];
function gz$gwx83_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'!'],[[7],[3,'isDone']]])
Z([3,'select-tabs'])
Z([[7],[3,'hasExclusivePrice']])
Z([3,'onSelect'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[1,0]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_PromoTab'])
Z([1,0])
Z([3,'直播专享价'])
Z(z[4])
Z([a,z[5][1],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[[7],[3,'previewIndex']]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_SkuTab'])
Z([[7],[3,'previewIndex']])
Z([3,'商品列表'])
Z(z[4])
Z([a,z[5][1],[[2,'?:'],[[2,'==='],[[7],[3,'selectIndex']],[[7],[3,'replayIndex']]],[1,'selected-tab'],[1,'']]])
Z([3,'WJDLive_Live_Notice_PlaybackTab'])
Z([[7],[3,'replayIndex']])
Z([3,'精彩回放'])
Z([3,'selected-icon'])
Z([a,[3,'left:'],[[7],[3,'pointLeft']],[3,'px']])
Z([3,'swiperChange'])
Z([3,'swiperTransition'])
Z([3,'swiper'])
Z([[7],[3,'selectIndex']])
Z([3,'300'])
Z([a,[3,'height:'],[[2,'||'],[[7],[3,'swiperHeight']],[1,100]],z[20][3]])
Z(z[3])
Z([3,'goProductDetail'])
Z([3,'goTrade'])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'liveId']])
Z([[7],[3,'skuList']])
Z(z[30])
Z([[7],[3,'live']])
Z(z[31])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'sku']])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_29=true;
var x=['./pages/jd_live/components/liveRoom/notice/content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_29_1()
var x3Q=_mz(z,'view',['catchtouchmove',-1,'class',0,'hidden',1],[],e,s,gg)
var o4Q=_n('view')
_rz(z,o4Q,'class',2,e,s,gg)
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,3,e,s,gg)){f5Q.wxVkey=1
var c6Q=_mz(z,'view',['bindtap',4,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var h7Q=_n('text')
var o8Q=_oz(z,8,e,s,gg)
_(h7Q,o8Q)
_(c6Q,h7Q)
_(f5Q,c6Q)
}
var c9Q=_mz(z,'view',['bindtap',9,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var o0Q=_n('text')
var lAR=_oz(z,13,e,s,gg)
_(o0Q,lAR)
_(c9Q,o0Q)
_(o4Q,c9Q)
var aBR=_mz(z,'view',['bindtap',14,'class',1,'data-event-id',2,'data-index',3],[],e,s,gg)
var tCR=_n('text')
var eDR=_oz(z,18,e,s,gg)
_(tCR,eDR)
_(aBR,tCR)
_(o4Q,aBR)
var bER=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
_(o4Q,bER)
f5Q.wxXCkey=1
_(x3Q,o4Q)
var oFR=_mz(z,'swiper',['bindchange',21,'bindtransition',1,'class',2,'current',3,'duration',4,'style',5],[],e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,27,e,s,gg)){xGR.wxVkey=1
var oHR=_n('swiper-item')
var fIR=_mz(z,'exclusive-price-panel',['fixedNotice',-1,'whiteBg',-1,'bind:godetail',28,'bind:gotrade',1,'height',2,'liveId',3,'skuList',4],[],e,s,gg)
_(oHR,fIR)
_(xGR,oHR)
}
var cJR=_n('swiper-item')
var hKR=_mz(z,'preview',['height',33,'live',1,'liveId',2,'pullFlow',3,'sku',4],[],e,s,gg)
_(cJR,hKR)
_(oFR,cJR)
var oLR=_n('swiper-item')
var cMR=_n('highlight-list')
_rz(z,cMR,'live',38,e,s,gg)
_(oLR,cMR)
_(oFR,oLR)
xGR.wxXCkey=1
xGR.wxXCkey=3
_(x3Q,oFR)
_(r,x3Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_29";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = [$gwx83_XC_29, './pages/jd_live/components/liveRoom/notice/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = $gwx83_XC_29( './pages/jd_live/components/liveRoom/notice/content/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxss'] = setCssToHead([".",[1],"content{background-color:#f6f6f6;height:100%;margin-bottom:env(safe-area-inset-bottom)}\n.",[1],"select-tabs{display:-webkit-flex;display:flex;width:100%;height:46px;margin:0 auto;position:relative;background-color:#fff}\n.",[1],"select-tabs .",[1],"tab{-webkit-flex:1;flex:1;height:100%;line-height:46px;text-align:center;font-size:14px;color:#8c8c8c;transition:font-size .3s ease}\n.",[1],"selected-tab{font-size:16px!important;color:#262626!important}\n.",[1],"selected-icon{position:absolute;bottom:6px;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:50px;height:3px;background:#f2270c}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/notice/content/index.wxss"});
}