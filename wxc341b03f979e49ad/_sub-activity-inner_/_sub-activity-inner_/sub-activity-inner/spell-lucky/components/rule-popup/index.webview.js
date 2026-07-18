$gwx5_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_44 || [];
function gz$gwx5_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClosePopup'])
Z([3,'rule-popup'])
Z([1,'height: 1098rpx'])
Z([1,true])
Z([3,'rule-tab'])
Z([3,'onClickRuleTab'])
Z([a,[3,'rule-tab-item '],[[2,'?:'],[[2,'==='],[[7],[3,'actTabIndex']],[1,0]],[1,'active'],[1,'']]])
Z([1,0])
Z([3,'账户明细'])
Z(z[5])
Z([a,z[6][1],[[2,'?:'],[[2,'==='],[[7],[3,'actTabIndex']],[1,1]],[1,'active'],[1,'']]])
Z([1,1])
Z([3,'奖励规则'])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,0]])
Z([[7],[3,'noData']])
Z([3,'coin-no-data'])
Z([3,'暂无记录，快去领取红包吧～'])
Z([3,'onScrollToLower'])
Z([3,'coin-content'])
Z([3,'50'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'recordList']])
Z(z[20])
Z([3,'coin-list-item'])
Z([3,'coin-title-wrap'])
Z([3,'coin-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,3]]])
Z([3,'coin-time'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]],[1,'预计'],[1,'已于']],[[6],[[7],[3,'item']],[3,'getTime']],[3,'到账']])
Z(z[29])
Z([a,z[30][2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([3,'coin-tag'])
Z([3,'即将到账'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]])
Z([3,'coin-tag grey'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,5]],[1,'已过期'],[1,'已失效']]])
Z([a,[3,'coin-amount '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'sign']],[1,'+']],[1,'red'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'sign']],[[2,'/'],[[6],[[7],[3,'item']],[3,'amount']],[1,100]],[3,'元']])
Z([[2,'!=='],[[7],[3,'actTabIndex']],[1,1]])
Z([3,'rule-wrap'])
Z([3,'rule-text'])
Z([a,[[7],[3,'ruleText']]])
Z([3,'coin-btn-wrap'])
Z([3,'onCloseText'])
Z([3,'coin-btn'])
Z([3,'知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_44=true;
var x=['./sub-activity-inner/spell-lucky/components/rule-popup/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_44_1()
var aBJB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var tCJB=_mz(z,'popup',['catchtouchmove',-1,'bind:onClose',0,'class',1,'popStyle',1,'show',2],[],e,s,gg)
var eDJB=_n('view')
_rz(z,eDJB,'class',4,e,s,gg)
var bEJB=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],e,s,gg)
var oFJB=_oz(z,8,e,s,gg)
_(bEJB,oFJB)
_(eDJB,bEJB)
var xGJB=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],e,s,gg)
var oHJB=_oz(z,12,e,s,gg)
_(xGJB,oHJB)
_(eDJB,xGJB)
_(tCJB,eDJB)
var fIJB=_n('view')
_rz(z,fIJB,'hidden',13,e,s,gg)
var cJJB=_v()
_(fIJB,cJJB)
if(_oz(z,14,e,s,gg)){cJJB.wxVkey=1
var hKJB=_n('text')
_rz(z,hKJB,'class',15,e,s,gg)
var oLJB=_oz(z,16,e,s,gg)
_(hKJB,oLJB)
_(cJJB,hKJB)
}
else{cJJB.wxVkey=2
var cMJB=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',17,'class',1,'lowerThreshold',2],[],e,s,gg)
var oNJB=_v()
_(cMJB,oNJB)
var lOJB=function(tQJB,aPJB,eRJB,gg){
var oTJB=_n('view')
_rz(z,oTJB,'class',24,tQJB,aPJB,gg)
var fWJB=_n('view')
_rz(z,fWJB,'class',25,tQJB,aPJB,gg)
var hYJB=_n('text')
_rz(z,hYJB,'class',26,tQJB,aPJB,gg)
var oZJB=_oz(z,27,tQJB,aPJB,gg)
_(hYJB,oZJB)
_(fWJB,hYJB)
var cXJB=_v()
_(fWJB,cXJB)
if(_oz(z,28,tQJB,aPJB,gg)){cXJB.wxVkey=1
var c1JB=_n('text')
_rz(z,c1JB,'class',29,tQJB,aPJB,gg)
var o2JB=_oz(z,30,tQJB,aPJB,gg)
_(c1JB,o2JB)
_(cXJB,c1JB)
}
else{cXJB.wxVkey=2
var l3JB=_n('text')
_rz(z,l3JB,'class',31,tQJB,aPJB,gg)
var a4JB=_oz(z,32,tQJB,aPJB,gg)
_(l3JB,a4JB)
_(cXJB,l3JB)
}
cXJB.wxXCkey=1
_(oTJB,fWJB)
var xUJB=_v()
_(oTJB,xUJB)
if(_oz(z,33,tQJB,aPJB,gg)){xUJB.wxVkey=1
var t5JB=_n('view')
_rz(z,t5JB,'class',34,tQJB,aPJB,gg)
var e6JB=_oz(z,35,tQJB,aPJB,gg)
_(t5JB,e6JB)
_(xUJB,t5JB)
}
var oVJB=_v()
_(oTJB,oVJB)
if(_oz(z,36,tQJB,aPJB,gg)){oVJB.wxVkey=1
var b7JB=_n('view')
_rz(z,b7JB,'class',37,tQJB,aPJB,gg)
var o8JB=_oz(z,38,tQJB,aPJB,gg)
_(b7JB,o8JB)
_(oVJB,b7JB)
}
var x9JB=_n('text')
_rz(z,x9JB,'class',39,tQJB,aPJB,gg)
var o0JB=_oz(z,40,tQJB,aPJB,gg)
_(x9JB,o0JB)
_(oTJB,x9JB)
xUJB.wxXCkey=1
oVJB.wxXCkey=1
_(eRJB,oTJB)
return eRJB
}
oNJB.wxXCkey=2
_2z(z,22,lOJB,e,s,gg,oNJB,'item','index','index')
_(cJJB,cMJB)
}
cJJB.wxXCkey=1
_(tCJB,fIJB)
var fAKB=_n('view')
_rz(z,fAKB,'hidden',41,e,s,gg)
var cBKB=_mz(z,'scroll-view',['scrollY',-1,'class',42],[],e,s,gg)
var hCKB=_n('text')
_rz(z,hCKB,'class',43,e,s,gg)
var oDKB=_oz(z,44,e,s,gg)
_(hCKB,oDKB)
_(cBKB,hCKB)
_(fAKB,cBKB)
_(tCJB,fAKB)
var cEKB=_n('view')
_rz(z,cEKB,'class',45,e,s,gg)
var oFKB=_mz(z,'button',['bindtap',46,'class',1],[],e,s,gg)
var lGKB=_oz(z,48,e,s,gg)
_(oFKB,lGKB)
_(cEKB,oFKB)
_(tCJB,cEKB)
_(r,tCJB)
aBJB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'] = [$gwx5_XC_44, './sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.wxml'] = $gwx5_XC_44( './sub-activity-inner/spell-lucky/components/rule-popup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-activity-inner/spell-lucky/components/rule-popup/index.wxss'] = setCssToHead([".",[1],"rule-tab{align-items:center;display:flex;justify-content:center;margin-bottom:",[0,18],";padding-top:",[0,32],"}\n.",[1],"rule-tab-item{color:#222426;font-size:",[0,32],";font-weight:500;line-height:",[0,64],";position:relative;text-align:right}\n.",[1],"rule-tab-item:last-child{margin-left:",[0,100],"}\n.",[1],"rule-tab-item.",[1],"active{color:#ff8000}\n.",[1],"rule-tab-item.",[1],"active::after{background:#ff8000;bottom:",[0,-4],";content:\x22\x22;height:",[0,4],";left:50%;max-width:",[0,40],";position:absolute;transform:translateX(-50%);width:100%}\n.",[1],"coin-content{height:",[0,758],"}\n.",[1],"coin-list-item{align-items:center;display:flex;justify-content:space-between;padding:",[0,32]," ",[0,24],";position:relative}\n.",[1],"coin-list-item::after{background-color:#f1f1f2;bottom:0;content:\x22\x22;height:",[0,2],";left:",[0,42],";position:absolute;right:",[0,42],"}\n.",[1],"coin-title-wrap{flex:1}\n.",[1],"coin-title{color:#222426;display:block;font-size:",[0,28],";line-height:",[0,28],"}\n.",[1],"coin-time{color:#858687;display:block;font-size:",[0,22],";line-height:",[0,22],";margin-top:",[0,16],"}\n.",[1],"coin-tag{background-color:rgba(255,204,51,.2);border-radius:",[0,8],";color:#ff8000;font-size:",[0,24],";line-height:",[0,36],";margin-right:",[0,8],";padding:0 ",[0,9],"}\n.",[1],"coin-tag.",[1],"grey{background:#f5f5f6;color:#858687}\n.",[1],"coin-amount{color:#858687;font-size:",[0,28],";font-weight:500}\n.",[1],"coin-amount.",[1],"red{color:#ff4a26}\n.",[1],"coin-btn-wrap{background-color:#fff;bottom:0;box-sizing:border-box;height:",[0,208],";left:0;padding-top:",[0,36],";position:fixed;width:100vw}\n.",[1],"coin-btn{background-image:linear-gradient(135deg,#ffe14d,#ffc34d);border-radius:",[0,45],";color:#222426;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,90],";margin:0 ",[0,30],";text-align:center}\n.",[1],"rule-wrap{height:",[0,740],"}\n.",[1],"rule-text{color:#222426;padding:",[0,32]," ",[0,65]," 0}\n.",[1],"coin-no-data,.",[1],"rule-text{display:block;font-size:",[0,28],"}\n.",[1],"coin-no-data{color:#858687;padding-top:",[0,62],";text-align:center}\n.",[1],"records-wrap{background:#fff;border-radius:",[0,24],";margin:0 auto;width:",[0,702],"}\n.",[1],"header-title{color:#222426;font-size:",[0,36],";font-weight:500;height:",[0,138],";letter-spacing:0;line-height:",[0,138],"}\n",],undefined,{path:"./sub-activity-inner/spell-lucky/components/rule-popup/index.wxss"});
}