$gwx14_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_24 || [];
function gz$gwx14_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShow'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'collect'])
Z([[2,'!'],[[7],[3,'title']]])
Z([3,'3'])
Z([3,'selectTabEvent'])
Z([[7],[3,'tabs']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'performances']],[3,'length']]]])
Z([3,'collect-list'])
Z([3,'collect-list-title'])
Z([a,[3,'想看'],[[7],[3,'total']],[3,'场演出']])
Z([3,'performance'])
Z([[7],[3,'performances']])
Z([[6],[[7],[3,'performance']],[3,'performanceId']])
Z([a,[3,'collect-list-item '],[[2,'?:'],[[2,'==='],[[7],[3,'isTouchMove']],[[7],[3,'index']]],[1,'touch-move-active'],[1,'']]])
Z([3,'touchM'])
Z([3,'touchS'])
Z([3,'collect-list-item-content'])
Z([[7],[3,'index']])
Z([3,'showItemClickStats'])
Z(z[20])
Z([[7],[3,'performance']])
Z([3,'delCollect'])
Z([3,'del'])
Z(z[20])
Z(z[15])
Z([3,'del-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/delete-white.png'])
Z([3,'删除'])
Z([3,'loading-text'])
Z([a,[[2,'?:'],[[6],[[7],[3,'paging']],[3,'hasMore']],[1,'正在加载中...'],[1,'']]])
Z([[7],[3,'emptyShow']])
Z([3,'empty'])
Z([3,'empty-content'])
Z([3,'empty-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/profile-empty.png'])
Z([3,'empty-text'])
Z([3,'您还没有标记想看的演出哦~'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'recommends']],[3,'length']]]])
Z([3,'empty-list'])
Z([3,'header-title'])
Z([3,'- 为你推荐 -'])
Z([3,'recommend'])
Z([[7],[3,'recommends']])
Z([[6],[[7],[3,'recommends']],[3,'performanceId']])
Z([3,'collect-list-item'])
Z(z[19])
Z(z[20])
Z([3,'showItemRecommendsClickStats'])
Z(z[20])
Z([[7],[3,'recommend']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_24=true;
var x=['./pages/showsubs/collect/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_24_1()
var c52=e_[x[0]].j
var o62=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,o62)
var l72=_n('view')
_rz(z,l72,'class',4,e,s,gg)
var a82=_v()
_(l72,a82)
if(_oz(z,5,e,s,gg)){a82.wxVkey=1
var bA3=_mz(z,'tab',['activeIndex',6,'bind:selectTabEvent',1,'tabs',2],[],e,s,gg)
_(a82,bA3)
}
var t92=_v()
_(l72,t92)
if(_oz(z,9,e,s,gg)){t92.wxVkey=1
var oB3=_mz(z,'scroll-view',['scrollY',-1,'class',10],[],e,s,gg)
var xC3=_n('view')
_rz(z,xC3,'class',11,e,s,gg)
var oD3=_oz(z,12,e,s,gg)
_(xC3,oD3)
_(oB3,xC3)
var fE3=_v()
_(oB3,fE3)
var cF3=function(oH3,hG3,cI3,gg){
var lK3=_n('view')
_rz(z,lK3,'class',16,oH3,hG3,gg)
var aL3=_mz(z,'view',['bindtouchmove',17,'bindtouchstart',1,'class',2,'data-index',3],[],oH3,hG3,gg)
var tM3=_mz(z,'show-item',['bind:showItemClick',21,'index',1,'show',2],[],oH3,hG3,gg)
_(aL3,tM3)
_(lK3,aL3)
var eN3=_mz(z,'view',['catchtap',24,'class',1,'data-index',2,'data-performanceid',3],[],oH3,hG3,gg)
var bO3=_mz(z,'image',['class',28,'src',1],[],oH3,hG3,gg)
_(eN3,bO3)
var oP3=_n('text')
var xQ3=_oz(z,30,oH3,hG3,gg)
_(oP3,xQ3)
_(eN3,oP3)
_(lK3,eN3)
_(cI3,lK3)
return cI3
}
fE3.wxXCkey=4
_2z(z,14,cF3,e,s,gg,fE3,'performance','index','{{performance.performanceId}}')
var oR3=_n('view')
_rz(z,oR3,'class',31,e,s,gg)
var fS3=_oz(z,32,e,s,gg)
_(oR3,fS3)
_(oB3,oR3)
_(t92,oB3)
}
var e02=_v()
_(l72,e02)
if(_oz(z,33,e,s,gg)){e02.wxVkey=1
var cT3=_n('view')
_rz(z,cT3,'class',34,e,s,gg)
var oV3=_n('view')
_rz(z,oV3,'class',35,e,s,gg)
var cW3=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(oV3,cW3)
var oX3=_n('view')
_rz(z,oX3,'class',38,e,s,gg)
var lY3=_oz(z,39,e,s,gg)
_(oX3,lY3)
_(oV3,oX3)
_(cT3,oV3)
var hU3=_v()
_(cT3,hU3)
if(_oz(z,40,e,s,gg)){hU3.wxVkey=1
var aZ3=_mz(z,'scroll-view',['scrollY',-1,'class',41],[],e,s,gg)
var t13=_n('view')
_rz(z,t13,'class',42,e,s,gg)
var e23=_oz(z,43,e,s,gg)
_(t13,e23)
_(aZ3,t13)
var b33=_v()
_(aZ3,b33)
var o43=function(o63,x53,f73,gg){
var h93=_n('view')
_rz(z,h93,'class',47,o63,x53,gg)
var o03=_mz(z,'view',['class',48,'data-index',1],[],o63,x53,gg)
var cA4=_mz(z,'show-item',['bind:showItemClick',50,'index',1,'show',2],[],o63,x53,gg)
_(o03,cA4)
_(h93,o03)
_(f73,h93)
return f73
}
b33.wxXCkey=4
_2z(z,45,o43,e,s,gg,b33,'recommend','index','{{recommends.performanceId}}')
_(hU3,aZ3)
}
hU3.wxXCkey=1
hU3.wxXCkey=3
_(e02,cT3)
}
a82.wxXCkey=1
a82.wxXCkey=3
t92.wxXCkey=1
t92.wxXCkey=3
e02.wxXCkey=1
e02.wxXCkey=3
_(r,l72)
_ic(x[1],e_,x[0],e,s,r,gg);
c52.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/collect/index.wxml'] = [$gwx14_XC_24, './pages/showsubs/collect/index.wxml'];else __wxAppCode__['pages/showsubs/collect/index.wxml'] = $gwx14_XC_24( './pages/showsubs/collect/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/collect/index.wxss'] = setCssToHead([".",[1],"loading-text{background:#f5f5f5;color:#999;font-size:14px;padding:10px 0;text-align:center;width:100%}\n.",[1],"collect-list-title{color:#999;font-size:",[0,26],";line-height:",[0,36],";padding:",[0,30]," ",[0,30]," ",[0,16],"}\n.",[1],"collect-list-item{background:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"collect-list-item-content{margin-left:",[0,-148],";width:100%}\n.",[1],"collect-list-item .",[1],"del,.",[1],"collect-list-item-content{-webkit-transform:translateX(",[0,148],");transform:translateX(",[0,148],");transition:all .4s}\n.",[1],"collect-list-item .",[1],"del{-webkit-align-items:center;align-items:center;background:#f03d37;color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center;line-height:",[0,50],";width:",[0,148],"}\n.",[1],"collect-list-item .",[1],"del .",[1],"del-img{height:",[0,44],";width:",[0,44],"}\n.",[1],"collect-list-item.",[1],"touch-move-active .",[1],"collect-list-item-content,.",[1],"collect-list-item.",[1],"touch-move-active .",[1],"del{-webkit-transform:translateX(0);transform:translateX(0)}\n.",[1],"collect .",[1],"empty .",[1],"empty-content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,640],";-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"collect .",[1],"empty .",[1],"empty-content .",[1],"empty-img{height:",[0,200],";margin-bottom:",[0,20],";width:",[0,175],"}\n.",[1],"collect .",[1],"empty .",[1],"empty-content .",[1],"empty-text{color:#999;font-size:",[0,30],"}\n.",[1],"collect .",[1],"empty .",[1],"empty-list{background:#fff}\n.",[1],"collect .",[1],"empty .",[1],"empty-list .",[1],"header-title{border-bottom:1px solid #e6e6e6;font-size:",[0,30],";line-height:",[0,96],";text-align:center}\n",],undefined,{path:"./pages/showsubs/collect/index.wxss"});
}