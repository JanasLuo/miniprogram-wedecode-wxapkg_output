$gwx97_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_84 || [];
function gz$gwx97_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'savePassengerHandler'])
Z([3,'passenger-form'])
Z([3,'section'])
Z([3,'section-label passenger-name'])
Z([3,'姓名'])
Z([3,'noticeTipsHandler'])
Z([3,'question-mask'])
Z([3,'https://p0.meituan.net/travelcube/46ffa11339b8500c75406cc983ec6500448.png@26w_26h_80q'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[1,'passenger-disabled'],[1,'']])
Z([[2,'==='],[[7],[3,'operation']],[1,'edit']])
Z([3,'passenger_name'])
Z([3,'须与证件姓名一致'])
Z([3,'passenger-placeholder'])
Z([3,'text'])
Z([[6],[[7],[3,'passenger']],[3,'passenger_name']])
Z(z[3])
Z([3,'section-label passenger-id-type'])
Z([3,'证件类型'])
Z([3,'passenger-disabled'])
Z([3,'true'])
Z([3,'passenger_id_type_name'])
Z(z[14])
Z([[6],[[7],[3,'passenger']],[3,'passenger_id_type_name']])
Z(z[3])
Z([3,'section-label passenger-id'])
Z([3,'证件号码'])
Z(z[9])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillIdInfo']]]])
Z([3,'passenger_id_no'])
Z([3,'请输入证件号码'])
Z(z[13])
Z([3,'idcard'])
Z([[6],[[7],[3,'passenger']],[3,'passenger_id_no']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'needFillIdInfo']]])
Z([3,'section-tip'])
Z([3,'待补全'])
Z(z[3])
Z([3,'section-label passenger-type'])
Z([3,'乘客类型'])
Z(z[19])
Z(z[20])
Z(z[14])
Z([[2,'?:'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'passenger_type_name']],[1,'成人']])
Z(z[3])
Z(z[17])
Z([3,'手机号码'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'operation']],[1,'edit']],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]])
Z([3,'mobileNo'])
Z([3,'请输入手机号码'])
Z(z[13])
Z([3,'number'])
Z([[6],[[7],[3,'passenger']],[3,'mobileNo']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]])
Z(z[35])
Z([3,' 待核验 '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passenger']],[3,'mobileStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']]]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'notMandatoryCheckDesc']]])
Z([3,'phone-tip'])
Z([a,[[6],[[7],[3,'reminderTip']],[3,'notMandatoryCheckDesc']]])
Z([3,'submit-btn'])
Z([3,'submit'])
Z([3,'确定'])
Z(z[10])
Z([3,'delPassengerHandler'])
Z([3,'delete-btn'])
Z([3,' 删除当前乘车人 '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'passenger']],[3,'needFillPhoneNumber']],[[2,'==='],[[7],[3,'operation']],[1,'add']]],[[6],[[7],[3,'reminderTip']],[3,'showTips']]],[[6],[[7],[3,'reminderTip']],[3,'reminderDesc']]],[[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']]])
Z([3,'bottom-tip'])
Z([[6],[[7],[3,'reminderTip']],[3,'reminderDesc']])
Z([a,[3,'· '],[[6],[[7],[3,'reminderTip']],[3,'reminderDesc']]])
Z([[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']])
Z([a,[3,' · '],[[6],[[7],[3,'reminderTip']],[3,'childAndSeniorsDesc']],[3,' ']])
Z([[6],[[7],[3,'tips']],[3,'title']])
Z([[9],[[8],'tips',[[7],[3,'tips']]],[[8],'isShowTips',[[7],[3,'isShowTips']]]])
Z([3,'notice-tips'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_84=true;
var x=['./train/pages/passenger/index.wxml','./notice-tips/notice-tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_84_1()
var oD9B=e_[x[0]].i
_ai(oD9B,x[1],e_,x[0],1,1)
var cF9B=_n('view')
_rz(z,cF9B,'class',0,e,s,gg)
var hG9B=_n('form')
_rz(z,hG9B,'bindsubmit',1,e,s,gg)
var lK9B=_n('view')
_rz(z,lK9B,'class',2,e,s,gg)
var aL9B=_n('view')
_rz(z,aL9B,'class',3,e,s,gg)
var tM9B=_n('text')
_rz(z,tM9B,'class',4,e,s,gg)
var eN9B=_oz(z,5,e,s,gg)
_(tM9B,eN9B)
_(aL9B,tM9B)
var bO9B=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(aL9B,bO9B)
var oP9B=_mz(z,'input',['class',9,'disabled',1,'name',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
_(aL9B,oP9B)
_(lK9B,aL9B)
var xQ9B=_n('view')
_rz(z,xQ9B,'class',16,e,s,gg)
var oR9B=_n('text')
_rz(z,oR9B,'class',17,e,s,gg)
var fS9B=_oz(z,18,e,s,gg)
_(oR9B,fS9B)
_(xQ9B,oR9B)
var cT9B=_mz(z,'input',['class',19,'disabled',1,'name',2,'type',3,'value',4],[],e,s,gg)
_(xQ9B,cT9B)
_(lK9B,xQ9B)
var hU9B=_n('view')
_rz(z,hU9B,'class',24,e,s,gg)
var cW9B=_n('text')
_rz(z,cW9B,'class',25,e,s,gg)
var oX9B=_oz(z,26,e,s,gg)
_(cW9B,oX9B)
_(hU9B,cW9B)
var lY9B=_mz(z,'input',['class',27,'disabled',1,'name',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
_(hU9B,lY9B)
var oV9B=_v()
_(hU9B,oV9B)
if(_oz(z,34,e,s,gg)){oV9B.wxVkey=1
var aZ9B=_n('text')
_rz(z,aZ9B,'class',35,e,s,gg)
var t19B=_oz(z,36,e,s,gg)
_(aZ9B,t19B)
_(oV9B,aZ9B)
}
oV9B.wxXCkey=1
_(lK9B,hU9B)
var e29B=_n('view')
_rz(z,e29B,'class',37,e,s,gg)
var b39B=_n('text')
_rz(z,b39B,'class',38,e,s,gg)
var o49B=_oz(z,39,e,s,gg)
_(b39B,o49B)
_(e29B,b39B)
var x59B=_mz(z,'input',['class',40,'disabled',1,'type',2,'value',3],[],e,s,gg)
_(e29B,x59B)
_(lK9B,e29B)
var o69B=_n('view')
_rz(z,o69B,'class',44,e,s,gg)
var c89B=_n('text')
_rz(z,c89B,'class',45,e,s,gg)
var h99B=_oz(z,46,e,s,gg)
_(c89B,h99B)
_(o69B,c89B)
var o09B=_mz(z,'input',['focus',47,'name',1,'placeholder',2,'placeholderClass',3,'type',4,'value',5],[],e,s,gg)
_(o69B,o09B)
var f79B=_v()
_(o69B,f79B)
if(_oz(z,53,e,s,gg)){f79B.wxVkey=1
var cA0B=_n('text')
_rz(z,cA0B,'class',54,e,s,gg)
var oB0B=_oz(z,55,e,s,gg)
_(cA0B,oB0B)
_(f79B,cA0B)
}
f79B.wxXCkey=1
_(lK9B,o69B)
_(hG9B,lK9B)
var oH9B=_v()
_(hG9B,oH9B)
if(_oz(z,56,e,s,gg)){oH9B.wxVkey=1
var lC0B=_n('view')
_rz(z,lC0B,'class',57,e,s,gg)
var aD0B=_n('text')
var tE0B=_oz(z,58,e,s,gg)
_(aD0B,tE0B)
_(lC0B,aD0B)
_(oH9B,lC0B)
}
var eF0B=_mz(z,'button',['class',59,'formType',1],[],e,s,gg)
var bG0B=_oz(z,61,e,s,gg)
_(eF0B,bG0B)
_(hG9B,eF0B)
var cI9B=_v()
_(hG9B,cI9B)
if(_oz(z,62,e,s,gg)){cI9B.wxVkey=1
var oH0B=_mz(z,'button',['bindtap',63,'class',1],[],e,s,gg)
var xI0B=_oz(z,65,e,s,gg)
_(oH0B,xI0B)
_(cI9B,oH0B)
}
var oJ9B=_v()
_(hG9B,oJ9B)
if(_oz(z,66,e,s,gg)){oJ9B.wxVkey=1
var oJ0B=_n('view')
_rz(z,oJ0B,'class',67,e,s,gg)
var fK0B=_v()
_(oJ0B,fK0B)
if(_oz(z,68,e,s,gg)){fK0B.wxVkey=1
var hM0B=_n('text')
var oN0B=_oz(z,69,e,s,gg)
_(hM0B,oN0B)
_(fK0B,hM0B)
}
var cL0B=_v()
_(oJ0B,cL0B)
if(_oz(z,70,e,s,gg)){cL0B.wxVkey=1
var cO0B=_n('text')
var oP0B=_oz(z,71,e,s,gg)
_(cO0B,oP0B)
_(cL0B,cO0B)
}
fK0B.wxXCkey=1
cL0B.wxXCkey=1
_(oJ9B,oJ0B)
}
oH9B.wxXCkey=1
cI9B.wxXCkey=1
oJ9B.wxXCkey=1
_(cF9B,hG9B)
_(r,cF9B)
var fE9B=_v()
_(r,fE9B)
if(_oz(z,72,e,s,gg)){fE9B.wxVkey=1
var lQ0B=_v()
_(fE9B,lQ0B)
var aR0B=_oz(z,74,e,s,gg)
var tS0B=_gd(x[0],aR0B,e_,d_)
if(tS0B){
var eT0B=_1z(z,73,e,s,gg) || {}
var cur_globalf=gg.f
lQ0B.wxXCkey=3
tS0B(eT0B,eT0B,lQ0B,gg)
gg.f=cur_globalf
}
else _w(aR0B,x[0],1,2830)
}
fE9B.wxXCkey=1
oD9B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/passenger/index.wxml'] = [$gwx97_XC_84, './train/pages/passenger/index.wxml'];else __wxAppCode__['train/pages/passenger/index.wxml'] = $gwx97_XC_84( './train/pages/passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/passenger/index.wxss'] = setCssToHead([[2,"./train/pages/passenger/notice-tips/notice-tips.wxss"],".",[1],"page{background-color:#f4f4f4;height:100vh;min-height:100vh;padding-top:",[0,20],"}\n.",[1],"page .",[1],"passenger-form{background:#fff;padding-left:",[0,32],"}\n.",[1],"page .",[1],"passenger-form .",[1],"question-mask{height:",[0,26],";padding:",[0,31]," ",[0,19],";width:",[0,26],"}\n.",[1],"page .",[1],"passenger-form .",[1],"section{color:#000;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";padding-right:",[0,32],"}\n.",[1],"page .",[1],"passenger-form .",[1],"section:not(:last-child){border-bottom:",[0,1]," solid #eee}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"section-label{color:#888}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"section-tip{color:#dd3429}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-input{color:#000;flex:1;font-size:",[0,30],";height:",[0,88],";margin-left:",[0,44],";vertical-align:middle}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"passenger-disabled{-webkit-text-fill-color:#000}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-picker{flex:1}\n.",[1],"page .",[1],"passenger-form .",[1],"section wx-picker .",[1],"picker{width:100%}\n.",[1],"page .",[1],"passenger-form .",[1],"section .",[1],"passenger-placeholder{color:#b2b2b2}\n.",[1],"page .",[1],"submit-btn{background:#f24e4c;color:#fff;margin:",[0,60]," ",[0,32]," 0}\n.",[1],"page .",[1],"delete-btn,.",[1],"page .",[1],"submit-btn{box-sizing:box-sizing;font-size:",[0,36],";height:",[0,94],";line-height:",[0,94],"}\n.",[1],"page .",[1],"delete-btn{border:",[0,2]," solid;box-sizing:border-box;color:#f24e4c;margin:",[0,32]," ",[0,32]," 0}\n.",[1],"page .",[1],"bottom-tip{color:rgba(0,0,0,.42);font-size:",[0,27],";margin-top:",[0,30],";padding-left:",[0,32],";padding-right:",[0,32],"}\n.",[1],"page .",[1],"bottom-tip wx-text{display:block}\n.",[1],"page .",[1],"phone-tip{color:#dd3429;font-size:",[0,27],";margin-top:",[0,20],";padding-left:",[0,30],";text-align:left}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/passenger/index.wxss:1:381)",{path:"./train/pages/passenger/index.wxss"});
}