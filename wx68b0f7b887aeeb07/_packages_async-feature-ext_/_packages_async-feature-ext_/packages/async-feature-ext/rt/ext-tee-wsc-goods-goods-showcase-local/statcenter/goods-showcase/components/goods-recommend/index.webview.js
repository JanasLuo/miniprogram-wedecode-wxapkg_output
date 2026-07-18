$gwx59_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_12 || [];
function gz$gwx59_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-recommend'])
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'loadMore']]])
Z([3,'swipe'])
Z([1,false])
Z(z[6])
Z([[7],[3,'loadingMore']])
Z([[7],[3,'layoutConfig']])
Z(z[2])
Z([3,'item'])
Z([[7],[3,'formatRecommendList']])
Z([3,'alias'])
Z(z[9])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'card']])
Z(z[2])
Z(z[3])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'cap-card-text-info'])
Z([[7],[3,'showCornerMark']])
Z([a,[1,'ranking-mark'],[3,' '],[[2,'+'],[1,'ranking-mark--'],[[6],[[7],[3,'item']],[3,'rank']]],[3,' '],[[2,'?:'],[[2,'<='],[[6],[[7],[3,'item']],[3,'rank']],[1,3]],[1,'rank-1-to-3'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'rank']],[1,3]],[[2,'<='],[[6],[[7],[3,'item']],[3,'rank']],[1,20]]],[1,'rank-above-3'],[1,'']]])
Z([3,'corner-mark'])
Z([3,'card-custom-tags'])
Z(z[2])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'showDefaultTags']])
Z([[6],[[7],[3,'item']],[3,'showTags']])
Z([[2,'&&'],[[7],[3,'showMoreBtn']],[[7],[3,'listLoaded']]])
Z(z[9])
Z(z[2])
Z(z[3])
Z([3,'showcase-item-more'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([3,'showcase-item-more-container'])
Z([3,'showcase-item-more-main'])
Z(z[2])
Z([3,'showcase-item-more-icon'])
Z([3,'\n              查看更多\n            '])
Z([[2,'!'],[[7],[3,'listLoaded']]])
Z(z[9])
Z(z[2])
Z(z[33])
Z(z[35])
Z([3,'showcase-item-more-empty'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_12=true;
var x=['./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_12_1()
var oTE=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var lUE=_mz(z,'d',['bind:_init',2,'bind:load',1,'data-t',2,'direction',3,'finished',4,'immediateCheck',5,'loading',6],[],e,s,gg)
var aVE=_mz(z,'a',['_opt',9,'bind:_init',1],[],e,s,gg)
var bYE=_v()
_(aVE,bYE)
var oZE=function(o2E,x1E,f3E,gg){
var h5E=_mz(z,'b',['_opt',14,'bind:_init',1],[],o2E,x1E,gg)
var o6E=_mz(z,'c',['_opt',16,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],o2E,x1E,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,21,o2E,x1E,gg)){c7E.wxVkey=1
var o8E=_mz(z,'view',['class',22,'slot',1],[],o2E,x1E,gg)
_(c7E,o8E)
}
var l9E=_n('view')
_rz(z,l9E,'slot',24,o2E,x1E,gg)
var a0E=_mz(z,'e',['bind:_init',25,'maxNum',1,'showDefaultTags',2,'showTags',3],[],o2E,x1E,gg)
_(l9E,a0E)
_(o6E,l9E)
c7E.wxXCkey=1
_(h5E,o6E)
_(f3E,h5E)
return f3E
}
bYE.wxXCkey=4
_2z(z,12,oZE,e,s,gg,bYE,'item','index','alias')
var tWE=_v()
_(aVE,tWE)
if(_oz(z,29,e,s,gg)){tWE.wxVkey=1
var tAF=_mz(z,'b',['_opt',30,'bind:_init',1],[],e,s,gg)
var eBF=_mz(z,'view',['bind:tap',32,'class',1,'data-t',2],[],e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',35,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',36,e,s,gg)
var xEF=_mz(z,'i',['bind:_init',37,'class',1],[],e,s,gg)
_(oDF,xEF)
var oFF=_oz(z,39,e,s,gg)
_(oDF,oFF)
_(bCF,oDF)
_(eBF,bCF)
_(tAF,eBF)
_(tWE,tAF)
}
var eXE=_v()
_(aVE,eXE)
if(_oz(z,40,e,s,gg)){eXE.wxVkey=1
var fGF=_mz(z,'b',['_opt',41,'bind:_init',1],[],e,s,gg)
var cHF=_n('view')
_rz(z,cHF,'class',43,e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'class',44,e,s,gg)
var oJF=_n('view')
_rz(z,oJF,'class',45,e,s,gg)
_(hIF,oJF)
_(cHF,hIF)
_(fGF,cHF)
_(eXE,fGF)
}
tWE.wxXCkey=1
tWE.wxXCkey=3
eXE.wxXCkey=1
eXE.wxXCkey=3
_(lUE,aVE)
_(oTE,lUE)
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'] = [$gwx59_XC_12, './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'];else __wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml'] = $gwx59_XC_12( './packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxss'] = setCssToHead([".",[1],"goods-recommend{margin:0 16px}\n.",[1],"goods-recommend .",[1],"cap-card-text-info{margin:0!important}\n.",[1],"ranking-mark{position:absolute;left:4px;width:28px;height:29px;line-height:27px;font-size:13px;color:#969799;font-weight:700;font-family:Avenir Next Condensed;text-align:center;background-image:url(https://b.yzcdn.cn/wsc-h5-statcenter/recommend-showcase-page/ranking_marks_sprite.png);background-size:27px;background-repeat:no-repeat}\n.",[1],"ranking-mark.",[1],"rank-1-to-3{top:0}\n.",[1],"ranking-mark.",[1],"rank-above-3{top:3px;height:27px}\n.",[1],"ranking-mark--1{background-position:0 -1px}\n.",[1],"ranking-mark--2{background-position:0 -32px}\n.",[1],"ranking-mark--3{background-position:0 -63px}\n.",[1],"ranking-mark--4{background-position:0 -92px}\n.",[1],"ranking-mark--5{background-position:0 -119px}\n.",[1],"ranking-mark--6{background-position:0 -146px}\n.",[1],"ranking-mark--7{background-position:0 -173px}\n.",[1],"ranking-mark--8{background-position:0 -200px}\n.",[1],"ranking-mark--9{background-position:0 -227px}\n.",[1],"ranking-mark--10{background-position:0 -254px}\n.",[1],"ranking-mark--11{background-position:0 -281px}\n.",[1],"ranking-mark--12{background-position:0 -308px}\n.",[1],"ranking-mark--13{background-position:0 -335px}\n.",[1],"ranking-mark--14{background-position:0 -362px}\n.",[1],"ranking-mark--15{background-position:0 -389px}\n.",[1],"ranking-mark--16{background-position:0 -416px}\n.",[1],"ranking-mark--17{background-position:0 -443px}\n.",[1],"ranking-mark--18{background-position:0 -470px}\n.",[1],"ranking-mark--19{background-position:0 -497px}\n.",[1],"ranking-mark--20{background-position:0 -524px}\n.",[1],"showcase-item-more{width:",[0,225],"}\n.",[1],"showcase-item-more-container{position:relative;padding-top:100%;margin-bottom:65px}\n.",[1],"showcase-item-more-main{display:flex;flex-direction:column;justify-content:center;align-items:center;background-color:#f7f8fa;color:#969799;font-size:12px;line-height:16px;border-radius:4px}\n.",[1],"showcase-item-more-empty,.",[1],"showcase-item-more-main{position:absolute;left:0;top:0;right:0;bottom:0}\n.",[1],"showcase-item-more-icon{margin-bottom:6px;width:16px;height:16px;background-image:url(https://b.yzcdn.cn/public_files/369151932bfb8836454fca3811500661.png);background-size:contain;background-repeat:no-repeat}\n",],undefined,{path:"./packages/async-feature-ext/rt/ext-tee-wsc-goods-goods-showcase-local/statcenter/goods-showcase/components/goods-recommend/index.wxss"});
}