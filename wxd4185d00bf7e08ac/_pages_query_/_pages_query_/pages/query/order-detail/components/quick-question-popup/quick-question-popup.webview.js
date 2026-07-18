$gwx27_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_14 || [];
function gz$gwx27_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'submitQuickQuestionAnswer'])
Z([3,'hideQuickQuestionPopup'])
Z([3,'提交'])
Z([3,'radius'])
Z([[6],[[7],[3,'quickQuestion']],[3,'disable']])
Z([3,'popup'])
Z([3,''])
Z([3,'popup-content'])
Z([3,'popup-cont'])
Z([3,'popup-question'])
Z([a,[[6],[[7],[3,'quickQuestion']],[3,'researchType']]])
Z([3,'popup-answers-wrap'])
Z([[6],[[7],[3,'quickQuestion']],[3,'list']])
Z([3,'index'])
Z([3,'clickQuickQuestionAnswer'])
Z([a,[3,'popup-answers '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'quickQuestion']],[3,'currentAnswerType']],[[6],[[7],[3,'item']],[3,'answerType']]],[1,'active'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[6],[[7],[3,'item']],[3,'text']],[3,' ']])
Z([[2,'!=='],[[6],[[7],[3,'quickQuestion']],[3,'currentAnswerType']],[[6],[[7],[3,'QUICK_QUESTION_TYPE']],[3,'NONE']]])
Z([3,'popup-answers-textarea-wrap'])
Z([1,true])
Z([3,'inputQuickQuestionAnswer'])
Z([3,'popup-answers-textarea'])
Z([3,'50'])
Z([3,'100'])
Z([[2,'?:'],[[6],[[7],[3,'quickQuestion']],[3,'disable']],[1,'描述下您的问题/需求'],[1,'还想说点什么']])
Z([3,'popup-answers-placeholder'])
Z([[6],[[7],[3,'quickQuestion']],[3,'content']])
Z([3,'popup-answers-count'])
Z([a,[[6],[[6],[[7],[3,'quickQuestion']],[3,'content']],[3,'length']],[3,'/100']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_14=true;
var x=['./pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_14_1()
var o0R=_mz(z,'popup',['bind:confirm',0,'bind:hide',1,'btnText',1,'btnStyle',2,'grayBtn',3,'id',4,'title',5],[],e,s,gg)
var fAS=_mz(z,'view',['class',7,'slot',1],[],e,s,gg)
var hCS=_n('view')
_rz(z,hCS,'class',9,e,s,gg)
var oDS=_oz(z,10,e,s,gg)
_(hCS,oDS)
_(fAS,hCS)
var cES=_n('view')
_rz(z,cES,'class',11,e,s,gg)
var oFS=_v()
_(cES,oFS)
var lGS=function(tIS,aHS,eJS,gg){
var oLS=_mz(z,'view',['bindtap',14,'class',1,'data-item',2],[],tIS,aHS,gg)
var xMS=_oz(z,17,tIS,aHS,gg)
_(oLS,xMS)
_(eJS,oLS)
return eJS
}
oFS.wxXCkey=2
_2z(z,12,lGS,e,s,gg,oFS,'item','index','index')
_(fAS,cES)
var cBS=_v()
_(fAS,cBS)
if(_oz(z,18,e,s,gg)){cBS.wxVkey=1
var oNS=_n('view')
_rz(z,oNS,'class',19,e,s,gg)
var fOS=_mz(z,'controlled-textarea',['autoHeight',20,'bindinput',1,'class',2,'cursorSpacing',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
_(oNS,fOS)
var cPS=_n('view')
_rz(z,cPS,'class',28,e,s,gg)
var hQS=_oz(z,29,e,s,gg)
_(cPS,hQS)
_(oNS,cPS)
_(cBS,oNS)
}
cBS.wxXCkey=1
cBS.wxXCkey=3
_(o0R,fAS)
_(r,o0R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxml'] = [$gwx27_XC_14, './pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxml'];else __wxAppCode__['pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxml'] = $gwx27_XC_14( './pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxss'] = setCssToHead([".",[1],"popup-content{padding:",[0,92]," ",[0,32]," ",[0,40],"}\n.",[1],"popup-content .",[1],"popup-question{color:#333;font-size:",[0,30],";font-weight:500;line-height:",[0,44],"}\n.",[1],"popup-content .",[1],"popup-answers-wrap{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;padding-top:",[0,12],"}\n.",[1],"popup-content .",[1],"popup-answers-wrap .",[1],"popup-answers{-webkit-align-items:center;align-items:center;border:1px solid #979797;border-radius:",[0,100],";box-sizing:border-box;color:#333334;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,28],";font-weight:400;height:",[0,72],";-webkit-justify-content:center;justify-content:center;line-height:",[0,72],";margin-top:",[0,28],";width:",[0,202],"}\n.",[1],"popup-content .",[1],"popup-answers-wrap .",[1],"popup-answers.",[1],"active{border:1px solid #ff3a3a;color:#ff3a3a;font-weight:500}\n.",[1],"popup-content .",[1],"popup-answers-textarea-wrap{background-color:#f5f5f5;border-radius:",[0,20],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:",[0,28],";padding:",[0,24]," ",[0,32],"}\n.",[1],"popup-content .",[1],"popup-answers-textarea-wrap .",[1],"popup-answers-textarea{box-sizing:border-box;color:#0f1214;font-size:",[0,28],";line-height:",[0,42],";min-height:",[0,42],";overflow:scroll;width:100%}\n.",[1],"popup-content .",[1],"popup-answers-textarea-wrap .",[1],"popup-answers-count{color:grey;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,28],";-webkit-justify-content:flex-end;justify-content:flex-end;line-height:",[0,42],";width:100%}\n.",[1],"popup-content .",[1],"popup-answers-placeholder{color:grey;font-size:",[0,28],";width:",[0,100],"}\n",],undefined,{path:"./pages/query/order-detail/components/quick-question-popup/quick-question-popup.wxss"});
}