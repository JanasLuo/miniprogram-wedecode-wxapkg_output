$gwx56_XC_193=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_193 || [];
function gz$gwx56_XC_193_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_193_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_193_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_193_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'nearPoiModalShown']],[[7],[3,'isFirstLoading']]])
Z([1,true])
Z([3,'notice-wrapper'])
Z([3,'modalClose'])
Z([a,[3,'notice-backdrop  '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[1,''],[1,'flex-backdrop']],[3,' ']])
Z([a,[3,'poi-content-layer '],[[7],[3,'nearByAnimation']]])
Z([a,z[4][3],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[1,'flex:1'],[1,'']]])
Z([3,'poi-near-wraper-title'])
Z([a,[[7],[3,'title']]])
Z(z[3])
Z([3,'near-by-shop-close'])
Z([3,'https://p0.meituan.net/waimaiwxapp/f5066f4cbc6402a1f2028601bb67de8c669.png'])
Z([3,'address'])
Z([3,'当前位置可配送商家'])
Z([3,'address-name'])
Z([a,[3,'('],[[7],[3,'addressName']],[3,')']])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'getNearPoi'])
Z([3,'poi-content'])
Z([3,'friendNearPoi'])
Z([[7],[3,'addressName']])
Z(z[3])
Z([3,'triggerEventLx'])
Z([3,'loc'])
Z([[7],[3,'list']])
Z([[7],[3,'title']])
Z([[7],[3,'loading']])
Z([3,'load-more'])
Z([3,'ui-loader ui-circle'])
Z([3,'努力加载中...'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'list']],[3,'length']],[[2,'!'],[[7],[3,'loading']]]],[[2,'!'],[[6],[[7],[3,'page']],[3,'nextPage']]]])
Z([3,'no-more'])
Z([3,'没有更多了'])
Z([3,'no-poi-wrap'])
Z([3,'tileActivityContainerOnMessage'])
Z([3,'long'])
Z([3,'查看更多活动'])
Z([3,'list'])
Z([3,'center'])
Z([[4],[[5],[1,'抱歉，附近可用商品被抢光了']]])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_193_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_193_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_193=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_193=true;
var x=['./shangou/sub-tile/common/components/near-poi-list-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_193_1()
var oLWD=_v()
_(r,oLWD)
if(_oz(z,0,e,s,gg)){oLWD.wxVkey=1
var xMWD=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oNWD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
_(xMWD,oNWD)
var fOWD=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var hQWD=_n('view')
_rz(z,hQWD,'class',7,e,s,gg)
var oRWD=_oz(z,8,e,s,gg)
_(hQWD,oRWD)
var cSWD=_mz(z,'image',['bindtap',9,'class',1,'src',2],[],e,s,gg)
_(hQWD,cSWD)
_(fOWD,hQWD)
var oTWD=_n('view')
_rz(z,oTWD,'class',12,e,s,gg)
var lUWD=_oz(z,13,e,s,gg)
_(oTWD,lUWD)
var aVWD=_n('view')
_rz(z,aVWD,'class',14,e,s,gg)
var tWWD=_oz(z,15,e,s,gg)
_(aVWD,tWWD)
_(oTWD,aVWD)
_(fOWD,oTWD)
var cPWD=_v()
_(fOWD,cPWD)
if(_oz(z,16,e,s,gg)){cPWD.wxVkey=1
var eXWD=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',17,'class',1],[],e,s,gg)
var oZWD=_mz(z,'recomend-product',['activityType',19,'addressName',1,'bind:closePoi',2,'bind:lx',3,'headerStyle',4,'recomendProducts',5,'title',6],[],e,s,gg)
_(eXWD,oZWD)
var bYWD=_v()
_(eXWD,bYWD)
if(_oz(z,26,e,s,gg)){bYWD.wxVkey=1
var x1WD=_n('view')
_rz(z,x1WD,'class',27,e,s,gg)
var o2WD=_n('view')
_rz(z,o2WD,'class',28,e,s,gg)
_(x1WD,o2WD)
var f3WD=_n('view')
var c4WD=_oz(z,29,e,s,gg)
_(f3WD,c4WD)
_(x1WD,f3WD)
_(bYWD,x1WD)
}
else if(_oz(z,30,e,s,gg)){bYWD.wxVkey=2
var h5WD=_n('view')
var o6WD=_n('view')
_rz(z,o6WD,'class',31,e,s,gg)
var c7WD=_oz(z,32,e,s,gg)
_(o6WD,c7WD)
_(h5WD,o6WD)
_(bYWD,h5WD)
}
bYWD.wxXCkey=1
_(cPWD,eXWD)
}
else{cPWD.wxVkey=2
var o8WD=_n('view')
_rz(z,o8WD,'class',33,e,s,gg)
var l9WD=_mz(z,'default-card',['bind:message',34,'btnMode',1,'btnText',2,'clickMode',3,'picMode',4,'texts',5],[],e,s,gg)
_(o8WD,l9WD)
_(cPWD,o8WD)
}
cPWD.wxXCkey=1
cPWD.wxXCkey=3
cPWD.wxXCkey=3
_(xMWD,fOWD)
_(oLWD,xMWD)
}
oLWD.wxXCkey=1
oLWD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_193";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_193();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-tile/common/components/near-poi-list-modal/index.wxml'] = [$gwx56_XC_193, './shangou/sub-tile/common/components/near-poi-list-modal/index.wxml'];else __wxAppCode__['shangou/sub-tile/common/components/near-poi-list-modal/index.wxml'] = $gwx56_XC_193( './shangou/sub-tile/common/components/near-poi-list-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/sub-tile/common/components/near-poi-list-modal/index.wxss'] = setCssToHead(["@keyframes closeCouponAnimation{from{bottom:-100%}\nto{bottom:0}\n}@keyframes openCouponAnimation{from{bottom:0}\nto{bottom:-100%}\n}.",[1],"notice-wrapper{background-color:rgba(0,0,0,.8);bottom:0;display:flex;flex-direction:column;height:100vh;left:0;position:fixed;right:0;top:0;width:100%;z-index:10000000}\n.",[1],"notice-backdrop{flex-shrink:1;min-height:20vh}\n.",[1],"flex-backdrop{flex:1}\n.",[1],"poi-content-layer{background:#f5f5f6;border-radius:",[0,20]," ",[0,20]," 0 0;display:flex;flex-direction:column;flex-shrink:0;overflow-y:scroll}\n.",[1],"flex-poi-content{flex:1}\n.",[1],"poi-content{flex:1;flex-shrink:1;height:",[0,600],";overflow-y:scroll;width:100%}\n.",[1],"closeCouponAnimationClass{animation:closeCouponAnimation .2s linear;animation-fill-mode:forwards}\n.",[1],"openCouponAnimationClass{animation:openCouponAnimation .2s linear;animation-fill-mode:forwards}\n.",[1],"poi-near-wraper-title{background:#fff;color:#222426;font-size:",[0,32],";font-weight:500;height:",[0,100],";line-height:",[0,100],";position:relative;text-align:center}\n.",[1],"near-by-shop-close{height:",[0,32],";position:absolute;right:",[0,32],";top:",[0,32],";width:",[0,32],"}\n.",[1],"address{color:#222426;display:flex;flex-shrink:0;font-weight:500;padding:",[0,24]," ",[0,24]," ",[0,24]," ",[0,30],";text-align:right;text-align:left}\n.",[1],"address,.",[1],"address-name{font-size:",[0,28],";line-height:",[0,32],"}\n.",[1],"address-name{color:#858687;font-weight:400;margin-left:",[0,5],";text-align:right}\n.",[1],"no-more{padding:",[0,20]," ",[0,20]," ",[0,50],"}\n.",[1],"load-more,.",[1],"no-more{align-items:center;color:#999;display:flex;font-size:",[0,24],";justify-content:center}\n.",[1],"load-more{height:",[0,120],";width:100%}\n.",[1],"load-more .",[1],"ui-loader:before{background:#fff}\n.",[1],"no-poi-wrap{padding-bottom:",[0,85],"}\n",],undefined,{path:"./shangou/sub-tile/common/components/near-poi-list-modal/index.wxss"});
}