$gwx3_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_36 || [];
function gz$gwx3_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'浏览历史'])
Z([[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneXcnt'],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'scrollToLower'])
Z([a,[3,'list-history '],[[2,'?:'],[[7],[3,'editor']],[1,'list-history-edit'],[1,'']]])
Z([3,'true'])
Z([a,[3,'top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([3,'tapChangeItem'])
Z([3,'list-history__list'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'tapGotoView'])
Z([3,'list-history__item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[2,'!'],[[7],[3,'editor']]])
Z(z[15])
Z([3,'list-history__checkbox'])
Z(z[17])
Z([3,'icon--large'])
Z([a,[3,'https://x.autoimg.cn/news/miniprogram/icon-checkbox-'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'light'],[1,'dark']],[3,'.png']])
Z([3,'list-ranking'])
Z([3,'list-ranking__list'])
Z([3,'list-ranking__item'])
Z([3,'list-ranking__image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'logo']])
Z([3,'list-ranking__title'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'list-ranking__price'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'list-history__action'])
Z([3,'tapEditor'])
Z([3,'button--large button--default'])
Z([3,'editor'])
Z([[7],[3,'editor']])
Z([3,'编辑'])
Z(z[34])
Z([3,'button--large button--danger'])
Z([3,'delete'])
Z(z[17])
Z([3,'删除'])
Z(z[34])
Z([3,'button--large button--default list-history__action--cancel'])
Z([3,'cancel'])
Z(z[17])
Z([3,'取消'])
Z([3,'list-empty flex-column-center'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'list-empty__icon'])
Z([3,'http://www2.autoimg.cn/newsdfs/g1/M04/A6/A3/autohomecar__ChcCQ11UtuCAfnyQAAAvT-7nOSI685.png'])
Z([3,'list-empty__text'])
Z([3,'您暂时没有浏览任何车型'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_36=true;
var x=['./view/history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_36_1()
var xUCB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xUCB)
var oVCB=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var fWCB=_mz(z,'scroll-view',['bindscrolltolower',5,'class',1,'scrollY',2,'style',3],[],e,s,gg)
var cXCB=_mz(z,'checkbox-group',['bindchange',9,'class',1],[],e,s,gg)
var hYCB=_v()
_(cXCB,hYCB)
var oZCB=function(o2CB,c1CB,l3CB,gg){
var t5CB=_mz(z,'label',['bindtap',13,'class',1,'data-id',2],[],o2CB,c1CB,gg)
var e6CB=_mz(z,'checkbox',['hidden',-1,'checked',16,'disabled',1,'value',2],[],o2CB,c1CB,gg)
_(t5CB,e6CB)
var b7CB=_mz(z,'view',['class',19,'hidden',1],[],o2CB,c1CB,gg)
var o8CB=_mz(z,'image',['class',21,'src',1],[],o2CB,c1CB,gg)
_(b7CB,o8CB)
_(t5CB,b7CB)
var x9CB=_n('view')
_rz(z,x9CB,'class',23,o2CB,c1CB,gg)
var o0CB=_n('view')
_rz(z,o0CB,'class',24,o2CB,c1CB,gg)
var fADB=_n('view')
_rz(z,fADB,'class',25,o2CB,c1CB,gg)
var cBDB=_mz(z,'image',['class',26,'mode',1,'src',2],[],o2CB,c1CB,gg)
_(fADB,cBDB)
var hCDB=_n('view')
_rz(z,hCDB,'class',29,o2CB,c1CB,gg)
var oDDB=_oz(z,30,o2CB,c1CB,gg)
_(hCDB,oDDB)
_(fADB,hCDB)
var cEDB=_n('view')
_rz(z,cEDB,'class',31,o2CB,c1CB,gg)
var oFDB=_oz(z,32,o2CB,c1CB,gg)
_(cEDB,oFDB)
_(fADB,cEDB)
_(o0CB,fADB)
_(x9CB,o0CB)
_(t5CB,x9CB)
_(l3CB,t5CB)
return l3CB
}
hYCB.wxXCkey=2
_2z(z,11,oZCB,e,s,gg,hYCB,'item','index','id')
_(fWCB,cXCB)
_(oVCB,fWCB)
var lGDB=_n('view')
_rz(z,lGDB,'class',33,e,s,gg)
var aHDB=_mz(z,'view',['bindtap',34,'class',1,'data-action',2,'hidden',3],[],e,s,gg)
var tIDB=_oz(z,38,e,s,gg)
_(aHDB,tIDB)
_(lGDB,aHDB)
var eJDB=_mz(z,'view',['bindtap',39,'class',1,'data-action',2,'hidden',3],[],e,s,gg)
var bKDB=_oz(z,43,e,s,gg)
_(eJDB,bKDB)
_(lGDB,eJDB)
var oLDB=_mz(z,'view',['bindtap',44,'class',1,'data-action',2,'hidden',3],[],e,s,gg)
var xMDB=_oz(z,48,e,s,gg)
_(oLDB,xMDB)
_(lGDB,oLDB)
_(oVCB,lGDB)
_(r,oVCB)
var oNDB=_mz(z,'view',['class',49,'hidden',1],[],e,s,gg)
var fODB=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(oNDB,fODB)
var cPDB=_n('view')
_rz(z,cPDB,'class',53,e,s,gg)
var hQDB=_oz(z,54,e,s,gg)
_(cPDB,hQDB)
_(oNDB,cPDB)
_(r,oNDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/history/index.wxml'] = [$gwx3_XC_36, './view/history/index.wxml'];else __wxAppCode__['view/history/index.wxml'] = $gwx3_XC_36( './view/history/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/history/index.wxss'] = setCssToHead([[2,"./style/list-empty.wxss"],[2,"./tmpl/list-view.wxss"],"body{background:#fff}\n.",[1],"list-history{background-color:#fff;bottom:",[0,88],";left:0;position:absolute;top:",[0,0],";width:100%}\n.",[1],"list-history-edit{bottom:",[0,186],"}\n.",[1],"list-history__list{display:block}\n.",[1],"list-history__item{-webkit-align-items:center;align-items:center;border-bottom:.5px solid #e6ebf5;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,34],"}\n.",[1],"list-history__item:last-child{border-bottom:none}\n.",[1],"list-history__checkbox{margin-left:",[0,24],"}\n.",[1],"list-history__action{background:#fff;bottom:0;left:0;position:fixed;right:0}\n.",[1],"list-history__action--cancel{margin-top:",[0,20],"}\n.",[1],"button--default{margin-top:",[0,10],"}\n.",[1],"button--danger,.",[1],"button--default{background:transparent;background-color:#efeff4;border:none}\n.",[1],"button--danger{color:#e94f4f}\n.",[1],"iphoneXcnt .",[1],"list-history{bottom:",[0,156],"}\n.",[1],"iphoneXcnt .",[1],"list-history-edit{bottom:",[0,252],"}\n.",[1],"iphoneXcnt .",[1],"list-history__action{bottom:",[0,66],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./view/history/index.wxss:1:6514)",{path:"./view/history/index.wxss"});
}