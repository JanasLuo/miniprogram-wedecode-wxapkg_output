var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/common/components/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.json'] = {"component":true,"usingComponents":{"a":"../../../theme-view/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./components/prompt-btns/index","c":"./components/prompt-desc/index","d":"./components/single-goods/index","e":"./components/prompt-evaluation/index","f":"./components/multi-goods/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/account/simple-popup/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/bi-list-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../common/components/theme-view/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/collect-tip/index.json'] = {"component":true,"usingComponents":{"a":"../../common/components/icon/index","_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.json'] = {"component":true,"usingComponents":{"a":"./components/coupon/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		__wxAppCode__['packages/async-minor/components/message/subscribe-message/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/navigator/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/common/components/form-view/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/recommend/components/extra/index.json'] = {"component":true,"usingComponents":{"a":"../note/index","b":"../coupon/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/recommend/components/note/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../common/components/theme-view/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../@vant/weapp/dist/button/index","c":"../../../async-main/@vant/weapp/dist/icon/index","d":"./components/scene-pop-header/index","e":"./components/benefits/index","f":"./components/coupon/index","g":"../subscribe-fail-popup/index","h":"/components/account/user-authorize/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.json'] = {"component":true,"usingComponents":{"a":"./components/marketing-pop/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./components/benefits/index","c":"./components/notice/index","d":"../../../mem-registry-threshold/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/async-main/components/message/contact/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../../account/simple-popup/index","b":"/packages/async-main/common/components/form-view/index","c":"/packages/async-main/components/account/wx-login/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.json'] = {"component":true,"usingComponents":{"a":"../coupon-item/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../error-info/index","c":"../coupon-list/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.json'] = {"component":true,"usingComponents":{"a":"./components/gift-pop/index","b":"./components/rule-pop/index","c":"/components/account/user-authorize/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/shop-pop-manager/index.json'] = {"component":true,"usingComponents":{"a":"./components/sign-popup/index","b":"./components/visit-gift/index","c":"./components/shop-ad/index","d":"./components/member-guide/index","e":"../../common/components/order-pay-prompt-popup/index","f":"./components/marketing-page/index","g":"./components/customer-rebuy/index","h":"../message/subscribe-message/index","_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.json'] = {"component":true,"usingComponents":{"a":"../video/index","b":"./components/goods-item/index","c":"./components/comment-item/index","d":"./components/comment-bar/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../../../../@vant/weapp/dist/button/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"../../../skeleton/index","c":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"},"componentGenerics":{"buy-button":{"default":"../buy-button/index"},"goods-item-extra":true},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.json'] = {"component":true,"usingComponents":{"a":"../../../skeleton/index","b":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/cell-group/index","b":"../../../../../../@vant/weapp/dist/cell/index","c":"../../../../../../@vant/weapp/dist/button/index","d":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.json'] = {"component":true,"usingComponents":{"a":"./components/more-button/index","b":"../skeleton/index","_":"../../../../../../components/_/index"},"componentGenerics":{"goods-item-image":{"default":"./components/goods-item-image/index"},"goods-item-corner-mark":{"default":"./components/goods-item-corner-mark/index"},"goods-item-title":{"default":"./components/goods-item-title/index"},"goods-item-tags":{"default":"./components/goods-item-tags/index"},"goods-item-price":true,"goods-item-expand":true,"goods-item-extra":true,"goods-item-ump-tags":true,"goods-item-tag-info":true,"goods-price-label":true,"item-extra":true,"buy-button":true}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"./components/hot-words-item/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.json'] = {"component":true,"usingComponents":{"a":"../item/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","b":"../../../../../@vant/weapp/dist/tag/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../goods-layout/index","b":"../goods/components/goods-item-tag-info/index","c":"../goods-layout/components/goods-item-price/index","d":"../../../recommend/components/extra/index","e":"../goods-layout/components/goods-item-extra/index","_":"../../../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true,"goods-item-ump-tags":true}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/category/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/navigator/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/dialog/index","b":"/components/account/user-authorize/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/navigator/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/hot-words/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/hot-words/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/showcase/present-gift/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.json'] = {"component":true,"usingComponents":{"a":"../../common/components/icon/index","b":"../../@vant/weapp/dist/button/index","c":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/web-view-navigator/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/components/zan-contact/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-minor/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx57 || [];
__WXML_GLOBAL__.ops_set.$gwx57=z;
__WXML_GLOBAL__.ops_init.$gwx57=true;
var nv_require=function(){var nnm={"m_./packages/async-minor/components/cart/custom-sku-header-price/index.wxml:util":np_3,"p_./packages/async-minor/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/button/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml']['utils']();

f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs");
f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/async-minor/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/async-minor/@vant/weapp/dist/tag/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/async-minor/components/cart/custom-sku-header-price/index.wxml']={};
f_['./packages/async-minor/components/cart/custom-sku-header-price/index.wxml']['util'] =nv_require("m_./packages/async-minor/components/cart/custom-sku-header-price/index.wxml:util");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_comparePriceString = (function (nv_originPrice,nv_price){return((+nv_originPrice || 0) > (+nv_price || 0))});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx57();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/async-minor/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[10],exports.modules={"1oaI":function(e,t,a){var r=a("eijD"),n=a("1Uvd"),i=a("OPDa"),o=a("STCT"),s=getApp(),c=getApp();t.a=Behavior({data:{state:{isShow:!1}},attached(){this.setIsShow()},methods:{setIsShow(){var e=this;return Object(r.a)(function*(){(yield e.isShowMarketingPage())&&(e.setYZData({"state.isShow":!0}),c.logger&&c.logger.log({et:"view",ei:"component_view",en:"组件曝光",params:{component:"side_ad",banner_id:e.getBannerId()}}))})()},isShowMarketingPage:()=>Object(r.a)(function*(){try{return"1"===(yield s.requestUseCdn({path:o.a.api.isShowMarketingPage})).floating_nav_enable}catch(e){return!1}})(),getBannerId:()=>i.a.getPageSpmTypeId()+"~popup_ad.0~0~"+Object(n.a)(8)}})},"3cdT":function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"c",function(){return n}),a.d(t,"d",function(){return i}),a.d(t,"e",function(){return o}),a.d(t,"a",function(){return s});var r=2,n={ASYNC_SEND:1000030072,BIND_MOBILE:1000030078},i={MONEY:1,DISCOUNT:2,GOODS:3},o={1:"首页",2:"商详页",3:"社区团购",4:"微页面"},s=1},"6SJJ":function(e,t,a){var r=getApp();t.a={getHotWords:()=>r.request({path:"/wscdeco/decorate/search-page/hot-words.json"})}},"9/mx":function(e,t,a){a.d(t,"b",function(){return i}),a.d(t,"a",function(){return o});var r=a("7sy2"),n=getApp(),i=e=>Object(r.e)({path:"/wscuser/levelcenter/api/userLevelDetail.json",data:{type:e}}),o=e=>n.request({path:"/wscuser/level/api/getPlanGiftBag.json",data:{planId:e}})},"91TL":function(e,t,a){a.d(t,"a",function(){return n});var r=getApp(),n=function(e){var{keys:t,popPosition:a}=e;return new Promise(e=>{setTimeout(e,1e3)}).then(()=>r.requestUseCdn({path:"/wscshop/shopad/pop-config-with-keys.json",data:{popPosition:a,queryJson:JSON.stringify({keys:t})}}))}},"9gsa":function(e,t,a){a.d(t,"b",function(){return n}),a.d(t,"a",function(){return i});var r=a("Fcif"),n=e=>new Promise((t,a)=>{wx.request({url:"https://h5.youzan.com/wscshop/weapp/share/feature/time_line_data.json",data:Object(r.a)({},e),success:e=>{var{data:r={},statusCode:n}=e,{code:i,data:o={}}=r;200===n&&0===i||a("err"),t(o)},fail:()=>{a("err")}})}),i=e=>new Promise((t,a)=>{wx.request({url:"https://h5.youzan.com/wscshop/poster/async-feature-screenshot.json",data:Object(r.a)({},e),success:e=>{var{data:r={},statusCode:n}=e,{code:i,data:o={}}=r;200===n&&0===i||a("err"),t(o)},fail:()=>{a("err")}})})},AYYc:function(e,t,a){a.d(t,"a",function(){return n});var r=a("jA1y"),n=e=>Object(r.c)({path:"/wscshop/flow-entrance/info.json",data:e})},D2kW:function(e,t,a){var r=a("v6dD");t.a={statusList(e){var t=[];return e.liveStartAt&&t.push(Object(r.b)(e.liveStartAt.replace(/-/g,"/"),"MM-DD HH:mm")),e.pageView&&t.push(e.pageView+"次观看"),t},priceText(e){if(e.showPriceInfo&&2!==e.sellerType){var t=0;return t=e.buyStatus?e.buyStatus.price:e.price,e.buyStatus&&e.buyStatus.isBought?"已购买":0==t?"免费":"￥ "+(t/100).toFixed(2)}return""}}},Dq5y:function(e,t,a){t.a={statusList(e,t,a){var r=[],n="已包含内容"+e+"个";return e&&r.push(n),!a&&t&&r.push(t+"人已购"),r},priceText:(e,t,a)=>a?e?"已购买":0===t?"免费":t?"￥ "+(t/100).toFixed(2):"":""}},E4In:function(e,t,a){a.d(t,"a",function(){return o}),a.d(t,"b",function(){return s});var r=a("Fcif"),n=a("WNIS"),i=getApp(),o=()=>i.request({path:"/wscuser/ump/api/getCouponCount",data:{kdt_id:i.getKdtId(),status:n.b.Valid}}),s=e=>i.request({path:"/wscuser/ump/api/getCouponList",data:Object(r.a)({kdt_id:i.getKdtId(),status:n.b.Valid,withDetail:!0},e)})},Jcqw:function(e,t,a){a.d(t,"a",function(){return n}),a.d(t,"b",function(){return i});var r=getApp(),n=e=>r.request({path:"/wscdeco/decorate/marketing_page_config.json",data:e}),i=e=>r.request({path:"/wscdeco/decorate/marketing-detail.json",data:e})},Jth9:function(e,t,a){a.d(t,"a",function(){return h});var r=a("DXqK"),n=a("3cdT"),i={SELF:0,ONE:1,TWO:2,THREE:3,FOUR:4,ERR:99},o=e=>e.map(e=>{var{couponId:t,title:a,activityType:i,preferentialMode:o,thresholdCopyWriting:s,dateType:c,fetchId:u,activityTypeGroup:p,validTimeCopywriting:d}=e,{value:l,unit:h}=(e=>{var t,a="";switch(e.preferentialMode){case n.d.MONEY:t=e.value?e.value/100:e.minValue/100+"~"+e.maxValue/100,a="元";break;case n.d.DISCOUNT:t=e.value/10,a="折";break;case n.d.GOODS:t="兑换券";}return{value:t,unit:a}})(e),g=((e,t)=>{var a=String(e).length;return t===n.d.GOODS?22:a<5?28:5===a?22:6===a?18:12})(l,o),f="";return f=c===n.a?Object(r.d)(e.validStartTime,"YYYY.MM.DD")+"-"+Object(r.d)(e.validEndTime,"YYYY.MM.DD"):"领到券"+(0===e.relativeValidTimeBeginInterval?"当":"次")+"日起"+e.relativeValidTimeDuration+"天内有效",{value:l,unit:h,couponId:t,fetchId:u,title:a,activityType:i,condition:s,time:d||f,size:g,activityTypeGroup:p}}),s=e=>e.some(e=>1!==e.preferentialMode),c=e=>{var t=0;return e.forEach(e=>{t+=e.value||e.maxValue}),t/100},u={1000030029:"FETCHED",1000030071:"FETCHED",1000030072:"ASYNC"},p={FETCHED:{title:"你已领过该礼包",btnText:"查看详情"},ASYNC:{title:"送你一个优惠礼包",desc:"请在个人中心优惠券列表查看",btnText:"立即查看"},FAIL:{title:"来晚一步，抢光了"}},d={10007:"新人",10008:"进店"},l=10007,h=(e,t,a)=>{if(a||!e){var r=p[u[a]||"FAIL"];if(r.showType=i.ERR,r.btnText){r.link="/packages/user/coupon/list/index"}return r}var{activityInfo:n,sendImmediatelyCoupons:h,sendAfterPayCoupons:g}=e,{shopName:f,showType:m=i.ONE,imageUrl:v,color:y,appIdentity:b,participateFrequency:T}=n,{title:w,subTitle:I,totalMoney:C}=((e,t,a)=>{var r=e.length,n=t.length,i="",o="",u=0;if(r){var p=s(e);u=p?0:c(e),i=p?"送你"+d[a]+"红包":"送你"+u+"元红包"}if(n){var l="购买消费后"+(r?"再":"")+"送",h=s(t)?""+l+n+"张券":""+l+c(t)+"元";i=r?i:h,o=r?h:""}return{title:i,subTitle:o,totalMoney:u}})(h,g,b),S=o(h),j=o(g),k=m===i.SELF?"background: "+y+";":"",O=S.length||m!==i.THREE?"":"small-title",A=b===l?"新客进店礼包在首次进店时发放，":"老客进店礼包每"+T+"天进店时发放";return{title:w,fetchedCoupons:S,subTitle:I,payCoupons:j,kdtId:t,showType:m,imageUrl:v,color:y,style:k,hasCoupon:!0,titleClass:O,useSelfStyle:m===i.SELF,shopName:f,typeRule:A,totalMoney:C}}},"JxL/":function(e,t,a){var r=a("Fcif");t.a=Behavior({methods:{getCloudLoggerInfo(e,t){void 0===t&&(t={});var a=getCurrentPages();return Object(r.a)({},t,{ad_name:this.getAdNameByType(e),page_url:a[a.length-1].route,img_url:this.getAdImageInfo()})},getAdExtraParams(){},getAdNameByType:e=>({payment_reminders:"催付弹窗",pop_ad:"弹窗广告",check_in:"签到弹窗",enter_shop:"进店有礼弹窗",member_guide:"引导办会员",ump_conference:"活动会场"})[e]}})},LOL7:function(e,t,a){a.d(t,"b",function(){return i}),a.d(t,"a",function(){return o});var r=a("O829"),n=getApp(),i=()=>n.request({path:r.a.api.isShowCollectGift}),o=()=>n.request({path:r.a.api.closeCollectGiftShow})},MQib:function(e,t,a){a.d(t,"a",function(){return r});a("T6h7"),a("jmjq");var r={FREE:1,PAY:2}},O829:function(e,t,a){a.d(t,"a",function(){return r});var r={url:{activityHomePage:"/packages/ump/collect-gift/home/index"},api:{isShowCollectGift:"wscump/collect_gift/is_show_collect_gift.json",closeCollectGiftShow:"/wscump/collect_gift/close_collect_gift_show.json"}}},QY3K:function(e,t,a){a.d(t,"a",function(){return r});a("2wjL");function r(e){void 0===e&&(e={});var{image:t={},alias:a,price:r,title:n}=e,{url:i,width:o,height:s}=t;i&&o&&s&&a&&wx.setStorage({key:"goodsDetail-"+a,data:{image:t,title:n,price:r}})}},RC6s:function(e,t,a){var r=a("a1Mm"),n=a("Xq7Z");t.a=Behavior({properties:{goodsInfo:{type:Object,value:{},observer(){this.computePaidContent()}}},data:{isPaidContent:!1,goodsType:"",mediaIconUrlAndFreeText:["",""]},attached(){this.computePaidContent()},methods:{computePaidContent(){var{goodsInfo:{owlType:e,showPaidContent:t=!1}}=this.data,a=!!e&&t;this.setData({isPaidContent:a,goodsType:a?"知识付费":"",mediaIconUrlAndFreeText:this.computeMediaIconUrlAndFreeText()})},computeMediaIconUrlAndFreeText(){var{goodsInfo:{owlType:e,mediaType:t}}=this.data;if(1===e)return[this.getCdnIconUrl("COLUMN"),""];if(2===e)switch(t){case 1:return[this.getCdnIconUrl("TEXT"),n.d.READ];case 2:return[this.getCdnIconUrl("AUDIO"),n.d.LISTEN];case 3:return[this.getCdnIconUrl("VIDEO"),n.d.WATCH];default:return["",""];}else if(4===e)return[this.getCdnIconUrl("LIVE"),n.d.WATCH];return["",""]},getCdnIconUrl:e=>(n.b[e]||(n.b[e]=Object(r.a)(n.h[e],"!40x40.png")),n.b[e])}})},SBQm:function(e,t,a){a.d(t,"a",function(){return r}),a.d(t,"b",function(){return n}),a.d(t,"c",function(){return i});var r={multi:0,single:1},n={theme:0,custome:1},i={dark:0,light:1}},STCT:function(e,t,a){a.d(t,"a",function(){return r});var r={url:{activityMarketingPage:"/packages/ext-marketing-page/index"},api:{isShowMarketingPage:"/wscdeco/decorate/marketing_page_config.json"}}},XdBP:function(e,t,a){a.d(t,"a",function(){return r});var r={kdtId:{type:Number,required:!0},groupAlias:{type:String,required:!0},hasAuthorized:{type:Boolean,required:!0},scene:{type:String,required:!0},pageQuery:{type:Object,required:!0},hasLevel:{type:Boolean,required:!0}}},Y1sx:function(e,t,a){var r=a("Fcif"),n=a("jA1y");a("a1Mm"),a("taYb"),a("zMoS");var i=!1,o=0,s=getApp(),c="/wsctrade/cartGoodstList.json",u="/wsctrade/cart/updateCartGoodsNum.json",p="/wsctrade/cart/deleteGoods.json",d="/wsctrade/cart/deleteBatchList.json",l="/wsctrade/cart/selectGoods.json",h="/wsctrade/cart/unselectGoods.json",g="/wsctrade/cart/batchSelectGoods.json",f="/wsctrade/cart/batchUnselectGoods.json",m="/wsctrade/cart/selectALLGoods.json",v="/wsctrade/cart/unselectAllGoods.json",y="/wsctrade/cart/reselect-goods.json",b="/wsctrade/order/book.json",T="/wscgoods/detail-api/calculate-price.json";function w(e){var{kdtId:t,goodsId:a,skuId:r,storeId:n,channelId:i,activityId:o,cartId:s=null,activityAlias:c=""}=e,u={cartId:s,kdtId:t,goodsId:a,skuId:r,activityId:o,activityAlias:c};return n>0&&(u.storeId=n),i>0&&(u.channelId=i),u}function I(e,t,a){void 0===a&&(a="POST");var r={};return i&&(r={skipKdtId:!0,skipShopInfo:!0}),Object(n.c)({path:e,data:t,method:a,config:r})}function C(e){return I(T,e)}var S,j,k,O=(S=e=>C(e),j=300,k=null,function(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return new Promise((e,a)=>{var r=this;clearTimeout(k),k=setTimeout(()=>{S.apply(r,t).then(t=>{e(t)}).catch(e=>{a(e)})},j)})});t.a={fetchCartList:function(e){var{cartGroupId:t}=e,a={store_id:s.getOfflineId()||0,supportReviveGroup:!0};return i&&(a.cart_type="all"),o>0&&(a.channelId=o),t&&(a.groupId=t),I(c,a,"GET")},updateCartItem:function(e){var{num:t}=e;return I(u,Object(r.a)({},w(e),{num:t}))},deleteCartItem:function(e){return I(p,w(e))},deleteCartBatch:function(e){var t=e.map(e=>w(e));return I(d,{ids:t})},postBookKey:function(e){return I(b,e)},checkItem:function(e,t){var a=w(t);return I(e?l:h,a)},checkBatch:function(e,t){var a={goodsList:(t||[]).map(e=>w(e))};return I(e?g:f,a)},groupCheckAll:function(e,t){o>0&&(a.channelId=o);var a={goodsList:(t||[]).map(e=>w(e))};return I(e?g:f,a)},checkAll:function(e,t){return o>0&&(t.channelId=o),I(e?m:v,t)},bill:function(e){return Object(n.b)({api:"youzan.trade.bill.goods.url/3.0.0/get",data:e})},reselectGoods:function(e){return I(y,Object(r.a)({},w(e),{messages:e.messages,propertyIds:e.propertyIds,extraAttribute:e.extraAttribute}))},calculatePrice:C,handleAsyncPropPriceApiDebounce:O}},ZjUY:function(e,t,a){a.d(t,"c",function(){return g}),a.d(t,"a",function(){return f}),a.d(t,"b",function(){return T});var r=a("Fcif"),n=a("+I+c"),i=a("WNIS"),o=a("v6dD"),s=1,c=2,u=31,p=32,d=33,l={1:"一",2:"二",3:"三",4:"四",5:"五",6:"六",7:"日"};var h=["planType","couponList","effectiveTime","isFree","pointDiscount","pointRate","point","isMemberPrice"],g=e=>{var{planType:t,couponList:a,effectiveTime:g,isFree:f,pointDiscount:m,pointRate:v,point:y,isMemberPrice:b}=e,T=Object(n.a)(e,h),w=((e,t,a,r,n)=>{var i=[];return t&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FtX6bRYCOkvCMdDSjueHMe0CLlBc.png",facadeShowName:t/10+"折"}),n&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2021/04/15/FoD3JBAijPl-8DfIigvRI8VBF9Ej.png",facadeShowName:"会员价"}),e&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/Fvv48DyEPCkmXxSCmcIHmVBLN7-N.png",facadeShowName:"包邮"}),a&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FknvorIIUp83mx0fRBmDjJ4alLqv.png",facadeShowName:a/10+"倍积分"}),r&&i.push({icon:"https://img01.yzcdn.cn/upload_files/2020/08/12/FjLAxv1hsUpNRu_Hp9cj7xjPfbXi.png",facadeShowName:"送"+r+"积分"}),i})(f,m,v,y,b),I=function(e,t){return t===i.i.Birthday?e.termType===u?"生日当天":e.termType===p?"生日当周":"生日当月":e.termType===d?Array.isArray(e.cycleMonthDays)?"每月 "+(e.cycleMonthDays||[]).map(e=>e+"日").join("、"):"每月 "+e.cycleBegin+"日 - "+e.cycleEnd+"日":e.termType===p?"每周 "+(null==e||null==(a=e.cycleWeekDays)?void 0:a.map(e=>"周"+l[e]).join("、")):e.termType===u?"每天 "+e.cycleBegin+" - "+e.cycleEnd:e.termType===c?Object(o.b)(null==e?void 0:e.termBeginAt,"MM月DD日")+" - "+Object(o.b)(null==e?void 0:e.termEndAt,"MM月DD日"):e.termType===s?"长期有效":void 0;var a}(g,t);return Object(r.a)({coupons:a,benefitList:w,planEffectiveTime:I,planType:t},T)},f=e=>{switch(e){case i.i.Birthday:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/d3f9d3c42be9ded24108766e784f5cbf.png",popBackgroundTranslate:"4px",popBackgroundHeight:"76px",popVipMaskTop:"80px"};case i.i.MemberDay:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/447a17e7d98639ac88ecfa6301046902.png",popBackgroundTranslate:"32px",popBackgroundHeight:"125px",popVipMaskTop:"129px"};case i.i.Festival:return{popBackgroundSrc:"https://b.yzcdn.cn/public_files/d6b1f2cfee98bbccb04d8c5c7ef716af.png",popBackgroundTranslate:"29px",popBackgroundHeight:"112px",popVipMaskTop:"119px"};default:return"";}},m="home/dashboard",v="feature",y="levelcenter",b="other",T=function(e,t){return void 0===t&&(t={}),e.includes(m)?m:e.includes(v)?t.alias||v:e.includes(y)?y:b}},asq2:function(e,t,a){t.a=Behavior({methods:{closePopContent(){this.setYZData({visible:!1})},onClickClose(){this.closePopContent(),this.triggerEvent("close-pop",{currentShow:!1,image_url:this.getAdImageInfo(),isRealClose:!0})},onOtherClose(e){void 0===e&&(e=!1),this.closePopContent(),this.triggerEvent("close-pop",{isRealClose:e})}}})},ayAB:function(e,t,a){a.d(t,"b",function(){return i}),a.d(t,"a",function(){return o});var r=a("3cdT"),n=getApp(),i=e=>n.request({path:"/wscump/visit-gift/join.json",data:{channel:r.b,source:e},method:"POST"}),o=e=>n.request({path:"/wscump/coupon/coupon_use_redirect.json",data:e})},"c6+E":function(e,t,a){a.d(t,"a",function(){return r}),a.d(t,"b",function(){return n});var r={Free:1,Pay:2},n={UNKNOWN:"unknown",SUCCESS:"success",THRESHOLD:"threshold"}},cgm0:function(e,t,a){var r=a("LOL7");t.a=Behavior({data:{state:{isShow:!1}},attached(){Object(r.b)().then(e=>{var{value:t}=e;return this.setYZData({"state.isShow":t})})}})},flXC:function(e,t,a){t.a=Behavior({properties:{pageData:{type:Object,value:{}}}})},gUUB:function(e,t,a){a.d(t,"a",function(){return r});var r=Behavior({methods:{touchStart(e){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0,this.startX=e.touches[0].clientX,this.startY=e.touches[0].clientY},touchMove(e){var t=e.touches[0];this.deltaX=t.clientX-this.startX,this.deltaY=t.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.offsetX>this.offsetY?"horizontal":this.offsetX<this.offsetY?"vertical":""}}})},iBvy:function(e,t,a){t.a=Behavior({properties:{linkType:{type:Number,value:"link"},appId:String,path:String,itemInfo:{type:Object,value:{}},im:{type:Object,value:{}},useShortLink:{type:Number,value:0},shortLink:{type:String,value:""}}})},lDC5:function(e,t,a){var r=5,n=6;t.a={subtitle(e,t){var a=e.summary||"",r=e.columnTitle||"";return t?r:a},statusList(e,t,a){var r=[e.publishAt],n=e.pageView+"次"+a;return!t&&e.pageView&&r.push(n),r},priceText(e,t,a){if(2!==e.sellerType){var r="￥"+(e.price/100).toFixed(2);return["已购买","免费试"+a,r,"","会员免费",r,r,"免费",""][t]}return""},priceTextClass:e=>e?"":"text-red",priceTagText:(e,t)=>t===r?"会员价":t===n?e.groupOnNum+"人团购价":"",contentUrl:e=>"/packages/paidcontent/content/index?alias="+e.alias,thumbnailUrl:e=>(e.picture||{}).cover||"",icon:e=>["","https://img01.yzcdn.cn/weapp/paidcontent/doc.png","https://img01.yzcdn.cn/weapp/paidcontent/music.png","https://img01.yzcdn.cn/weapp/paidcontent/video.png"][e.mediaType||0]}},lGl3:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"b",function(){return o});var r=a("eijD"),n=getApp(),i=function(){var e=Object(r.a)(function*(e){var{extraParams:t}=e;return n.request({path:"/retail/scrm/api/behaviorReport.json",data:{scene:"member_repurchase_coupon",extraParams:t},method:"POST"})});return function(t){return e.apply(this,arguments)}}(),o=function(){var e=Object(r.a)(function*(){return n.request({path:"/retail/scrm/api/getUserCouponTips.json",method:"GET"})});return function(){return e.apply(this,arguments)}}()},mvTU:function(e,t,a){t.a=Behavior({properties:{appId:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},showTitle:{type:Boolean,value:!0},showSubTitle:Boolean,showPrice:{type:Boolean,value:!0},showBuyButton:{type:Boolean,value:!0},buyButtonType:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,imageRatio:Number,imageFillStyle:{type:Number,value:2},buttonText:String,extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:1},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean},methods:{setLoadStatus(e){this.selectComponent("#cap-goods-layout").setSwipeStatus(e)},handleGoodsBuyClick(e){this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){this.triggerEvent("item-click",e.detail)},handleLoadMore(){this.triggerEvent("load-more")}}})},oePL:function(e,t,a){var r=a("9KEa"),{platform:n}=Object(r.b)(),i=4,o=5;t.a={subtitle(e,t){var a=e.lastUpdatedInfo||{},r=e.summary||"";return t&&a&&a.lastUpdatedTitle?a.publishAt+"更新："+a.lastUpdatedTitle:r},statusList(e,t){var a=[],r=(e.isUpdate?"已更新":"共")+e.contentsCount+"期";e.contentsCount&&a.push(r);var i=e.subscriptionsCount+("ios"===n?"人订阅":"人已购");return!t&&e.subscriptionsCount&&a.push(i),a},priceText(e,t){var a="￥"+(e.price/100).toFixed(2);return["已购买","免费",a,"会员免费",a,a,""][t]},priceTagText:(e,t)=>t===i?"会员价":t===o?e.groupOnNum+"人团购价":"",columnUrl:e=>"/packages/paidcontent/column/index?alias="+e.alias,thumbnailUrl:e=>e.cover||""}},pQaC:function(e,t,a){a.d(t,"b",function(){return n}),a.d(t,"a",function(){return i});var r=getApp(),n=e=>{var t=Date.now();return r.request({path:"/wscshop/shopad/current-ad.json",data:{popPosition:e,noCacheFlag:t}})},i=e=>{var t=Date.now();return r.request({path:"/wscshop/shopad/close.json",data:{adId:e,noCacheFlag:t}})}},rGNL:function(e,t,a){var r=a("XCh3"),n=a("2wjL"),i=getApp();t.a=Behavior({methods:{traggerLogger(e,t,a){var{info:n,componentName:o="",bizName:s=""}=this.data,{linkOpt:{source:c=""}={}}=n,u=i.getKdtId();Object(r.a)({et:e,ei:t,en:a,params:{biz_name:s,from_source:c+"_"+u,component:o}})},handelClick(){var{linkOpt:{path:e="",source:t=""}={}}=this.data.info,a=i.getKdtId();if(e){this.traggerClickLogger&&this.traggerClickLogger();var r=n.a.add(e,{from_source:t+"_"+a,kdt_id:a});wx.navigateToMiniProgram({appId:"wxf1fdc416d4ced1b3",path:r})}}}})},u55p:function(e,t,a){var r=a("6i0Q");t.a=Behavior({data:{themeColor:""},attached(){this.getThemeColor("general")},methods:{getThemeColor(e){r.a.getThemeColor(e).then(e=>{this.setData({themeColor:e})})}}})},wIGu:function(e,t,a){a.d(t,"c",function(){return i}),a.d(t,"b",function(){return o}),a.d(t,"a",function(){return s});a("c6+E");var r=getApp(),n=function(e){return void 0===e&&(e={}),e.data=e.data||{},e.data.timeStamp=e.data.timeStamp||Date.now(),r.request(e)},i=()=>n({path:"/wscuser/level/api/guide/homePageShowGuide.json"}),o=()=>n({path:"/wscuser/level/api/getLevelGiftBag.json"});function s(){return r.request({path:"/wscuser/level/api/checkMemRegistrationState.json"})}}};
},{isPage:false,isComponent:false,currentFile:'packages/async-minor/c.js'});$gwx57_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_0 || [];
function gz$gwx57_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_0=true;
var x=['./packages/async-minor/@vant/weapp/dist/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_0_1()
var oB=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,26,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
else{xC.wxVkey=2
var cF=_v()
_(xC,cF)
if(_oz(z,33,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(cF,hG)
}
var oH=_n('slot')
_(xC,oH)
cF.wxXCkey=1
cF.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.wxml'] = [$gwx57_XC_0, './packages/async-minor/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/button/index.wxml'] = $gwx57_XC_0( './packages/async-minor/@vant/weapp/dist/button/index.wxml' );
	;__wxRoute = "packages/async-minor/@vant/weapp/dist/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/@vant/weapp/dist/button/index.js";define("packages/async-minor/@vant/weapp/dist/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/@vant/weapp/dist/button/index.js'});require("packages/async-minor/@vant/weapp/dist/button/index.js");$gwx57_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_1 || [];
function gz$gwx57_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_1=true;
var x=['./packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_1_1()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
}
var lK=_n('slot')
_(r,lK)
oJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'] = [$gwx57_XC_1, './packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell-group/index.wxml'] = $gwx57_XC_1( './packages/async-minor/@vant/weapp/dist/cell-group/index.wxml' );
	;__wxRoute = "packages/async-minor/@vant/weapp/dist/cell-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/@vant/weapp/dist/cell-group/index.js";define("packages/async-minor/@vant/weapp/dist/cell-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vvoZ",Object.assign({},require("~/v.js").modules,{vvoZ:function(e,r,o){o.r(r);var t=o("py6f");Object(t.a)({props:{title:String,border:{type:Boolean,value:!0},inset:Boolean}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/@vant/weapp/dist/cell-group/index.js'});require("packages/async-minor/@vant/weapp/dist/cell-group/index.js");$gwx57_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_2 || [];
function gz$gwx57_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_2=true;
var x=['./packages/async-minor/@vant/weapp/dist/cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_2_1()
var tM=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,5,e,s,gg)){eN.wxVkey=1
var oP=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(eN,oP)
}
else{eN.wxVkey=2
var xQ=_n('slot')
_rz(z,xQ,'name',10,e,s,gg)
_(eN,xQ)
}
var oR=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,13,e,s,gg)){fS.wxVkey=1
}
else{fS.wxVkey=2
var hU=_n('slot')
_rz(z,hU,'name',15,e,s,gg)
_(fS,hU)
}
var cT=_v()
_(oR,cT)
if(_oz(z,16,e,s,gg)){cT.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',17,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,18,e,s,gg)){cW.wxVkey=1
var oX=_n('slot')
_rz(z,oX,'name',19,e,s,gg)
_(cW,oX)
}
else if(_oz(z,20,e,s,gg)){cW.wxVkey=2
}
cW.wxXCkey=1
_(cT,oV)
}
fS.wxXCkey=1
cT.wxXCkey=1
_(tM,oR)
var lY=_n('view')
_rz(z,lY,'class',21,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,22,e,s,gg)){aZ.wxVkey=1
}
else{aZ.wxVkey=2
var t1=_n('slot')
_(aZ,t1)
}
aZ.wxXCkey=1
_(tM,lY)
var bO=_v()
_(tM,bO)
if(_oz(z,24,e,s,gg)){bO.wxVkey=1
var e2=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(bO,e2)
}
else{bO.wxVkey=2
var b3=_n('slot')
_rz(z,b3,'name',29,e,s,gg)
_(bO,b3)
}
var o4=_n('slot')
_rz(z,o4,'name',30,e,s,gg)
_(tM,o4)
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.wxml'] = [$gwx57_XC_2, './packages/async-minor/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/cell/index.wxml'] = $gwx57_XC_2( './packages/async-minor/@vant/weapp/dist/cell/index.wxml' );
	;__wxRoute = "packages/async-minor/@vant/weapp/dist/cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/@vant/weapp/dist/cell/index.js";define("packages/async-minor/@vant/weapp/dist/cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/@vant/weapp/dist/cell/index.js'});require("packages/async-minor/@vant/weapp/dist/cell/index.js");$gwx57_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_3 || [];
function gz$gwx57_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_3=true;
var x=['./packages/async-minor/@vant/weapp/dist/tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_3_1()
var o6=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var c8=_n('slot')
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
var h9=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(f7,h9)
}
f7.wxXCkey=1
f7.wxXCkey=3
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.wxml'] = [$gwx57_XC_3, './packages/async-minor/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/async-minor/@vant/weapp/dist/tag/index.wxml'] = $gwx57_XC_3( './packages/async-minor/@vant/weapp/dist/tag/index.wxml' );
	;__wxRoute = "packages/async-minor/@vant/weapp/dist/tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/@vant/weapp/dist/tag/index.js";define("packages/async-minor/@vant/weapp/dist/tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/@vant/weapp/dist/tag/index.js'});require("packages/async-minor/@vant/weapp/dist/tag/index.js");$gwx57_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_4 || [];
function gz$gwx57_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_4=true;
var x=['./packages/async-minor/common/components/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/icon/index.wxml'] = [$gwx57_XC_4, './packages/async-minor/common/components/icon/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/icon/index.wxml'] = $gwx57_XC_4( './packages/async-minor/common/components/icon/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/icon/index.js";define("packages/async-minor/common/components/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wJ3l",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{wJ3l:function(e,r,s){s.r(r);var t=s("u8kV");Object(t.c)({externalClasses:["custom-class"],properties:{name:{type:String,value:""}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/icon/index.js'});require("packages/async-minor/common/components/icon/index.js");$gwx57_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_5 || [];
function gz$gwx57_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'viewOrderHandle'])
Z([3,'multi-goods'])
Z([3,'arrow-icon'])
Z([3,'arrow'])
Z([3,'10px'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_5=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_5_1()
var oBB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lCB=_mz(z,'a',['class',2,'name',1,'size',2],[],e,s,gg)
_(oBB,lCB)
_(r,oBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'] = [$gwx57_XC_5, './packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml'] = $gwx57_XC_5( './packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/8D2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/8D2":function(e,r,a){a.r(r);var s=a("GFa9");Component({properties:{goods:{type:Array,value:[],observer(e){this.goodsSliceHandle(e)}},payPrice:{type:String,value:"",observer(e){this.payPriceHandle(e)}},orderPath:{type:String,value:""}},data:{yuan:"",fen:"",showgoods:[]},methods:{payPriceHandle(e){var r=e.split(".");this.setData({yuan:r&&r[0],fen:r&&r[1]})},goodsSliceHandle(e){var r=e.slice(0,4);this.setData({showgoods:r})},viewOrderHandle(){s.a.navigate({url:this.data.orderPath})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/multi-goods/index.js");$gwx57_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_6 || [];
function gz$gwx57_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-bg'])
Z([3,'payHandle'])
Z([3,'main-text'])
Z([3,'pay-immediately-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_6=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_6_1()
var tEB=_mz(z,'a',['bg',0,'bindtap',1,'color',1,'customClass',2],[],e,s,gg)
_(r,tEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'] = [$gwx57_XC_6, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml'] = $gwx57_XC_6( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("y8s1",{y8s1:function(e,t){Component({properties:{},methods:{payHandle(){this.triggerEvent("btnevent","pay")},laterHandle(){this.triggerEvent("btnevent","close")}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-btns/index.js");$gwx57_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_7 || [];
function gz$gwx57_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tpl'])
Z([[7],[3,'tplsArr']])
Z([3,'index'])
Z([[6],[[7],[3,'tpl']],[3,'color']])
Z([[6],[[7],[3,'tpl']],[3,'classname']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_7=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_7_1()
var bGB=_v()
_(r,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_mz(z,'a',['color',3,'customClass',1],[],oJB,xIB,gg)
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=4
_2z(z,1,oHB,e,s,gg,bGB,'tpl','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = [$gwx57_XC_7, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml'] = $gwx57_XC_7( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("qvsh",Object.assign({},require("~/v.js").modules,{qvsh:function(e,t,i){i.r(t);var s=i("DXqK");Component({properties:{tip:{type:Object,observer(e){this.showTip(e)}}},data:{expireTime:0,tplsArr:[],remainTime:""},attached(){},created(){this.count=0,this.tid=null},methods:{showTip(e){var t=e.template.split(/(\${\S*})/),i=this.tplsHandle(e,t);this.setData({tplsArr:i,expireTime:e.expireTime}),this.timeRunner()},tplsHandle(e,t){var i=[];return t.forEach((t,s)=>{if(t.indexOf("field")>-1){var r=t.match(/\${(\S*)}/)[1];i.push({color:"general",value:e[r],classname:"general",index:s})}else t.indexOf("expireTime")>-1?i.push({type:"countdown",color:"general",value:"",classname:"countdown",index:s}):i.push({color:"",value:t,classname:"",index:s})}),i},timeRunner(){clearTimeout(this.tid);var e=this.data.expireTime-Date.now();if(e<=0&&this.count>0)return this.count=0,void this.triggerEvent("btnevent","close");this.count+=1;var t=Object(s.c)(e).strData;t.day=+t.day,t.milliseconds="0"+t.hundredMilliseconds;var i=t.hour+":"+t.minute+":"+t.second;t.day&&(i=t.day+"天 "+i),this.setData({remainTime:i});var r=1e3;t.day||(r=50),this.tid=setTimeout(this.timeRunner.bind(this),r)}},detached(){clearTimeout(this.tid),this.tid=null}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-desc/index.js");$gwx57_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_8 || [];
function gz$gwx57_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'evaluate'])
Z([[7],[3,'evaluateList']])
Z([3,'main-bg'])
Z([3,'evaluation-theme'])
Z([3,'0.1'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_8=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_8_1()
var cOB=_v()
_(r,cOB)
var oPB=function(aRB,lQB,tSB,gg){
var bUB=_mz(z,'a',['bg',2,'customClass',1,'opacity',2],[],aRB,lQB,gg)
_(tSB,bUB)
return tSB
}
cOB.wxXCkey=4
_2z(z,1,oPB,e,s,gg,cOB,'evaluate','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'] = [$gwx57_XC_8, './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml'] = $gwx57_XC_8( './packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("q+d8",{"q+d8":function(r,e){Component({properties:{evaluateList:{type:Array,value:[]}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/prompt-evaluation/index.js");$gwx57_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_9 || [];
function gz$gwx57_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'viewOrderHandle'])
Z([3,'order-pay-prompt-popup-goods'])
Z([[7],[3,'service']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_9=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_9_1()
var xWB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'] = [$gwx57_XC_9, './packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml'] = $gwx57_XC_9( './packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xiVs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xiVs:function(e,r,a){a.r(r);var s=a("GFa9");Component({properties:{goods:{type:Array,value:[],observer(e){this.singleItemHandle(e)}},payPrice:{type:String,value:"",observer(e){this.payPriceHandle(e)}},orderPath:{type:String,value:""}},data:{imgUrl:"",goodsName:"",service:"",yuan:"",fen:""},attached(){},methods:{singleItemHandle(e){this.setData({imgUrl:e&&e[0].imgUrl,goodsName:e&&e[0].goodsName,service:e&&e[0].service})},payPriceHandle(e){var r=e.split(".");this.setData({yuan:r&&r[0],fen:r&&r[1]})},viewOrderHandle(){s.a.navigate({url:this.data.orderPath})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/components/single-goods/index.js");$gwx57_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_10 || [];
function gz$gwx57_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'order-pay-prompt-popup'])
Z([[7],[3,'open']])
Z([1,299])
Z([3,'order-pay-prompt-popup-container'])
Z([3,'timeEndHandle'])
Z([[6],[[7],[3,'orderInfo']],[3,'descTemplate']])
Z([[6],[[7],[3,'orderInfo']],[3,'evaluateList']])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'orderInfo']],[3,'goods']])
Z([[7],[3,'orderPath']])
Z([[6],[[7],[3,'orderInfo']],[3,'payPrice']])
Z([[2,'>'],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'btnEventHandle'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_10=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_10_1()
var cZB=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',4,e,s,gg)
var o4B=_mz(z,'c',['bindbtnevent',5,'tip',1],[],e,s,gg)
_(h1B,o4B)
var l5B=_n('e')
_rz(z,l5B,'evaluateList',7,e,s,gg)
_(h1B,l5B)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
var a6B=_mz(z,'d',['goods',9,'orderPath',1,'payPrice',2],[],e,s,gg)
_(o2B,a6B)
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,12,e,s,gg)){c3B.wxVkey=1
var t7B=_mz(z,'f',['goods',13,'orderPath',1,'payPrice',2],[],e,s,gg)
_(c3B,t7B)
}
var e8B=_n('b')
_rz(z,e8B,'bindbtnevent',16,e,s,gg)
_(h1B,e8B)
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
c3B.wxXCkey=3
_(cZB,h1B)
_(r,cZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = [$gwx57_XC_10, './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = $gwx57_XC_10( './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/order-pay-prompt-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/order-pay-prompt-popup/index.js";define("packages/async-minor/common/components/order-pay-prompt-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8QGs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8QGs":function(e,a,r){r.r(a);var o=r("Fcif"),t=r("eijD"),p=getApp(),d=r("xyw3"),n=r("GFa9"),s=r("8B9M"),i=r("1Uvd"),c=r("Yfvy"),l=r("OPDa"),u=r("2wjL");function g(e){return void 0===e&&(e=0),l.a.getPageSpmTypeId()+"~pending_payment_popup~"+(e+1)+"~"+Object(i.a)(8)}function h(){var e=getCurrentPages();return{ad_name:"催付弹窗",page_url:e[e.length-1].route}}wx.onAppHide(()=>{wx.removeStorageSync("order-pay-prompt-popup")}),Component({properties:{source:{type:String,value:"ITEM_DETAIL"}},data:{open:!1,orderInfo:{},abTraceId:null,orderPath:""},attached(){wx.getStorageSync("order-pay-prompt-popup")?this.triggerEvent("close-pop"):this._batchPayPromptReceive()},methods:{_batchPayPromptReceive(){return(e={source:this.data.source},p.request({data:e,method:"GET",path:"/wsctrade/order/pay-prompt-receive.json"})).then(e=>{if(e){if(e.popup){e.payPrice=Object(d.a)(e.payPrice).toYuan();var a="/packages/order/index?orderNo="+e.orderNo+"&banner_id="+g();this.setData({orderInfo:e,open:e.popup,abTraceId:e.abTraceId,orderPath:a}),wx.setStorageSync("order-pay-prompt-popup",!0),this.logHandle(this.exposureLog())}else e.abTraceId?(this.setData({orderInfo:e,abTraceId:e.abTraceId}),wx.setStorageSync("order-pay-prompt-popup",!0),this.triggerEvent("close-pop"),this.logHandle(this.exposureLog())):this.triggerEvent("close-pop");}else this.triggerEvent("close-pop")}).catch(()=>{this.triggerEvent("close-pop")});var e},timeEndHandle(e){"close"===e.detail&&(this.setData({open:!1}),this.triggerEvent("close-pop",{isRealClose:!0}))},handleLevelGoodsUrl(){var e,{goods:a=[]}=this.data.orderInfo||{},{kdtId:r,goodsId:o,skuId:t,payGradeCard:d=!1}=a[0]||[];return!1===d?"":(e={kdtId:r,goodsId:o},p.request({data:e,method:"GET",path:"/wsctrade/scrm/level.json"})).then(e=>{var{autoRenew:a,levelAlias:o,levelGoods:p={}}=e,{skuList:d}=p,n=d.find(e=>e.goodsSkuId==t),{goodsSkuType:s}=n||[];if(a&&2==s){var i=u.a.add("https://cashier.youzan.com/pay/wscuser_paylevel",{kdt_id:r,alias:o,banner_id:g()});return"/pages/common/webview-page/index?src="+encodeURIComponent(i)}return""})},btnEventHandle(e){var a=this;return Object(t.a)(function*(){if("pay"===e.detail){var r="";return""==(r=yield a.handleLevelGoodsUrl())&&(r=a.data.orderPath),a.logHandle(a.payLog()),void n.a.navigate({url:r})}a.setData({open:!1}),a.logHandle(a.abandonLog()),a.triggerEvent("close-pop",{isRealClose:!0})})()},exposureLog(){var e=Object(c.b)("shop_ad_pop",Object(o.a)({},h()));return{et:"view",ei:"component_view",en:"组件曝光",params:Object(o.a)({banner_id:g(),order_no:this.data.orderInfo.orderNo||"",popup_type:this.data.orderInfo.descTemplate?this.data.orderInfo.descTemplate.popupType:"",component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},payLog(){var e=Object(c.b)("shop_ad_pop",Object(o.a)({},h()));return{et:"click",ei:"pay_click",en:"去支付点击",params:Object(o.a)({banner_id:g(),order_no:this.data.orderInfo.orderNo,popup_type:this.data.orderInfo.descTemplate.popupType,component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},abandonLog(){var e=Object(c.b)("shop_ad_pop",Object(o.a)({},h()));return{et:"click",ei:"temporarily_abandon_click",en:"点击暂时放弃",params:Object(o.a)({banner_id:g(),order_no:this.data.orderInfo.orderNo,popup_type:this.data.orderInfo.descTemplate.popupType,component:"pending_payment_popup",abTraceId:this.data.abTraceId||null},e)}},logHandle(e){var a=Object(s.a)();a.logger&&a.logger.log(e)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/order-pay-prompt-popup/index.js'});require("packages/async-minor/common/components/order-pay-prompt-popup/index.js");$gwx57_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_11 || [];
function gz$gwx57_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_11=true;
var x=['./packages/async-minor/common/components/theme-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_11_1()
var o0B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oBC=_n('slot')
_(o0B,oBC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,2,e,s,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
_(r,o0B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/theme-view/index.wxml'] = [$gwx57_XC_11, './packages/async-minor/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/theme-view/index.wxml'] = $gwx57_XC_11( './packages/async-minor/common/components/theme-view/index.wxml' );
	;__wxRoute = "packages/async-minor/common/components/theme-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/common/components/theme-view/index.js";define("packages/async-minor/common/components/theme-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/common/components/theme-view/index.js'});require("packages/async-minor/common/components/theme-view/index.js");$gwx57_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_12 || [];
function gz$gwx57_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_12=true;
var x=['./packages/async-minor/components/account/simple-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_12_1()
var cDC=_n('slot')
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/account/simple-popup/index.wxml'] = [$gwx57_XC_12, './packages/async-minor/components/account/simple-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/account/simple-popup/index.wxml'] = $gwx57_XC_12( './packages/async-minor/components/account/simple-popup/index.wxml' );
	;__wxRoute = "packages/async-minor/components/account/simple-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/account/simple-popup/index.js";define("packages/async-minor/components/account/simple-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("Q2xU",{Q2xU:function(t,e){Component({properties:{show:{type:Boolean,default:!1},customPopupStyle:{type:String,default:""},customOverlayStyle:{type:String,default:""},customContainerStyle:{type:String,default:""}},data:{containerClass:"popup-visible-false",contentClass:"content-visible-false"},observers:{show(t){if(t)return this.setData({containerClass:"popup-visible-true"}),setTimeout(()=>{this.setData({contentClass:"content-visible-true"})},20);this.setData({contentClass:"content-visible-false"})}},methods:{handleClose(){this.triggerEvent("close")},handleOverlayTransionEnd(){this.properties.show||this.setData({containerClass:"popup-visible-false"})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/account/simple-popup/index.js'});require("packages/async-minor/components/account/simple-popup/index.js");$gwx57_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_13 || [];
function gz$gwx57_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'showListIcon']],[[7],[3,'showGotoCardIcon']]])
Z([3,'navigateToSalesPage'])
Z([3,'onChange'])
Z([a,[3,'bi-list-icon '],[[2,'?:'],[[7],[3,'showGotoCardIcon']],[1,'bi-list-icon__return'],[1,'']]])
Z([3,'vertical'])
Z([[7],[3,'y']])
Z([[7],[3,'showListIcon']])
Z([[7],[3,'showGotoCardIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_13=true;
var x=['./packages/async-minor/components/bi-list-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_13_1()
var oFC=_v()
_(r,oFC)
if(_oz(z,0,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'movable-view',['bind:tap',1,'bindchange',1,'class',2,'direction',3,'y',4],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,6,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,7,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(oFC,cGC)
}
oFC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = [$gwx57_XC_13, './packages/async-minor/components/bi-list-icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/bi-list-icon/index.wxml'] = $gwx57_XC_13( './packages/async-minor/components/bi-list-icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/bi-list-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/bi-list-icon/index.js";define("packages/async-minor/components/bi-list-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("yQT8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"01ar":function(a,s,e){var t=e("aOlM");s.a=t.a},yQT8:function(a,s,e){e.r(s);var t=e("rqVN"),o=e("01ar"),r=getApp();Object(t.b)({data:{showGotoCardIcon:!1,showListIcon:!1,y:20},pageLifetimes:{show(){var a=r.globalData.bi_card_sales,s=r.globalData.bi_list_icon_posY||20,e=getCurrentPages(),t=e[e.length-1].route,o="packages/retail/extra/sales/bi-card/index"===t,i=!o&&!!a&&"packages/retail/chat/index"!==t&&"packages/business-card/auth/index"!==t;(o||i)&&this.setYZData({y:s}),this.setYZData({showListIcon:o,showGotoCardIcon:i})},hide(){var{showListIcon:a,showGotoCardIcon:s}=this.data;(a||s)&&this.setYZData({showListIcon:!1,showGotoCardIcon:!1})}},methods:{navigateToSalesPage(){var a="new_bi_card"===r.globalData.bi_card_sales_from?"/packages/business-card/detail/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source:"/packages/retail/extra/sales/bi-card/index?from_params="+r.globalData.from_params+"&from_source="+r.globalData.from_source;wx.navigateTo({url:this.data.showListIcon?"/packages/retail/extra/sales/bi-list/index":a})},onChange:Object(o.a)(a=>{var{detail:{y:s}}=a;r.globalData.bi_list_icon_posY=s},100)}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/bi-list-icon/index.js'});require("packages/async-minor/components/bi-list-icon/index.js");$gwx57_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_14 || [];
function gz$gwx57_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sc-sku-price__show'])
Z([[7],[3,'themeGeneral']])
Z([[12],[[6],[[7],[3,'util']],[3,'comparePriceString']],[[5],[[5],[[7],[3,'originPrice']]],[[7],[3,'price']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_14=true;
var x=['./packages/async-minor/components/cart/custom-sku-header-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_14_1()
var tKC=_mz(z,'a',['class',0,'color',1],[],e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,2,e,s,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.wxml'] = [$gwx57_XC_14, './packages/async-minor/components/cart/custom-sku-header-price/index.wxml'];else __wxAppCode__['packages/async-minor/components/cart/custom-sku-header-price/index.wxml'] = $gwx57_XC_14( './packages/async-minor/components/cart/custom-sku-header-price/index.wxml' );
	;__wxRoute = "packages/async-minor/components/cart/custom-sku-header-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/cart/custom-sku-header-price/index.js";define("packages/async-minor/components/cart/custom-sku-header-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8ASt",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"8ASt":function(e,r,t){t.r(r);var i=t("u8kV"),s=t("6i0Q"),c=t("taYb"),a=t("Y1sx"),o=t("zMoS");function n(e){return"number"==typeof e?Number(e/100).toFixed(2):e}Object(i.c)({properties:{goods:{type:Object},sku:{type:Object,observer:"setPrice"},selectedSkuComb:{type:Object,observer:"setPrice"},extraData:{type:Object,observer:"setPrice"}},data:{themeGeneral:"",price:"",originPrice:""},ready(){s.a.getThemeColor("general").then(e=>{this.setYZData({themeGeneral:e})})},methods:{onAsyncPropPrice(e){var{goods:r}=this.data;a.a.handleAsyncPropPriceApiDebounce({itemId:r.goodsId,kdtId:r.kdtId,skuId:e.id,itemSalePropList:JSON.stringify(c.a.toCamelCase(e.properties||[])),activity:"{}"}).then(e=>{var r=Object(o.a)(e,"umpTotalPrice",0),t=Object(o.a)(e,"totalPrice",0);this.setYZData({price:n(r),originPrice:n(t)})})},setPrice(){var{sku:e,selectedSkuComb:r,extraData:t}=this.properties;if(t&&t.asyncPropPrice&&r)this.onAsyncPropPrice(r);else if(e){var{price:i="",originPrice:s=""}=e;if(r){var{price:c,originPrice:a,oldPrice:o}=r;c&&(i=n(c)),(a||o)&&(s=n(a||o))}this.setYZData({price:i,originPrice:s})}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/cart/custom-sku-header-price/index.js'});require("packages/async-minor/components/cart/custom-sku-header-price/index.js");$gwx57_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_15 || [];
function gz$gwx57_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-icon'])
Z([3,'icon-collect-gift-share-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_15=true;
var x=['./packages/async-minor/components/collect-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_15_1()
var oNC=_mz(z,'a',['customClass',0,'name',1],[],e,s,gg)
_(r,oNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/collect-tip/index.wxml'] = [$gwx57_XC_15, './packages/async-minor/components/collect-tip/index.wxml'];else __wxAppCode__['packages/async-minor/components/collect-tip/index.wxml'] = $gwx57_XC_15( './packages/async-minor/components/collect-tip/index.wxml' );
	;__wxRoute = "packages/async-minor/components/collect-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/collect-tip/index.js";define("packages/async-minor/components/collect-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NH4M",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{NH4M:function(e,t,a){a.r(t);var s=a("QLod"),o=Object(s.e)()||0,i=getApp();Component({data:{isShowTip:!1,top:o+7,isRetailShop:!1},attached(){var e=this;i.on("feature_close_collect_tip",()=>{e.setData({isShowTip:!1})}),i.getShopInfo().then(t=>{var a;e.setData({isRetailShop:null==t||null==(a=t.shopType)?void 0:a.isRetailShop}),wx.getStorage({key:"homepage:has_close_collect_tip",success(t){e.setData({isShowTip:!t.data})},fail(){e.setData({isShowTip:!0})},complete(){setTimeout(()=>{e.setData({isShowTip:!1},()=>{wx.setStorage({key:"homepage:has_close_collect_tip",data:!0})})},5e3)}})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/collect-tip/index.js'});require("packages/async-minor/components/collect-tip/index.js");$gwx57_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_16 || [];
function gz$gwx57_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'navigateToList'])
Z([a,[3,'wrapper wrapper-'],[[7],[3,'wrapperType']]])
Z([3,'desc_icon'])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_16=true;
var x=['./packages/async-minor/components/cps-goods-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_16_1()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cRC=_mz(z,'a',['class',3,'name',1],[],e,s,gg)
_(fQC,cRC)
_(oPC,fQC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = [$gwx57_XC_16, './packages/async-minor/components/cps-goods-recommend/index.wxml'];else __wxAppCode__['packages/async-minor/components/cps-goods-recommend/index.wxml'] = $gwx57_XC_16( './packages/async-minor/components/cps-goods-recommend/index.wxml' );
	;__wxRoute = "packages/async-minor/components/cps-goods-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/cps-goods-recommend/index.js";define("packages/async-minor/components/cps-goods-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vhIb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{vhIb:function(e,t,a){a.r(t);var s=a("Fcif"),r=a("rqVN"),i=a("OPDa"),n=a("1Uvd"),o=getApp(),d={pageNum:1,pageSize:2,bizName:"promotion~cps"};Object(r.b)({properties:{kdtId:{type:Number,value:o.getKdtId()},buyerId:{type:Number,value:o.getBuyerId()},cpsConfigKey:{type:String,value:""},wrapperType:{type:String,value:"card"}},data:{goods:[],visible:!1},attached(){var{cpsConfigKey:e}=this.data;o.request({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:[e]})}}).then(t=>{if(t[e]){var{enable:a}=JSON.parse(t[e]);a&&(this.setYZData({visible:!0}),this.getRecommendResultData())}}).catch(e=>{wx.showToast({title:e.msg||"店铺配置获取失败",icon:"none"})})},methods:{getRecommendResultData(){o.request({path:"wscstatcenter/recommend/getRecommendResultData.json",method:"GET",data:{params:Object(s.a)({},d,{kdtId:this.data.kdtId,buyerId:this.data.buyerId})}}).then(e=>{var{list:t=[]}=e;this.setYZData({goods:t}),o.logger&&o.logger.log({et:"view",ei:"component_view",en:"周边好物入口展示",params:{banner_id:this.getBannerId()}})}).catch(e=>{this.setYZData({visible:!1}),wx.showToast({title:e.msg||"推荐列表获取失败",icon:"none"})})},getBannerId:()=>i.a.getPageSpmTypeId()+"~cpsShopRecommend.0~0~"+Object(n.a)(8),navigateToList(){wx.navigateTo({url:"/packages/statcenter/cps-goods-list/index?banner_id="+this.getBannerId()})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/cps-goods-recommend/index.js'});require("packages/async-minor/components/cps-goods-recommend/index.js");$gwx57_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_17 || [];
function gz$gwx57_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_17=true;
var x=['./packages/async-minor/components/flow-entrance/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_17_1()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.wxml'] = [$gwx57_XC_17, './packages/async-minor/components/flow-entrance/banner/index.wxml'];else __wxAppCode__['packages/async-minor/components/flow-entrance/banner/index.wxml'] = $gwx57_XC_17( './packages/async-minor/components/flow-entrance/banner/index.wxml' );
	;__wxRoute = "packages/async-minor/components/flow-entrance/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/flow-entrance/banner/index.js";define("packages/async-minor/components/flow-entrance/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("kitW",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{kitW:function(e,r,t){t.r(r);var a=t("AYYc"),n=t("rGNL"),i=getApp();Component({behaviors:[n.a],externalClasses:["custom-class"],properties:{bizName:{type:String,value:""}},data:{info:null,bannerStyle:"",componentName:"flow_entrance_banner"},attached(){this.getInfo()},methods:{getInfo(){var{bizName:e}=this.data;Object(a.a)({bizName:e,kdtId:i.getKdtId()}).then(e=>{var{open:r=!1,info:t=null}=e,a=r&&t?t:null;if(a){var{bannerStyle:n=""}=a;this.setData({info:a,bannerStyle:n}),this.traggerLogger("view","flow_entrance_banner_view","流量入口图片曝光")}})},traggerClickLogger(){this.traggerLogger("click","flow_entrance_banner_click","流量入口图片点击")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/flow-entrance/banner/index.js'});require("packages/async-minor/components/flow-entrance/banner/index.js");$gwx57_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_18 || [];
function gz$gwx57_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isClosed']]],[[7],[3,'info']]],[[2,'!'],[[7],[3,'isChannels']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_18=true;
var x=['./packages/async-minor/components/flow-entrance/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_18_1()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = [$gwx57_XC_18, './packages/async-minor/components/flow-entrance/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/flow-entrance/icon/index.wxml'] = $gwx57_XC_18( './packages/async-minor/components/flow-entrance/icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/flow-entrance/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/flow-entrance/icon/index.js";define("packages/async-minor/components/flow-entrance/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wuan",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wuan:function(e,t,a){a.r(t);var s=a("zwWb"),l=a("lOyf"),i=a("gNlG"),o=a("Eagg"),r=a("AYYc"),c=a("rGNL"),n=getApp(),h=Object(l.a)();Component({properties:{bizName:String,closeable:Boolean},behaviors:[i.a,c.a],data:{info:null,hidden:!1,isClosed:!0,closeKey:"",isIphoneX:h,iconStyle:"",componentName:"flow_entrance_icon",isChannels:Object(o.b)()},attached(){Object(o.b)()||(this.scrollTop=0,this.cpmputedStatus(),this.getInfo(),this.pageKey=this.setPageScrollControlSubscribe(this.scrollHandler,this))},methods:{scrollHandler(e){this.__handleScroll||(this.__handleScroll=Object(s.a)(this.handleScroll,300)),this.__handleScroll(e)},handleScroll(e){var{scrollTop:t}=e,{isClosed:a,hidden:s}=this.data;if(!a){var l=t-this.scrollTop,i=s;t<=0&&(i=!1),l<0?i=!1:l>50&&(i=!0),this.scrollTop=t,i!==s&&this.setData({hidden:i})}},cpmputedStatus(){var{bizName:e,closeable:t}=this.data,a="FLOW_ICON_CLOSED_"+e+"_"+n.getKdtId(),s=!1;t&&(s=!!wx.getStorageSync(a));this.setData({isClosed:s,closeKey:a})},getInfo(){var{bizName:e}=this.data;Object(r.a)({bizName:e,kdtId:n.getKdtId()}).then(e=>{var{open:t=!1,info:a=null}=e,s=t&&a?a:null;if(s){var{iconStyle:l=""}=s;this.setData({info:s,iconStyle:l}),this.traggerLogger("view","flow_entrance_icon_view","流量入口图标曝光")}})},handleClose(){var{closeKey:e,closeable:t}=this.data;t&&wx.setStorage({key:e,data:1}),this.setData({isClosed:!0})},traggerClickLogger(){this.traggerLogger("click","flow_entrance_icon_click","流量入口图标点击")}}})},zwWb:function(e,t,a){var s=a("Ix7h");t.a=s.a}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/flow-entrance/icon/index.js'});require("packages/async-minor/components/flow-entrance/icon/index.js");$gwx57_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_19 || [];
function gz$gwx57_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'head'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_19=true;
var x=['./packages/async-minor/components/mem-registry-threshold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_19_1()
var aXC=_n('slot')
_rz(z,aXC,'name',0,e,s,gg)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = [$gwx57_XC_19, './packages/async-minor/components/mem-registry-threshold/index.wxml'];else __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = $gwx57_XC_19( './packages/async-minor/components/mem-registry-threshold/index.wxml' );
	;__wxRoute = "packages/async-minor/components/mem-registry-threshold/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/mem-registry-threshold/index.js";define("packages/async-minor/components/mem-registry-threshold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("awiC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{awiC:function(e,a,r){r.r(a);var t=r("RY8z"),s=r("bdYe"),l=r.n(s),i=r("rqVN"),d=r("8zua"),h=r("2wjL"),o=getApp(),u={[d.a.GROW]:"/packages/shop/levelcenter/free/index",[d.a.CONSUME]:"/packages/shop/levelcenter/free/index",[d.a.SAVING]:"/packages/pre-card/recharge/index?entry=1&kdt_id="+o.getKdtId()};Object(i.b)({options:{multipleSlots:!0},properties:{thresholdType:{type:Number,value:null},thresholdValue:{type:Number,value:null},jumpTo:{type:String,value:"Home"}},data:{serializedThresholdValue:0},methods:{handleAction(){var e,a=h.a.add(null!=(e=u[this.data.thresholdType])?e:u[d.a.GROW],{fromScene:this.properties.jumpTo});t.a.navigate({url:a})}},observers:{thresholdValue(e){this.data.thresholdType!==d.a.SAVING?this.setYZData({serializedThresholdValue:e}):this.setYZData({serializedThresholdValue:l()(e,100)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/mem-registry-threshold/index.js'});require("packages/async-minor/components/mem-registry-threshold/index.js");$gwx57_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_20 || [];
function gz$gwx57_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCouponClick'])
Z([3,'coupon-wrapper'])
Z([3,'coupon-info-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'coupon']],[3,'count']],[1,1]])
Z([[2,'!'],[[2,'!'],[[7],[3,'btnText']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_20=true;
var x=['./packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_20_1()
var eZC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',2,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,3,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,4,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(eZC,b1C)
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = [$gwx57_XC_20, './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml'] = $gwx57_XC_20( './packages/async-minor/components/member/simple-coupon-list/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/member/simple-coupon-list/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js";define("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("zdEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zdEu:function(e,t,r){r.r(t);var o=r("WNIS"),i=r("rqVN");Object(i.b)({properties:{coupon:{type:Object,default:{}},btnText:{type:String,default:""}},data:{isExchangeCoupon:!1},attached(){var{preferentialMode:e}=this.properties.coupon,t=e===o.j.EXCHANGE;this.setYZData({isExchangeCoupon:t})},methods:{handleCouponClick(){this.triggerEvent("clickCoupon",{coupon:this.properties.coupon})},handleBtnClick(){this.triggerEvent("clickBtn",{coupon:this.properties.coupon})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js'});require("packages/async-minor/components/member/simple-coupon-list/components/coupon/index.js");$gwx57_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_21 || [];
function gz$gwx57_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-list-wrapper'])
Z([3,'coupon-count-wrapper'])
Z([[2,'||'],[[7],[3,'initialWaiting']],[[2,'&&'],[[2,'==='],[[7],[3,'couponTotal']],[1,0]],[[7],[3,'couponLoading']]]])
Z([3,'coupon-count'])
Z([3,'14'])
Z([1,true])
Z([3,'refreshCouponData'])
Z([3,'replay'])
Z([[2,'||'],[[2,'>'],[[7],[3,'couponTotal']],[1,0]],[[7],[3,'couponLoading']]])
Z([3,'getCouponList'])
Z([3,'coupon-list'])
Z(z[5])
Z(z[5])
Z([3,'max-height: 522px;'])
Z([[7],[3,'couponList']])
Z([3,'activityId'])
Z([3,'handleNavigateCouponQrCode'])
Z([3,'handleCouponClick'])
Z([3,'券码'])
Z([[7],[3,'item']])
Z([[7],[3,'initialWaiting']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_21=true;
var x=['./packages/async-minor/components/member/simple-coupon-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_21_1()
var f5C=_n('view')
_rz(z,f5C,'class',0,e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',1,e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,2,e,s,gg)){o8C.wxVkey=1
var c9C=_mz(z,'c',['class',3,'size',1],[],e,s,gg)
_(o8C,c9C)
}
else{o8C.wxVkey=2
var o0C=_mz(z,'b',['bindtap',6,'name',1],[],e,s,gg)
_(o8C,o0C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
o8C.wxXCkey=3
_(f5C,h7C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,8,e,s,gg)){c6C.wxVkey=1
var lAD=_mz(z,'scroll-view',['bindscrolltolower',9,'class',1,'enhanced',2,'scrollY',3,'style',4],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_mz(z,'a',['bind:clickBtn',16,'bind:clickCoupon',1,'btnText',2,'coupon',3],[],bED,eDD,gg)
_(oFD,oHD)
return oFD
}
aBD.wxXCkey=4
_2z(z,14,tCD,e,s,gg,aBD,'item','index','activityId')
_(c6C,lAD)
}
else if(_oz(z,20,e,s,gg)){c6C.wxVkey=2
}
else{c6C.wxVkey=3
}
c6C.wxXCkey=1
c6C.wxXCkey=3
_(r,f5C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.wxml'] = [$gwx57_XC_21, './packages/async-minor/components/member/simple-coupon-list/index.wxml'];else __wxAppCode__['packages/async-minor/components/member/simple-coupon-list/index.wxml'] = $gwx57_XC_21( './packages/async-minor/components/member/simple-coupon-list/index.wxml' );
	;__wxRoute = "packages/async-minor/components/member/simple-coupon-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/member/simple-coupon-list/index.js";define("packages/async-minor/components/member/simple-coupon-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("mCrv",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{mCrv:function(o,t,e){e.r(t);var i=e("Fcif"),a=e("rqVN"),n=e("YeA1"),u=e("E4In"),p=e("WNIS"),{dmc:s}=Object(n.a)(),r=!1;Object(a.b)({properties:{},data:{initialWaiting:!0,couponCount:0,couponPage:0,couponTotal:0,couponList:[],couponLoading:r,couponLoadFinished:!1},attached(){setTimeout(()=>{this.getCouponCount(),this.getCouponList(),this.setYZData({initialWaiting:!1})},1e3)},pageLifetimes:{show(){this.refreshCouponData()}},methods:{formatCoupon(o){var{title:t,voucherIdentities:e,valueCopywriting:a,unitCopywriting:n,thresholdCopywriting:u,couponDetail:p,validTimeCopywriting:s}=o,r=e.length,c=r>1?5:8;return Object(i.a)({},o,{name:(null==t?void 0:t.length)>c+1?t.slice(0,c)+"...":t,value:a,unit:n,threshold:u,verifyCode:null==p?void 0:p.verifyCode,validTime:s,count:r})},getCouponCount(){Object(u.a)().then(o=>{var{cardCount:t=0,thirdpartyCount:e=0}=o||{};this.setYZData({couponCount:t+e})})},getCouponList(){if(!r&&!this.data.couponLoadFinished){r=!0,this.setYZData({couponLoading:!0});var o=this.data.couponPage+1;Object(u.b)({pageNum:o,pageSize:6}).then(t=>{var{items:e=[],paginator:i}=t||{},{couponTotal:a,couponLoadFinished:n}=this.data;i&&!a&&(a=i.totalCount),6*o>=a&&(n=!0),this.setYZData({couponPage:o,couponList:this.data.couponList.concat(e.map(this.formatCoupon)),couponTotal:a,couponLoadFinished:n})}).finally(()=>{r=!1,this.setYZData({couponLoading:!1})})}},refreshCouponData(){this.getCouponCount(),this.setYZData({couponPage:0,couponTotal:0,couponList:[],couponLoadFinished:!1}),this.getCouponList()},handleNavigateCouponQrCode(o){var{coupon:t}=o.detail,{verifyCode:e}=t.couponDetail,i="/packages/user/coupon/qrcode/index?verifyCode="+e;s.navigate(i)},handleCouponClick(o){var{coupon:t}=o.detail,{couponId:e,couponType:i}=t.couponDetail.voucherIdentity||{},a=i===p.c.Code?p.e.Code:i===p.c.Normal?p.e.Card:p.e.Thirdparty;s.navigate("CouponDetail",{id:e,from:"list",type:a,couponType:i})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/member/simple-coupon-list/index.js'});require("packages/async-minor/components/member/simple-coupon-list/index.js");$gwx57_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_22 || [];
function gz$gwx57_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-radius:4px;top:'],[[7],[3,'imgTop']]])
Z([3,'center'])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_22=true;
var x=['./packages/async-minor/components/message/subscribe-message/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_22_1()
var cJD=_mz(z,'a',['customStyle',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/message/subscribe-message/index.wxml'] = [$gwx57_XC_22, './packages/async-minor/components/message/subscribe-message/index.wxml'];else __wxAppCode__['packages/async-minor/components/message/subscribe-message/index.wxml'] = $gwx57_XC_22( './packages/async-minor/components/message/subscribe-message/index.wxml' );
	;__wxRoute = "packages/async-minor/components/message/subscribe-message/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/message/subscribe-message/index.js";define("packages/async-minor/components/message/subscribe-message/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("D0WS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{D0WS:function(e,r,u){u.r(r);var s=u("u8kV");Object(s.c)({properties:{show:{type:Boolean},zIndex:{type:Number,value:100011},imgTop:{type:String,value:"18%"}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/message/subscribe-message/index.js'});require("packages/async-minor/components/message/subscribe-message/index.js");$gwx57_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_23 || [];
function gz$gwx57_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collectFormId']])
Z([3,'navigateTo'])
Z([[7],[3,'formIdBusinessModule']])
Z([1,true])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_23=true;
var x=['./packages/async-minor/components/navigator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_23_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_mz(z,'a',['bind:report',1,'type',1],[],e,s,gg)
var oND=_n('slot')
_(cMD,oND)
_(oLD,cMD)
}
else{oLD.wxVkey=2
var lOD=_n('view')
_rz(z,lOD,'bindtap',4,e,s,gg)
var aPD=_n('slot')
_(lOD,aPD)
_(oLD,lOD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = [$gwx57_XC_23, './packages/async-minor/components/navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/navigator/index.wxml'] = $gwx57_XC_23( './packages/async-minor/components/navigator/index.wxml' );
	;__wxRoute = "packages/async-minor/components/navigator/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/navigator/index.js";define("packages/async-minor/components/navigator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("eS/9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"eS/9":function(t,e,a){a.r(e);var r=a("RY8z"),i=a("2wjL"),s=["navigate","redirect","switchTab"];Component({properties:{path:String,query:Object,type:{type:String,value:"navigate"},collectFormId:{type:Boolean,value:!1},formIdBusinessModule:{type:String,value:""}},data:{},attached(){this.data.path,s.indexOf(this.data.type)},methods:{navigateTo(){r.a[this.data.type]&&r.a[this.data.type]({url:i.a.add(this.data.path,this.data.query||{})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/navigator/index.js'});require("packages/async-minor/components/navigator/index.js");$gwx57_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_24 || [];
function gz$gwx57_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleFetch'])
Z([3,'recommend-coupon'])
Z([[7],[3,'heightStyle']])
Z([[2,'==='],[[7],[3,'layout']],[[6],[[7],[3,'COUPON_LAYOUT']],[3,'horizontal']]])
Z([1,true])
Z([[7],[3,'couponValidDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_24=true;
var x=['./packages/async-minor/components/recommend/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_24_1()
var eRD=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,3,e,s,gg)){bSD.wxVkey=1
}
else{bSD.wxVkey=2
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
}
bSD.wxXCkey=1
_(r,eRD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = [$gwx57_XC_24, './packages/async-minor/components/recommend/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/coupon/index.wxml'] = $gwx57_XC_24( './packages/async-minor/components/recommend/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/recommend/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/recommend/components/coupon/index.js";define("packages/async-minor/components/recommend/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("p6eh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{p6eh:function(t,a,e){e.r(a);var i=e("u8kV"),r=e("GFa9"),o={horizontal:1,verticalShort:2,verticalLong:3},l=1,n=2,s=e("v6dD"),v=1,c=2;Object(i.c)({properties:{componentData:{type:Object,value:{},observer:"initData"},layoutConfig:{type:Object,value:{},observer:"initLayout"}},data:{value:"",layout:1,heightStyle:"",verticalClass:"",COUPON_LAYOUT:o,threshold:"",couponValidDesc:""},methods:{initData(){var{value:t}=this.data.componentData||{};t=+t;var a=(t=>{var{threshold:a}=t,e=Number(a);return 0===e?"满任意金额可用":"满"+e+"元使用"})(this.data.componentData),e=function(t){var{extendedData:a={}}=void 0===t?{}:t,{validTimeGenerateType:e}=a;if(e===v){var{absoluteValidStartTime:i,absoluteValidEndTime:r}=a;return Object(s.b)(i,"YYYY.MM.DD")+" -\n"+Object(s.b)(r,"YYYY.MM.DD")}if(e===c){var{relativeValidTimeBeginInterval:o,relativeValidTimeDuration:l}=a;return 0===o?"领券当日起"+l+"天可用":1===o?"领券次日起"+l+"天内可用":"领券"+o+"天后生效，\n有效期"+l+"天"}}(this.data.componentData);this.setYZData({value:t,threshold:a,couponValidDesc:e})},initLayout(){var{showTitle:t,showSubTitle:a,showPrice:e,showBuyButton:i,imageRatio:r,sizeType:s}=this.data.layoutConfig||{};if(1!=+s){var v="",c=o.horizontal,h=i||e;(c=+r===n?o.verticalLong:+r===l?a+t+h>1?o.verticalLong:o.verticalShort:a+t+h>1?o.verticalShort:o.horizontal)===o.verticalLong&&(v="vertical-long"),this.setYZData({verticalClass:v,layout:c})}else this.setYZData({heightStyle:"height: 200px",layout:o.verticalShort})},handleFetch(){var{activityId:t}=this.data.componentData||{};r.a.navigate({url:"/packages/user/coupon/shop/index?activityId="+t})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/recommend/components/coupon/index.js'});require("packages/async-minor/components/recommend/components/coupon/index.js");$gwx57_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_25 || [];
function gz$gwx57_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'extra-item '],[[7],[3,'layoutClass']]])
Z([[7],[3,'itemStyle']])
Z([[2,'==='],[[6],[[7],[3,'itemInfo']],[3,'type']],[1,'note']])
Z([[7],[3,'itemInfo']])
Z([[7],[3,'layoutConfig']])
Z([[2,'==='],[[6],[[7],[3,'itemInfo']],[3,'type']],[1,'coupon']])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_25=true;
var x=['./packages/async-minor/components/recommend/components/extra/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_25_1()
var oVD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,2,e,s,gg)){fWD.wxVkey=1
var cXD=_mz(z,'a',['componentData',3,'layoutConfig',1],[],e,s,gg)
_(fWD,cXD)
}
else if(_oz(z,5,e,s,gg)){fWD.wxVkey=2
var hYD=_mz(z,'b',['componentData',6,'layoutConfig',1],[],e,s,gg)
_(fWD,hYD)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
fWD.wxXCkey=3
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/extra/index.wxml'] = [$gwx57_XC_25, './packages/async-minor/components/recommend/components/extra/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/extra/index.wxml'] = $gwx57_XC_25( './packages/async-minor/components/recommend/components/extra/index.wxml' );
	;__wxRoute = "packages/async-minor/components/recommend/components/extra/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/recommend/components/extra/index.js";define("packages/async-minor/components/recommend/components/extra/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("VyIp",{VyIp:function(t,e){Component({properties:{item:{type:Object,value:{},observer(){this.setItemStyle()}},layoutClass:Array},options:{styleIsolation:"apply-shared"},data:{itemInfo:{},itemIndex:0,itemStyle:"",layoutConfig:{}},attached(){var{info:t,index:e,layoutConfig:i}=this.data.item;this.setData({itemInfo:t,itemIndex:e,layoutConfig:i}),this.setItemStyle()},methods:{setItemStyle(){var{heightStyle:t,goodsMarginStyle:e}=this.data.item;this.setData({itemStyle:e+";"+t})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/recommend/components/extra/index.js'});require("packages/async-minor/components/recommend/components/extra/index.js");$gwx57_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_26 || [];
function gz$gwx57_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([a,[3,'recommend-note '],[[2,'?:'],[[7],[3,'isWaterFall']],[1,'isWaterFall'],[1,'']]])
Z([a,[3,'recommend-note-wrapper recommend-note-'],[[6],[[7],[3,'layoutConfig']],[3,'textAlignType']]])
Z([[2,'||'],[[6],[[7],[3,'layoutConfig']],[3,'showTitle']],[[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']]])
Z([3,'recommend-note-wrapper__title'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'layoutConfig']],[3,'showSubTitle']])
Z([[2,'||'],[[6],[[7],[3,'layoutConfig']],[3,'showPrice']],[[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']]])
Z([3,'recommend-note-wrapper__info'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showPrice']])
Z([3,'main-bg'])
Z([a,[3,'textStyleClass '],[[7],[3,'textStyleClass']]])
Z(z[10])
Z([3,'note-label'])
Z([3,'0.1'])
Z([[6],[[7],[3,'layoutConfig']],[3,'showBuyButton']])
Z([3,'icon-wrapper'])
Z([3,'eye-o'])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_26=true;
var x=['./packages/async-minor/components/recommend/components/note/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_26_1()
var c1D=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',2,e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,3,e,s,gg)){l3D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',4,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,5,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,6,e,s,gg)){b7D.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
_(l3D,t5D)
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,7,e,s,gg)){a4D.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',8,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,9,e,s,gg)){x9D.wxVkey=1
var fAE=_mz(z,'b',['bg',10,'class',1,'color',2,'customClass',3,'opacity',4],[],e,s,gg)
_(x9D,fAE)
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,15,e,s,gg)){o0D.wxVkey=1
var cBE=_mz(z,'a',['class',16,'name',1,'size',2],[],e,s,gg)
_(o0D,cBE)
}
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
o0D.wxXCkey=3
_(a4D,o8D)
}
l3D.wxXCkey=1
a4D.wxXCkey=1
a4D.wxXCkey=3
_(c1D,o2D)
_(r,c1D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/recommend/components/note/index.wxml'] = [$gwx57_XC_26, './packages/async-minor/components/recommend/components/note/index.wxml'];else __wxAppCode__['packages/async-minor/components/recommend/components/note/index.wxml'] = $gwx57_XC_26( './packages/async-minor/components/recommend/components/note/index.wxml' );
	;__wxRoute = "packages/async-minor/components/recommend/components/note/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/recommend/components/note/index.js";define("packages/async-minor/components/recommend/components/note/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Mu+3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Mu+3":function(e,t,i){i.r(t);var a=i("u8kV"),l=i("GFa9"),o={0:"3-2",1:"1-1",2:"3-4",3:"16-9"},s={1:"cover",2:"contain"},r=1,p={1:"normal",2:"bold"};Object(a.c)({properties:{componentData:{type:Object,value:{}},layoutConfig:{type:Object,value:{},observer:"initLayout"},iStyle:{type:[String,Object]}},options:{styleIsolation:"shared"},data:{isWaterFall:!1,paddingTopStyle:{},imageFillStyleClass:"",textStyleClass:"",imageFillMode:"aspectFit"},attached(){this.setYZData({imageFillMode:this.computeImageFillMode()})},methods:{jump(){var{componentData:e}=this.properties,{noteAlias:t}=e;l.a.navigate({url:"/packages/shop/shopnote/detail/index?noteAlias="+t})},initLayout(){var{layoutConfig:e={}}=this.properties,{sizeType:t=0,imageRatio:i=1,imageFillStyle:a=1,textStyleType:l=1}=e,n={},d=+t===r,u="recommend-note-banner__img-"+s[a],y="bold"===p[l]?"title-bold":"";if(!d){var[c,m]=o[i].split("-");n="padding-top: "+ +m/+c*100+"%"}this.setYZData({isWaterFall:d,imageFillStyleClass:u,textStyleClass:y,paddingTopStyle:n})},computeImageFillMode(){var{layoutConfig:e={}}=this.properties,{imageFillStyle:t,sizeType:i}=e;return+i===r?"widthFix":2==+t?"aspectFit":"aspectFill"}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/recommend/components/note/index.js'});require("packages/async-minor/components/recommend/components/note/index.js");$gwx57_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_27 || [];
function gz$gwx57_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'renderBenefits']],[3,'length']],[1,0]])
Z([[7],[3,'renderBenefits']])
Z([3,'appName'])
Z([3,'benefit-item'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[6],[[7],[3,'item']],[3,'benefitCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_27=true;
var x=['./packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_27_1()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_v()
_(oDE,cEE)
var oFE=function(aHE,lGE,tIE,gg){
var bKE=_n('view')
_rz(z,bKE,'class',3,aHE,lGE,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,4,aHE,lGE,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,5,aHE,lGE,gg)){xME.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
_(tIE,bKE)
return tIE
}
cEE.wxXCkey=2
_2z(z,1,oFE,e,s,gg,cEE,'item','index','appName')
}
oDE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'] = [$gwx57_XC_27, './packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml'] = $gwx57_XC_27( './packages/async-minor/components/scene-market-subscribe/components/benefits/index.wxml' );
	;__wxRoute = "packages/async-minor/components/scene-market-subscribe/components/benefits/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/scene-market-subscribe/components/benefits/index.js";define("packages/async-minor/components/scene-market-subscribe/components/benefits/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("zkNW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{zkNW:function(e,t,i){i.r(t);var r=i("rqVN");Object(r.b)({properties:{benefitList:Array,limit:Number},data:{renderBenefits:[]},attached(){this.initRenderBenefits()},methods:{initRenderBenefits(){var{benefitList:e,limit:t}=this.properties,i=[...e];if(i.length>t){var r=i.length;i.splice(t-1,0,{appName:"全部权益",benefitCount:r})}this.setYZData({renderBenefits:i.slice(0,t)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/scene-market-subscribe/components/benefits/index.js'});require("packages/async-minor/components/scene-market-subscribe/components/benefits/index.js");$gwx57_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_28 || [];
function gz$gwx57_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'couponData']],[3,'useCondition']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_28=true;
var x=['./packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_28_1()
var fOE=_v()
_(r,fOE)
if(_oz(z,0,e,s,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = [$gwx57_XC_28, './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml'] = $gwx57_XC_28( './packages/async-minor/components/scene-market-subscribe/components/coupon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/scene-market-subscribe/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/scene-market-subscribe/components/coupon/index.js";define("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ubgL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ubgL:function(e,t,a){a.r(t);var r=a("rqVN"),o=a("WNIS"),i=a("bdYe"),s=a.n(i);Object(r.b)({properties:{coupon:{type:Object}},data:{couponData:{},valueStyle:"",maxWidthStyle:""},methods:{getCouponWidth(e){var t=e?"max-width-samll":"max-width-normal";this.setYZData({maxWidthStyle:t})},computeFontSize(e,t){var a,{length:r}=""+e;return a=r>=10?12:r>=8?16:r>=6?20:r>=4?24:30,t?a-4:a}},observers:{coupon(e){var t,a,r,{title:i,value:u,thresholdCopywriting:l,preferentialMode:n,voucherValueGenerateType:c,status:h,smallSize:p}=e;switch(Number(n)){case o.j.NUM:c===o.a.RANDOM?r="随机金额":t=u?s()(u,100):"",a="元";break;case o.j.DISCOUNT:t=u?s()(u,10):"",a="折";break;case o.j.EXCHANGE:r="兑换商品";}var m="font-size: "+this.computeFontSize(t,p)+"px",d={value:t,unit:a,title:i,couponName:r,useCondition:l},v=0===h?"已抢完":h?"已发放":"";this.getCouponWidth(v),this.setYZData({couponData:d,valueStyle:m,smallSize:p})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/scene-market-subscribe/components/coupon/index.js'});require("packages/async-minor/components/scene-market-subscribe/components/coupon/index.js");$gwx57_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_29 || [];
function gz$gwx57_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_29=true;
var x=['./packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_29_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'] = [$gwx57_XC_29, './packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml'] = $gwx57_XC_29( './packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.wxml' );
	;__wxRoute = "packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js";define("packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("dSXo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{dSXo:function(e,t,r){r.r(t);var i=r("rqVN"),a=r("WNIS"),n=getApp();Object(i.b)({properties:{planType:Number,planEffectiveTime:String,userMatchBenefitLevel:String},data:{nickName:"",PlanTypeEnum:a.i,isFromComplete:!1},attached(){this.getNickName()},methods:{getNickName(){var e=n.getUserInfoSync()||{};this.setYZData({nickName:e.nickname})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js'});require("packages/async-minor/components/scene-market-subscribe/components/scene-pop-header/index.js");$gwx57_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_30 || [];
function gz$gwx57_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'benefit-popup'])
Z([3,'background-color: rgba(255, 255, 255, 0);'])
Z([[7],[3,'visible']])
Z(z[2])
Z([3,'pop-wrap'])
Z([[2,'!'],[[2,'!'],[[7],[3,'popBackgroundSrc']]]])
Z([3,'pop-content'])
Z([[7],[3,'planEffectiveTime']])
Z([[7],[3,'planType']])
Z([[7],[3,'userMatchBenefitLevel']])
Z([[6],[[7],[3,'benefitList']],[3,'length']])
Z([[7],[3,'benefitList']])
Z([1,4])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z([3,'couponId'])
Z([[7],[3,'coupon']])
Z([3,'pop-actions'])
Z([[2,'!'],[[7],[3,'isHasLevel']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleButtonConfirm'])
Z([[7],[3,'bizDataMap']])
Z([1,true])
Z([3,'action-btn'])
Z(z[22])
Z(z[22])
Z([3,'handleClick'])
Z(z[22])
Z(z[23])
Z(z[22])
Z([[2,'||'],[[7],[3,'showCloseBtn']],[[2,'!'],[[7],[3,'isHasLevel']]]])
Z([3,'handleClose'])
Z([3,'close-btn'])
Z([3,'close'])
Z([3,'closeSubscribeFailPopup'])
Z([3,'https://img01.yzcdn.cn/public_files/2019/12/23/7b987495fc6bbd066262153577881592.png'])
Z([[7],[3,'showSubscirbeFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_30=true;
var x=['./packages/async-minor/components/scene-market-subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_30_1()
var oRE=_n('view')
var cSE=_mz(z,'a',['customClass',0,'customStyle',1,'show',1],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,3,e,s,gg)){oTE.wxVkey=1
var lUE=_n('view')
_rz(z,lUE,'class',4,e,s,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,5,e,s,gg)){aVE.wxVkey=1
}
var tWE=_n('view')
_rz(z,tWE,'class',6,e,s,gg)
var bYE=_mz(z,'d',['planEffectiveTime',7,'planType',1,'userMatchBenefitLevel',2],[],e,s,gg)
_(tWE,bYE)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,10,e,s,gg)){eXE.wxVkey=1
var oZE=_mz(z,'e',['benefitList',11,'limit',1],[],e,s,gg)
_(eXE,oZE)
}
var x1E=_v()
_(tWE,x1E)
var o2E=function(c4E,f3E,h5E,gg){
var c7E=_n('f')
_rz(z,c7E,'coupon',16,c4E,f3E,gg)
_(h5E,c7E)
return h5E
}
x1E.wxXCkey=4
_2z(z,14,o2E,e,s,gg,x1E,'coupon','index','couponId')
eXE.wxXCkey=1
eXE.wxXCkey=3
_(lUE,tWE)
var o8E=_n('view')
_rz(z,o8E,'class',17,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,18,e,s,gg)){l9E.wxVkey=1
var tAF=_mz(z,'h',['authTypeList',19,'bind:next',1,'bizDataMap',2],[],e,s,gg)
var eBF=_mz(z,'b',['block',22,'customClass',1,'plain',2],[],e,s,gg)
_(tAF,eBF)
_(l9E,tAF)
}
else{l9E.wxVkey=2
var bCF=_mz(z,'b',['bind:tap',26,'block',1,'customClass',2,'plain',3],[],e,s,gg)
_(l9E,bCF)
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,30,e,s,gg)){a0E.wxVkey=1
var oDF=_mz(z,'c',['bindtap',31,'class',1,'name',2],[],e,s,gg)
_(a0E,oDF)
}
l9E.wxXCkey=1
l9E.wxXCkey=3
l9E.wxXCkey=3
a0E.wxXCkey=1
a0E.wxXCkey=3
_(lUE,o8E)
aVE.wxXCkey=1
_(oTE,lUE)
}
oTE.wxXCkey=1
oTE.wxXCkey=3
_(oRE,cSE)
var xEF=_mz(z,'g',['bind:close',34,'openImageSrc',1,'show',2],[],e,s,gg)
_(oRE,xEF)
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.wxml'] = [$gwx57_XC_30, './packages/async-minor/components/scene-market-subscribe/index.wxml'];else __wxAppCode__['packages/async-minor/components/scene-market-subscribe/index.wxml'] = $gwx57_XC_30( './packages/async-minor/components/scene-market-subscribe/index.wxml' );
	;__wxRoute = "packages/async-minor/components/scene-market-subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/scene-market-subscribe/index.js";define("packages/async-minor/components/scene-market-subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HLyy",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{HLyy:function(e,t,a){a.r(t);var i=a("Fcif"),s=a("rqVN"),n=a("hHpg"),r=a("9/mx"),l=a("XdBP"),c=a("WNIS"),o=a("MQib"),u=a("zMoS"),h=a("ZjUY"),p=a("zeDP"),b=a("dWkE"),d=a("2wjL"),g=a("bBDD"),v=a("bsB/");Object(s.b)({properties:Object(i.a)({},l.a,{bizDataMap:Object,specificPlanId:Number,planId:{type:String,observer:"initialize"},fromPage:String}),data:{coupons:[],visible:!1,planType:c.i.Birthday,couponCount:0,benefitCount:0,benefitList:[],popBackgroundSrc:"",popBackgroundTranslate:"0px",needSubscribe:!1,showSubscribeFail:!1,showCloseBtn:!1,isHasLevel:!0,planState:c.h.InProgress,PlanStateEnum:c.h,isLevelMatchingBenefit:!1,userMatchBenefitLevel:"",templateIdList:[]},attached(){this.properties.planId||this.next()},methods:{initialize(e){e&&this.start(e)},getUserLevel(){r.b(o.a.FREE).then(e=>{Object(u.a)(e,"level.levelAlias",null)||this.setYZData({isHasLevel:!1}),this.showPopup()}).catch(()=>{Object(n.a)("获取计划等级信息失败"),this.next()})},start(e){var t,{scene:a}=null==(t=wx)||null==t.getLaunchOptionsSync?void 0:t.getLaunchOptionsSync(),{path:i,query:s}=Object(g.a)(),l=this.properties.fromPage===c.d.memberCenterClick;if(!l){var o=getCurrentPages();if(![1014,1017,1107].includes(a)||o.length>=2)return void this.next()}r.a(e).then(e=>{if(!e.planType)return Object(n.a)("你所在的会员等级暂无可享受的活动权益"),this.next(),!1;if(!l){var{jumpPath:t=""}=e,a=Object(h.b)(i,s);if(!t.includes(a))return this.next(),!1}var r=Object(h.c)(e),{planType:c,coupons:o,benefitList:u,planEffectiveTime:p,state:b,userMatchBenefitLevel:d,userCurrentLevel:g}=r,{popBackgroundSrc:v,popBackgroundTranslate:f,popBackgroundHeight:m,popVipMaskTop:j}=Object(h.a)(c);return this.setYZData({planType:c,coupons:o,benefitList:u,couponCount:o.length,benefitCount:u.length,planEffectiveTime:p,popBackgroundSrc:v,popBackgroundTranslate:f,popBackgroundHeight:m,popVipMaskTop:j,planState:b,userMatchBenefitLevel:d,isLevelMatchingBenefit:d===g}),!0}).then(e=>{e&&this.getUserLevel()}).catch(t=>{var a=t.msg||t.message||JSON.stringify(t);Object(n.a)("获取计划"+e+"详情失败，"+a),this.next()}),this.properties.fromPage===c.d.homeOrFeature&&this.getIsNeedSubscribe()},next(e){void 0===e&&(e=!1),setTimeout(()=>{this.triggerEvent("close"),this.triggerEvent("next",e)},500)},handleClose(e){void 0===e&&(e=!1),this.next(e),this.setYZData({visible:!1})},handleButtonConfirm(){if(this.properties.fromPage===c.d.homeOrFeature)return this.jumpToComplete(),void this.next();this.triggerEvent("bindMobile"),this.handleClose(!0)},handleClick(){this.data.needSubscribe?this.handleFeatureSubscribe():this.handleClose()},handleFeatureSubscribe(){var e=this;Object(p.b)({templateIdList:this.data.templateIdList,onSuccess:()=>{e.handleClose()},onReject:()=>{e.handleClose()},onFail:()=>{e.setYZData({showSubscribeFail:!0,showCloseBtn:!0})}})},closeSubscribeFailPopup(){this.setYZData({showSubscribeFail:!1})},showPopup(){this.setYZData({visible:!0})},jumpToComplete(){Object(b.a)(d.a.add("/wscuser/levelcenter/fill",{kdt_id:getApp().getKdtId(),levelType:o.a.FREE,fromScene:"complete"}),{title:"完善信息"})},getIsNeedSubscribe(){Object(p.a)().then(e=>Object(v.a)({scene:c.k}).then(t=>{this.setYZData({needSubscribe:e&&t.length>0,templateIdList:t})})).catch(e=>{Object(n.a)(e)})}}})},zeDP:function(e,t,a){a.d(t,"a",function(){return l}),a.d(t,"b",function(){return c});var i=a("eijD"),s=a("hHpg"),n=a("bsB/"),r=a("WNIS"),l=()=>new Promise((e,t)=>{Object(n.d)().then(t=>{t?wx.getStorage({key:r.l}).then(t=>{t.data!==new Date().toLocaleDateString()&&e(!0)}).catch(()=>{e(!0)}):e(!1)}).catch(()=>t("授权能力获取失败"))});function c(e){return o.apply(this,arguments)}function o(){return(o=Object(i.a)(function*(e){var{templateIdList:t=[],onSuccess:a=null,onReject:i=null,onFail:l=null,onClose:c=null}=e;Object(n.b)({scene:r.k,needAlwaysToast:!1,templateIdList:t,successCallBack:()=>{wx.setStorage({key:r.l,data:new Date().toLocaleDateString()}).then(()=>{a&&a()}).catch(()=>{Object(s.a)("订阅状态缓存设置失败")})},rejectCallBack:()=>{i&&i()},closeCallBack:()=>{c&&c()},failCallBack:()=>{l&&l()}})})).apply(this,arguments)}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/scene-market-subscribe/index.js'});require("packages/async-minor/components/scene-market-subscribe/index.js");$gwx57_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_31 || [];
function gz$gwx57_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'handleClosePop'])
Z([3,'customer-rebuy__pop'])
Z([3,'background: transparent'])
Z(z[0])
Z([3,'10000'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_31=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_31_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = [$gwx57_XC_31, './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml'] = $gwx57_XC_31( './packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js";define("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("gZlB",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{gZlB:function(e,t,i){i.r(t),i.d(t,"SOURCE_LOG_MAP",function(){return l});var o=i("Fcif"),n=i("eijD"),a=i("rqVN"),s=i("lGl3"),r=i("eCH0"),l={1:"首页",2:"商详页",3:"社区团购",4:"微页面"};Object(a.b)({properties:{show:{type:Boolean,value:!0},source:{type:Number,value:null}},data:{showSubscribeMask:!1,couponList:[],suffix:""},attached(){this.initCouponData()},methods:{initCouponData(){var e=this;Object(s.b)().then(function(){var t=Object(n.a)(function*(t){e.setYZData({couponList:t.couponTipList.map(e=>{return Object(o.a)({},e,{condition:e.condition/100,amount:(n=e.denominations,a=n/100,a>=1e4?(0|a)/1e4:a),moneySuffix:e.denominations/100>=1e4?"万":"",moneyFontSize:(t=e.denominations/100,i=t>=1e4?String((0|t)/1e4).length:String(t).length,i>=5?22:i>=4?38:i>=3?56:60)});var t,i,n,a})}),e.data.show&&t.couponTipList.length>0&&(Object(s.a)({extraParams:{plan_id:t.planId}}).catch(e=>{}),e._templateIdList=yield e.getTemplateIdList()),t.couponTipList.length||e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})});return function(e){return t.apply(this,arguments)}}()).catch(e=>{})},toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)},getTemplateIdList:()=>Object(n.a)(function*(){var e=[];try{var[{templateIdList:t=[]},{templateList:i=[]}]=yield Promise.all([Object(r.b)("retial_coupon_notice_scene"),Object(r.c)(4)]);e=[...t.map(e=>({templateId:e})),...i]}catch(t){e=[]}return e})(),handleClosePop(){var e=this;return Object(n.a)(function*(){Object(r.d)({templates:0===e._templateIdList.length?yield e.getTemplateIdList():e._templateIdList,next:()=>{e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onShowTips:()=>{e.toggleSubscribeMask({detail:!0})},onCloseTips:()=>{e.toggleSubscribeMask({detail:!1}),e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},onFail:()=>{e.toggleSubscribeMask({detail:!1}),e.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})}})})()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js'});require("packages/async-minor/components/shop-pop-manager/components/customer-rebuy/index.js");$gwx57_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_32 || [];
function gz$gwx57_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'marketing-container'])
Z([[7],[3,'show']])
Z([1,10000])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_32=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_32_1()
var oJF=_mz(z,'a',['bind:close',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,oJF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'] = [$gwx57_XC_32, './packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml'] = $gwx57_XC_32( './packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js";define("packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aMQZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aMQZ:function(e,t,a){a.r(t);var i=a("rqVN"),r=a("KEq0"),s=a.n(r),g=a("Jcqw");Object(i.b)({properties:{show:{type:Boolean,value:!1},detail:{type:Object,value:{}},activeUmpId:{type:Number,value:0}},data:{imageUrl:s()("https://img01.yzcdn.cn/upload_files/2021/10/28/FtkIMD0ItzOrw7mSEI5yXbXQOzmZ.png","large"),btnImageUrl:s()("https://img01.yzcdn.cn/upload_files/2021/10/28/FtgjCymAGEs-YxHzRMobwaPPMgVx.png","large")},attached(){this.getMarketingTitleData()},methods:{onClose(){this.triggerEvent("close",{isClickClose:!0})},onGoMarketingPage(){this.triggerEvent("gomarketing"),this.triggerEvent("close")},getMarketingTitleData(){Object(g.b)({id:this.data.activeUmpId}).then(e=>{this.setYZData({detail:this.getMarketingPagePopData(null==e?void 0:e.components)})}).catch(()=>{this.setYZData({detail:this.getMarketingPagePopData()})})},getMarketingPagePopData(e){var t={title:"活动会场",subTitle:"全场优惠抢不停"};return Array.isArray(e)&&e.forEach(e=>{"venue_banner"===e.type&&(t.title=e.title||"",t.subTitle=e.subTitle||"")}),t}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js'});require("packages/async-minor/components/shop-pop-manager/components/marketing-page/components/marketing-pop/index.js");$gwx57_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_33 || [];
function gz$gwx57_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeUmpId']])
Z([3,'closeMarketingPagePop'])
Z([3,'onGoMarketingPage'])
Z([[7],[3,'detail']])
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_33=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_33_1()
var oLF=_mz(z,'a',['activeUmpId',0,'bind:close',1,'bind:gomarketing',1,'detail',2,'show',3],[],e,s,gg)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = [$gwx57_XC_33, './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml'] = $gwx57_XC_33( './packages/async-minor/components/shop-pop-manager/components/marketing-page/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/marketing-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js";define("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("YNSQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{YNSQ:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("rqVN"),n=a("OPDa"),s=a("Jcqw"),r=a("RY8z"),d=a("1Uvd"),g=a("asq2"),p=a("JxL/"),c=a("Yfvy"),l=getApp(),{logger:u}=l;Object(o.b)({behaviors:[g.a,p.a],properties:{source:{type:Number,value:null},activeUmpId:{type:Number,value:0}},data:{visible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("ump_conference"))),this.getMarketingConfig()},methods:{getMarketingConfig(){Object(s.a)().then(e=>{"1"===(null==e?void 0:e.bomb_window_enable)?(this.setYZData({visible:!0}),u&&u.log({et:"view",ei:"component_view",en:"组件曝光",params:{component:"popup_ad",banner_id:this.getBannerId()}}),u&&u.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(e=>{this.onOtherClose()})},getAdImageInfo:()=>"https://img01.yzcdn.cn/upload_files/2021/05/31/FmpGwix9FOK03HKKGxtM9TnGRrJM.gif",onGoMarketingPage(){u&&u.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:l.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)});var e="/packages/ext-marketing-page/index";this.data.activeUmpId&&(e=e+"?id="+this.data.activeUmpId),r.a.navigate({url:e})},closeMarketingPagePop(e){var{isClickClose:t}=e.detail||{};t?this.onClickClose():this.onOtherClose()},getBannerId:()=>n.a.getPageSpmTypeId()+"~popup_ad.0~0~"+Object(d.a)(8)}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js'});require("packages/async-minor/components/shop-pop-manager/components/marketing-page/index.js");$gwx57_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_34 || [];
function gz$gwx57_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'benefits'])
Z([3,'head'])
Z([3,'benefits__body'])
Z([[2,'>'],[[7],[3,'benefitNum']],[1,0]])
Z([3,'benefits__subtitle'])
Z([[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'presents']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'points']],[3,'value']],[1,0]])
Z([[7],[3,'tickets']])
Z([3,'label'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([1,true])
Z([3,'actions'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_34=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_34_1()
var aNF=_n('view')
_rz(z,aNF,'class',0,e,s,gg)
var tOF=_n('slot')
_rz(z,tOF,'name',1,e,s,gg)
_(aNF,tOF)
var ePF=_n('view')
_rz(z,ePF,'class',2,e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,3,e,s,gg)){bQF.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',4,e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,5,e,s,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,6,e,s,gg)){oTF.wxVkey=1
}
var fUF=_v()
_(oRF,fUF)
if(_oz(z,7,e,s,gg)){fUF.wxVkey=1
}
xSF.wxXCkey=1
oTF.wxXCkey=1
fUF.wxXCkey=1
_(bQF,oRF)
var cVF=_v()
_(bQF,cVF)
var hWF=function(cYF,oXF,oZF,gg){
var a2F=_v()
_(oZF,a2F)
if(_oz(z,10,cYF,oXF,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
return oZF
}
cVF.wxXCkey=2
_2z(z,8,hWF,e,s,gg,cVF,'item','index','label')
}
else{bQF.wxVkey=2
}
var t3F=_n('slot')
_rz(z,t3F,'name',12,e,s,gg)
_(ePF,t3F)
bQF.wxXCkey=1
_(aNF,ePF)
_(r,aNF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'] = [$gwx57_XC_34, './packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml'] = $gwx57_XC_34( './packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js";define("packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ym8X",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ym8X:function(e,t,n){n.r(t);var s=n("rqVN"),o=function(e){void 0===e&&(e={thresholdAmount:-1,thresholdCopywriting:""});var{thresholdAmount:t,thresholdCopywriting:n}=e,s=Number(t);return s<=-1||Number.isNaN(s)?"":0===s?"满任意金额可用":n},r=getApp();Object(s.b)({options:{multipleSlots:!0},properties:{benefits:{type:Object}},data:{benefitNum:0,coupons:[],couponsNum:0,points:{},presents:[],tickets:[]},observers:{benefits(e){var{presentList:t,couponList:n,points:s}=null!=e?e:{},i=Math.min([t.length,n.length,s.points?1:0].reduce((e,t)=>e+(null!=t?t:0),0),3);r.getPointsName().then(e=>{var r,u,{pointsName:p="积分"}=e,l=[];(t.forEach(e=>{l.push({icon:"present",label:e.presentName,desc:""})}),n.forEach(e=>{l.push({icon:"coupon",label:(e.number>1?e.number+"张":"")+e.couponCopyWritingStr,desc:o(e)})}),s.points>0)&&l.push({icon:"points",label:(null!=(u=s.points)?u:0)+" "+p,desc:""});this.setYZData({benefitNum:i,coupons:null!=n?n:[],couponsNum:n.reduce((e,t)=>e+(t.number||0),0),points:{value:null!=(r=null==s?void 0:s.points)?r:0,unit:p},presents:t,tickets:l.slice(0,2)})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js'});require("packages/async-minor/components/shop-pop-manager/components/member-guide/components/benefits/index.js");$gwx57_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_35 || [];
function gz$gwx57_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice'])
Z([3,'head'])
Z([[2,'>'],[[6],[[7],[3,'renderedBenefits']],[3,'length']],[1,0]])
Z([[7],[3,'renderedBenefits']])
Z([[7],[3,'label']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'operator']],[1,false]])
Z([[2,'>'],[[6],[[7],[3,'renderedBenefits']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_35=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_35_1()
var b5F=_n('view')
_rz(z,b5F,'class',0,e,s,gg)
var o8F=_n('slot')
_rz(z,o8F,'name',1,e,s,gg)
_(b5F,o8F)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
var f9F=_v()
_(o6F,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_v()
_(cCG,lEG)
if(_oz(z,5,oBG,hAG,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
return cCG
}
f9F.wxXCkey=2
_2z(z,3,c0F,e,s,gg,f9F,'item','index','{{label}}')
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,6,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(r,b5F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'] = [$gwx57_XC_35, './packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml'] = $gwx57_XC_35( './packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js";define("packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("reFJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{reFJ:function(e,r,l){l.r(r);var t=l("RY8z"),n=l("rqVN"),o="/packages/ump/presents/index",i="/packages/user/coupon/list/index?type=promocard&title=我的优惠券",s="/packages/shop/levelcenter/free/index",a="/packages/shop/levelcenter/free/index";Object(n.b)({options:{multipleSlots:!0},properties:{benefits:{type:Object}},data:{buttons:[],renderedBenefits:[]},methods:{handleConfirm(e){var r,l,n,o=null!=(r=null==e||null==(l=e.target)||null==(n=l.dataset)?void 0:n.url)?r:a;t.a.navigate({url:o})}},observers:{benefits(e){var{presentList:r,couponList:l,points:t}=void 0===e?{}:e,[n,a,u]=[null==r?void 0:r.reduce((e,r)=>e+((null==r?void 0:r.number)||0),0),null==l?void 0:l.reduce((e,r)=>e+((null==r?void 0:r.number)||0),0),null==t?void 0:t.points].map(e=>null!=e?e:0),p=n>0,c=a>0,d=u>0,b=[p&&{label:"领取赠品",type:"primary",url:o},c&&{label:"查看优惠券",type:p?"normal":"primary",url:i},!p&&!c&&{label:"查看权益",type:"primary",url:s}].filter(Boolean);this.setYZData({buttons:b.slice(0,2).reverse(),renderedBenefits:[p&&{label:"赠品",icon:"present",count:n},c&&{label:"优惠券",icon:"coupon",count:a},d&&{label:"积分",icon:"points",count:u,operator:!1}].filter(Boolean)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js'});require("packages/async-minor/components/shop-pop-manager/components/member-guide/components/notice/index.js");$gwx57_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_36 || [];
function gz$gwx57_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'next'])
Z([3,'member-guide__pop'])
Z([3,'background: transparent'])
Z(z[0])
Z([3,'9996'])
Z([a,[3,'member-guide_content '],[[7],[3,'registryState']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'registryState']],[1,'success']],[[2,'==='],[[7],[3,'registryState']],[1,'threshold']]])
Z([[2,'==='],[[7],[3,'registryState']],[1,'success']])
Z([[7],[3,'benefitData']])
Z([[2,'==='],[[7],[3,'registryState']],[1,'threshold']])
Z([[7],[3,'memThresholdType']])
Z([[7],[3,'memThresholdValue']])
Z([[2,'!'],[[7],[3,'showDefault']]])
Z([1,true])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_36=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_36_1()
var tGG=_v()
_(r,tGG)
if(_oz(z,0,e,s,gg)){tGG.wxVkey=1
var eHG=_mz(z,'a',['bind:close',1,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
var bIG=_n('view')
_rz(z,bIG,'class',6,e,s,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,7,e,s,gg)){oJG.wxVkey=1
var xKG=_v()
_(oJG,xKG)
if(_oz(z,8,e,s,gg)){xKG.wxVkey=1
var oLG=_n('c')
_rz(z,oLG,'benefits',9,e,s,gg)
_(xKG,oLG)
}
else if(_oz(z,10,e,s,gg)){xKG.wxVkey=2
var fMG=_mz(z,'d',['thresholdType',11,'thresholdValue',1],[],e,s,gg)
_(xKG,fMG)
}
xKG.wxXCkey=1
xKG.wxXCkey=3
xKG.wxXCkey=3
}
else if(_oz(z,13,e,s,gg)){oJG.wxVkey=2
}
else{oJG.wxVkey=3
var cNG=_n('b')
_rz(z,cNG,'benefits',15,e,s,gg)
_(oJG,cNG)
}
oJG.wxXCkey=1
oJG.wxXCkey=3
oJG.wxXCkey=3
_(eHG,bIG)
_(tGG,eHG)
}
tGG.wxXCkey=1
tGG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'] = [$gwx57_XC_36, './packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml'] = $gwx57_XC_36( './packages/async-minor/components/shop-pop-manager/components/member-guide/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/member-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/member-guide/index.js";define("packages/async-minor/components/shop-pop-manager/components/member-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pefR",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{pefR:function(e,t,i){i.r(t);var o=i("Fcif"),s=i("rqVN"),a=i("dWkE"),l=i("2wjL"),r=i("c6+E"),n=i("wIGu"),d=i("asq2"),h=i("JxL/"),c=i("Yfvy"),u=i("8zua"),g=i("9Bnu"),p=getApp(),{logger:m}=p;Object(s.b)({behaviors:[d.a,h.a],data:{visible:!1,url:"",benefitData:{},registryState:r.b.UNKNOWN,memThresholdType:u.a.UNKNOWN,memThresholdValue:0},methods:{showUserImage(e){this.viewLog(),this.setYZData({visible:!0,url:e,showDefault:!1})},viewLog(){m&&m.log({et:"view",ei:"view_member_poster",en:"会员弹窗曝光"})},next(){this.onClickClose()},getAdImageInfo(){return this.data.url},goToFillPage(){Object(a.a)(l.a.add("/wscuser/levelcenter/simplified-fill",{kdt_id:getApp().getKdtId(),levelType:r.a.Free,fromScene:"complete",jumpTo:"Home"}),{title:"完善信息"})},handleGetReward(){var e=this;Object(g.a)().then(t=>{var{mobile:i}=t;i?(n.a().then(function(t){var{hasCondition:i=!1,needFillInfo:o=!1,conditionType:s=u.a.UNKNOWN,conditionValue:a=0}=void 0===t?{}:t;o?e.goToFillPage():(m&&m.log({et:"click",ei:"click_member_poster",en:"点击会员弹窗"}),e.setYZData({registryState:i?r.b.THRESHOLD:r.b.SUCCESS,memThresholdType:s,memThresholdValue:a}))}),m&&m.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:p.getKdtId(),params:Object(o.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.goToFillPage()}).catch(()=>{this.goToFillPage()})},showDefaultGuide(){n.b().then(e=>{this.viewLog(),this.setYZData({showDefault:!0,visible:!0,benefitData:{couponList:(null==e?void 0:e.couponList)||[],presentList:(null==e?void 0:e.presentList)||[],points:(null==e?void 0:e.points)||{}}})})}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(o.a)({},this.getCloudLoggerInfo("member_guide"))),n.c().then(e=>{var{isPop:t=!1,url:i="",isDefaultUrl:s}=e;t?(!s&&i?this.showUserImage(i):this.showDefaultGuide(),m&&m.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:p.getKdtId(),params:Object(o.a)({component:"popup_ad"},this.cloudLoggerInfo)})):this.onOtherClose()}).catch(()=>{this.onOtherClose()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/member-guide/index.js'});require("packages/async-minor/components/shop-pop-manager/components/member-guide/index.js");$gwx57_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_37 || [];
function gz$gwx57_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ad-hot-area'])
Z([3,'area'])
Z([[7],[3,'hotAreas']])
Z([[2,'!=='],[[6],[[7],[3,'area']],[3,'link_type']],[1,'chat']])
Z([1,true])
Z([3,'onContactBack'])
Z([[6],[[7],[3,'im']],[3,'businessId']])
Z([3,'ad-button'])
Z([3,'contact'])
Z([[6],[[7],[3,'im']],[3,'sourceParam']])
Z([3,'ad-image'])
Z([[2,'!'],[[7],[3,'isImLink']]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'||'],[[2,'||'],[[7],[3,'adImage']],[[7],[3,'isSwipe']]],[[7],[3,'isSlide']]])
Z([3,'closeAdPop'])
Z([3,'ad-popup'])
Z([3,'background: transparent;overflow-y: unset;'])
Z([[7],[3,'visible']])
Z([3,'170'])
Z([[2,'||'],[[7],[3,'isSwipe']],[[7],[3,'isSlide']]])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'isSlide']],[[2,'!=='],[[7],[3,'autoPlay']],[1,1]]],[1,false],[1,true]])
Z([3,'handleSwiperChange'])
Z(z[4])
Z([1,500])
Z([[2,'!'],[[7],[3,'isSlide']]])
Z([[7],[3,'swipeTime']])
Z([[6],[[7],[3,'slideStyleInfo']],[3,'swipePreOrNextMargin']])
Z(z[31])
Z([[2,'?:'],[[7],[3,'isSlide']],[[6],[[7],[3,'slideStyleInfo']],[3,'swipeStyle']],[[7],[3,'imageStyle']]])
Z([3,'item'])
Z([[7],[3,'swipeResource']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isHotArea']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'isSwipe',[[7],[3,'isSwipe']]],[[8],'isSlide',[[7],[3,'isSlide']]]],[[8],'isImLink',[[2,'==='],[[6],[[7],[3,'item']],[3,'link_type']],[1,'chat']]]],[[8],'adImage',[[6],[[7],[3,'item']],[3,'image_url']]]],[[8],'imageStyle',[[7],[3,'imageStyle']]]],[[8],'im',[[7],[3,'im']]]],[[8],'swipeItemData',[[7],[3,'item']]]])
Z(z[10])
Z(z[4])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isSwipe',[[7],[3,'isSwipe']]],[[8],'isSlide',[[7],[3,'isSlide']]]],[[8],'adImage',[[6],[[7],[3,'item']],[3,'image_url']]]],[[8],'imageStyle',[[7],[3,'imageStyle']]]],[[8],'im',[[7],[3,'im']]]],[[8],'hotAreas',[[6],[[7],[3,'item']],[3,'hot_areas']]]])
Z(z[0])
Z([[7],[3,'isSlide']])
Z([[7],[3,'isShowHotArea']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'isSwipe',[[7],[3,'isSwipe']]],[[8],'isSlide',[[7],[3,'isSlide']]]],[[8],'isImLink',[[7],[3,'isImLink']]]],[[8],'adImage',[[7],[3,'adImage']]]],[[8],'imageStyle',[[7],[3,'imageStyle']]]],[[8],'hotAreas',[[6],[[7],[3,'adResource']],[3,'hot_areas']]]],[[8],'im',[[7],[3,'im']]]])
Z(z[0])
Z(z[4])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isSwipe',[[7],[3,'isSwipe']]],[[8],'isSlide',[[7],[3,'isSlide']]]],[[8],'isImLink',[[7],[3,'isImLink']]]],[[8],'adImage',[[7],[3,'adImage']]]],[[8],'imageStyle',[[7],[3,'imageStyle']]]],[[8],'im',[[7],[3,'im']]]])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_37=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'];d_[x[0]]={}
d_[x[0]]["ad-hot-area"]=function(e,s,r,gg){
var z=gz$gwx57_XC_37_1()
var b=x[0]+':ad-hot-area'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,3,fE,oD,gg)){cI.wxVkey=1
}
else{cI.wxVkey=2
var oJ=_mz(z,'b',['bind:contact',5,'businessId',1,'contactClass',2,'openType',3,'sessionFrom',4],[],fE,oD,gg)
_(cI,oJ)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,2,xC,e,s,gg,oB,'area','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ad-image"]=function(e,s,r,gg){
var z=gz$gwx57_XC_37_1()
var b=x[0]+':ad-image'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,11,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_mz(z,'b',['bind:contact',13,'businessId',1,'contactClass',2,'openType',3,'sessionFrom',4],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_37_1()
var oPG=_v()
_(r,oPG)
if(_oz(z,18,e,s,gg)){oPG.wxVkey=1
var cQG=_mz(z,'a',['bind:close',19,'class',1,'customStyle',2,'show',3,'zIndex',4],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,24,e,s,gg)){oRG.wxVkey=1
var lSG=_n('view')
var tUG=_mz(z,'swiper',['autoplay',25,'bindchange',1,'circular',2,'duration',3,'indicatorDots',4,'interval',5,'nextMargin',6,'previousMargin',7,'style',8],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_n('swiper-item')
var h3G=_v()
_(c2G,h3G)
if(_oz(z,36,xYG,oXG,gg)){h3G.wxVkey=1
var o4G=_v()
_(h3G,o4G)
var c5G=_oz(z,38,xYG,oXG,gg)
var o6G=_gd(x[0],c5G,e_,d_)
if(o6G){
var l7G=_1z(z,37,xYG,oXG,gg) || {}
var cur_globalf=gg.f
o4G.wxXCkey=3
o6G(l7G,l7G,o4G,gg)
gg.f=cur_globalf
}
else _w(c5G,x[0],1,2055)
}
else{h3G.wxVkey=2
var a8G=_v()
_(h3G,a8G)
var t9G=_oz(z,41,xYG,oXG,gg)
var e0G=_gd(x[0],t9G,e_,d_)
if(e0G){
var bAH=_1z(z,40,xYG,oXG,gg) || {}
var cur_globalf=gg.f
a8G.wxXCkey=3
e0G(bAH,bAH,a8G,gg)
gg.f=cur_globalf
}
else _w(t9G,x[0],1,2239)
}
h3G.wxXCkey=1
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=2
_2z(z,35,bWG,e,s,gg,eVG,'item','index','')
_(lSG,tUG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,42,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
_(oRG,lSG)
}
else if(_oz(z,43,e,s,gg)){oRG.wxVkey=2
var oBH=_v()
_(oRG,oBH)
var xCH=_oz(z,45,e,s,gg)
var oDH=_gd(x[0],xCH,e_,d_)
if(oDH){
var fEH=_1z(z,44,e,s,gg) || {}
var cur_globalf=gg.f
oBH.wxXCkey=3
oDH(fEH,fEH,oBH,gg)
gg.f=cur_globalf
}
else _w(xCH,x[0],1,2682)
}
else{oRG.wxVkey=3
var cFH=_v()
_(oRG,cFH)
var hGH=_oz(z,48,e,s,gg)
var oHH=_gd(x[0],hGH,e_,d_)
if(oHH){
var cIH=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
cFH.wxXCkey=3
oHH(cIH,cIH,cFH,gg)
gg.f=cur_globalf
}
else _w(hGH,x[0],1,2841)
}
oRG.wxXCkey=1
_(oPG,cQG)
}
oPG.wxXCkey=1
oPG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'] = [$gwx57_XC_37, './packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml'] = $gwx57_XC_37( './packages/async-minor/components/shop-pop-manager/components/shop-ad/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/shop-ad/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js";define("packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("SwHE",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{SwHE:function(e,a,t){t.r(a);var i=t("Fcif"),o=t("GFa9"),s=t("rqVN"),r=t("hIZB"),n=t("a1Mm"),l=t("pQaC"),d=t("asq2"),p=t("JxL/"),c=t("Yfvy"),h=t("MLLI"),u=getApp(),{logger:g}=u;Object(s.b)({behaviors:[d.a,p.a],properties:{popPosition:{type:Number,value:1}},data:{adImage:"",adLinkType:"",adId:0,visible:!1,imageStyle:{},slideStyleInfo:{swipeStyle:"",swipePreOrNextMargin:"0rpx"},closeIconStyle:{},adResource:{},isImLink:!1,isSwipe:!1,isSlide:!1,autoPlay:1,swipeResource:[],swipeTime:3e3,im:{sourceParam:"",businessId:""},isShowHotArea:!1,swipeIndex:0},methods:{onContactBack:o.a.contactBack,closeAdPop(){this.onClickClose(),this.handleCloseAdpop()},getAdImageInfo(){return this.data.adImage},handleSwiperChange(e){var{current:a}=e.detail;this.setYZData({swipeIndex:a})},handleCloseAdpop(){var{adId:e}=this.data;Object(l.a)(e).then(e=>{if(!e)throw new Error("关闭广告弹窗失败")}).catch(e=>{throw new Error("关闭广告弹窗失败, "+e)})},handleClickAdPop(e){var a,{isSwipe:t,swipeData:o}=(null==e||null==(a=e.target)?void 0:a.dataset)||{};if(t)this.handleAreClick({target:{dataset:{area:o}}});else{var{adLinkType:s,adResource:n}=this.data;g&&g.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:u.getKdtId(),params:Object(i.a)({component:"popup_ad",ad_id:this.data.adId},this.cloudLoggerInfo)}),this.onOtherClose(!0),this.handleCloseAdpop(),Object(r.a)(s,n)}},handleAreClick(e){var{data:a,cloudLoggerInfo:t}=this,{area:o}=e.target.dataset,{link_type:s}=o;g&&g.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:u.getKdtId(),params:Object(i.a)({component:"popup_ad",ad_id:a.adId},t)}),(()=>{this.onOtherClose(!0),this.handleCloseAdpop()})(),Object(r.a)(s,o)},getHotAreaData(e,a){void 0===a&&(a={});var{isSlide:t}=a,{screenWidth:i=300}=Object(h.b)(),o=e,s=Math.floor(i/750*(t?525:600))/o.image_width;o.hot_areas=o.hot_areas||[];for(var r=o.hot_areas,n=0;n<r.length;n++)r[n].top=Math.floor(Number(r[n].start_y)*s),r[n].left=Math.floor(Number(r[n].start_x)*s)+(t?8:0),r[n].width=Math.floor((Number(r[n].end_x)-Number(r[n].start_x))*s),r[n].height=Math.floor((Number(r[n].end_y)-Number(r[n].start_y))*s);return o}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("pop_ad"))),u.waitForEnterShop().then(()=>{Object(l.b)(this.data.popPosition).then(e=>{var a=e&&e.id;if(!a)return this.onOtherClose();var t=JSON.parse(e.resource),{swipeTime:o,imageCount:s,swipeResource:r,autoPlay:l=1}=t,d=this.getHotAreaData(t),p="width: 600rpx; height: "+t.image_height/t.image_width*600+"rpx",c=!1,h="chat"===t.weapp_link_type,m=null==t?void 0:t.hot_areas.some(e=>"chat"===e.link_type);null!=t&&t.hot_areas&&null!=t&&t.hot_areas.length&&(c=!0);var _=2==+s,f=3==+s,v=[],{slideStyleInfo:w}=this.data;if(_||f){var x=r[0],{image_width:b,image_height:k}=x;p=f?"width: 525rpx; height: "+k/b*525+"rpx; margin: 0 16rpx":"width: 600rpx; height: "+k/b*600+"rpx;",w.swipePreOrNextMargin=f?"96.5rpx":"0rpx",w.swipeStyle="width: 100vw; height: "+k/b*525+"rpx",v=r.map(e=>{var a=this.getHotAreaData(e,{isSlide:f}).hot_areas||[];return Object(i.a)({},e,{isHotArea:a.length>0,image_url:Object(n.a)(e.image_url,"!730x0.jpg")})})}this.setYZData({adImage:Object(n.a)(t.image_url,"!730x0.jpg"),adLinkType:t.weapp_link_type||t.link_type,adId:a,visible:!0,imageStyle:p,adResource:d,isImLink:h,isShowHotArea:c,isSwipe:_,swipeTime:o,isSlide:f,slideStyleInfo:w,autoPlay:l,swipeResource:v});var y=!(!_&&!f)&&(r||[]).some(e=>{var a;return"chat"===e.link_type||(null!=(a=e.hot_areas)&&a.length?e.hot_areas.some(e=>"chat"===e.link_type):void 0)});(h||m||y)&&u.getDefaultImData().then(e=>{this.setYZData({im:e})}),g&&g.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:u.getKdtId(),params:Object(i.a)({component:"popup_ad",ad_id:this.data.adId},this.cloudLoggerInfo)})}).catch(e=>{this.onOtherClose()})})}})},hIZB:function(e,a,t){t.d(a,"a",function(){return u});var i=t("GFa9"),o=t("yUfZ"),s=t("Fcif"),r=t("+I+c"),n=["type"],l=getApp();var d=t("DXKY"),p=t("8B9M"),c=t("YeA1"),{dmc:h}=Object(c.a)();function u(e,a,t){if(void 0===t&&(t={}),"offlinepage"===e)return void 0===(c=a.link_id)&&(c=""),void(c&&(Object(p.a)().setOfflineId(c),i.a.switchTab({url:"/packages/home/dashboard/index"})));var c;if("platform_coupon"!==e){if("video_number_dynamic"!==e){if("weapplink"===e){var{extra_data:u}=a;if(u&&"2"===u.link_type)return void(+u.use_short_link?wx.navigateToMiniProgram({shortLink:u.short_link}):wx.navigateToMiniProgram({appId:u.other_weapp_appid,path:u.other_weapp_link}))}var{url:g,isTab:m,isReLaunch:_,dmcExtra:f}=Object(o.a)(e,a,t);if(g||f){var v=m?"switchTab":_?"reLaunch":"navigate";if(f){var{pageName:w,query:x}=f;h[v](w,x)}else i.a[v]({url:g})}}else!function(e){var{linkTitle:a}=e,t=Object(r.a)(e.videoDynamicParams,n),i=Object(s.a)({},e.videoDynamicParams,{image_url:null==e?void 0:e.imageUrl,link_title:a});l.logger.log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:i}),wx.openChannelsActivity&&wx.openChannelsActivity(Object(s.a)({},t,{success:()=>{l.logger.log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:i})},fail:e=>{l.logger.log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(s.a)({},i,{error_msg:null==e?void 0:e.errMsg})})}}))}(a);}else d.a.trigger("feature-platform-coupon:open",a)}},yUfZ:function(e,a,t){t.d(a,"a",function(){return m});var i=t("Fcif"),o=t("8B9M"),s=t("x5Yp"),r=t("2wjL"),n=t("7WUL"),l=t("lRMv"),d=t("YeA1"),{dmc:p}=Object(d.a)(),c="packages",h=Object(o.a)(),u="/"+c+"/shop/goods/tag-list/index",g="/"+c+"/shop/goods/all/index";function m(e,a,t){var o="",d=!1,p=!1,m=null,{alias:_,link_title:f="",link_url:v="",link_id:w,extra_data:x={}}=a,{banner_id:b}=t||{},k={};if(b&&(k.banner_id=b),"goods"===e&&_)o="/pages/goods/detail/index?alias="+_;else if("tag"===e){var y=_?{alias:_}:r.a.getAll(v);y.alias&&(o=u+"?alias="+y.alias+"&title="+encodeURIComponent(f),m={pageName:"GoodsTag",query:{alias:y.alias,title:f}})}else if("weappfeature"===e)o="/pages/home/feature/index?id="+w+"&title="+f;else if("feature"===e&&_)o="/pages/home/feature/index?alias="+_;else if("homepage"===e)d=!0,o="/pages/home/dashboard/index";else if("cart"===e)d=!0,o="/"+c+"/goods/cart/index";else if("usercenter"===e)d=!0,o="/pages/usercenter/dashboard/index",h.globalData.isRetailApp&&(o="/"+c+"/retail/usercenter/dashboard-v2/index");else if("allgoods"===e)o=g+"?title="+encodeURIComponent(f),m={pageName:"AllGoodsList",query:{title:f}};else if("pointsstore"===e)o="/"+c+"/ump/integral-store/index";else if("coupon"===e)o="/"+c+"/user/coupon/detail/index?id="+a.link_id+(7===a.coupon_type?"&type=promocard":"");else if("seckill"===e)o="/"+c+"/goods/seckill/index?alias="+_;else if("weapplink"===e&&"1"===x.link_type){var I;if("/"!==(o=x.my_weapp_link)[0]&&(o="/"+o),null!=(I=Object(l.o)())&&I.client_enter_shop_linkto_switch)try{var O=r.a.getAll(o)||{},{subKdtId:j,sub_kdt_id:A,kdtId:C,kdt_id:S}=O,L=j||A||C||S,R=h.getKdtId(),P=h.getHQKdtId();L&&+L!==R&&+L!==P&&(p=!0),Object(l.f)({text:"[wx] 自定义外链处理ReLaunch"})}catch(e){Object(l.f)({text:"[wx] 自定义外链处理有误",err:e})}var M=o.split("?")[0];if(n.a.indexOf(M)>-1&&(d=!0),0===(o=r.a.remove(o,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var N=r.a.getAll(o);if(N.weappSharePath){var T=decodeURIComponent(N.weappSharePath);T=r.a.remove(T,"shopAutoEnter"),N.weappSharePath=encodeURIComponent(T),o=r.a.add("/pages/common/blank-page/index",N)}}}else if("paidcolumn"===e)o="/"+c+"/paidcontent/column/index?alias="+_;else if("paidcontent"===e)o="/"+c+"/paidcontent/content/index?alias="+_;else if("mypaidcontent"===e)o="/"+c+"/paidcontent/list/index";else if("paidlive"===e)o="/"+c+"/paidcontent/live/index?alias="+_;else if("allcourse"===e)o="/"+c+"/edu/goods/list/index";else if("course"===e||"educourse"===e||"allofflinecourse"===e||"eduappointment"===e||"course_group"===e||"course_category"===e||"edumoments"===e)o="/"+c+"/edu/webview/index?targetUrl="+encodeURIComponent(v.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5"));else if("link"===e){var U=a.link_url;U&&/mp.weixin.qq.com\/s/.test(U)&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(U))}else if("shopnote"===e)d=!0,o="/"+c+"/shop/shopnote/list/index";else if("calendar_checkin"===e)o="/"+c+"/shop/ump/sign-in/index";else if("zodiac"===e)o="/"+c+"/ump/new-lottery/casino/index?alias="+a.alias;else if(["guaguale","wheel","crazyguess"].includes(e)){var D="";null!=v&&v.includes("lottery")&&(D="LuckyLottery"),null!=v&&v.includes("cards")&&(D="Cards"),null!=v&&v.includes("zodiac")&&(D="Zodiac"),null!=v&&v.includes("crazy")&&(D="CrazyGuess"),D&&(m={pageName:D,query:Object(i.a)({alias:_},k)})}else if("shopnote_detail"===e)o="/"+c+"/shop/shopnote/detail/index?noteAlias="+a.alias;else if("mp_article"===e)o="/"+c+"/shop/shopnote/mparticle/detail/index?noteAlias="+a.alias;else if("hotellist"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(v);else if("recharge_center"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(v);else{if("red-package"===e)return wx.showRedPackage({url:v}),{};"member_code"===e?o="/"+c+"/member-code/index":"vipcenter"===e?o="/"+c+"/shop/levelcenter/free/index":"weapp_marketing_page"===e||"marketing_page"===e?o="/"+c+"/ext-marketing-page/index?id="+(x.id||""):"storelist"===e||"nearby_store_way"===e?o="/"+c+"/shop/physical-store/index":"goods_classify"===e&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(v))}return Object(s.a)(t)||d||(o=r.a.add(o,t)),{url:o,isTab:d,isReLaunch:p,dmcExtra:m}}!function(){try{Promise.all([p.route.readRoute("AllGoodsList"),p.route.readRoute("GoodsTag")]).then(e=>{var[a,t]=e;g=a.path,u=t.path})}catch(e){}}()}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js'});require("packages/async-minor/components/shop-pop-manager/components/shop-ad/index.js");$gwx57_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_38 || [];
function gz$gwx57_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'account-wx-login'])
Z([3,'closePopup'])
Z([1,true])
Z([3,'background-color: transparent;'])
Z(z[3])
Z(z[2])
Z([3,'background-color: rgba(0, 0, 0, .6);'])
Z([[7],[3,'visible']])
Z([3,'160'])
Z([[7],[3,'popupCustomImage']])
Z(z[2])
Z([3,'c-sign__form'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_38=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_38_1()
var lKH=_n('c')
_rz(z,lKH,'id',0,e,s,gg)
_(r,lKH)
var aLH=_mz(z,'a',['bind:close',1,'closeOnClickOverlay',1,'customContainerStyle',2,'customStyle',3,'lockScroll',4,'overlayStyle',5,'show',6,'zIndex',7],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,9,e,s,gg)){tMH.wxVkey=1
}
else{tMH.wxVkey=2
var eNH=_n('b')
_rz(z,eNH,'class',11,e,s,gg)
_(tMH,eNH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
_(r,aLH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'] = [$gwx57_XC_38, './packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml'] = $gwx57_XC_38( './packages/async-minor/components/shop-pop-manager/components/sign-popup/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/sign-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js";define("packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("k/40",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"k/40":function(e,i,s){s.r(i);var t=s("Fcif"),o=s("rqVN"),a=s("RY8z"),n=s("eCH0"),c=s("asq2"),h=s("3cdT"),r=s("JxL/"),g=s("Yfvy"),p=s("KDJo"),u=s("9Bnu"),d=getApp(),{logger:l}=d;Object(o.b)({behaviors:[c.a,r.a],properties:{source:{type:Number,value:null}},data:{popupCustomImage:"",visible:!1,chechinId:null,canSign:!0,isAuthorized:!1},attached(){this.cloudLoggerInfo=Object(g.b)("shop_ad_pop",Object(t.a)({},this.getCloudLoggerInfo("check_in",{isCustom:this.popupCustomImage?"是":"否"}))),this.canShowCheckinPopup()},methods:{subscribeSignMessage(e){var{source:i}=this.data,s=this;Object(n.e)({scene:n.a.SIGN,subscribePage:h.e[i],subscribeType:"签到提醒",authorizationType:"sign",windowType:"micro_sign_message",options:{next:e,onShowTips:()=>{s.triggerEvent("toggle-subscribe-mask",!0)},onCloseTips:()=>{s.triggerEvent("toggle-subscribe-mask",!1),e()}}})},getAdImageInfo:()=>"https://img01.yzcdn.cn/public_files/2019/08/21/75c16648a9226541a656f22357aee9bf.png",canShowCheckinPopup(){d.request({path:"wscump/checkin/show_checkin_page_v2.json"}).then(e=>{var i,s,{isShow:o,checkinId:a}=e,n=null!=(i=null==(s=e.popUpWindowDTO)?void 0:s.pictureUrl)?i:"";if(o){var c=()=>{this.setYZData({visible:!0,checkinId:a,popupCustomImage:n}),l&&l.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:d.getKdtId(),params:Object(t.a)({component:"popup_ad",isCustom:n?"是":"否"},this.cloudLoggerInfo)})};Object(u.a)().then(e=>{var i=e.mobile;this.setYZData({isAuthorized:i}),c()}).catch(()=>{c()})}else this.onOtherClose()}).catch(e=>{this.onOtherClose()})},closePopup(){this.onClickClose()},doCheckin(){var{checkinId:e,canSign:i,isAuthorized:s}=this.data;return i?s?(wx.showLoading({title:"签到中"}),this.setYZData({canSign:!1}),d.request({path:"wscump/checkin/checkinV2.json",query:{checkinId:e}}).then(e=>{wx.hideLoading();var i=i=>{var{shopMetaInfo:s={}}=i,t=d.db.set({res:e}),o=()=>{a.a.navigate({url:"/packages/shop/ump/sign-in/index?&dbid="+t})};this.onOtherClose(),Object(p.c)(s)?this.subscribeSignMessage(o):o()};d.getShopInfo().then(i).catch(i)}).catch(e=>{wx.hideLoading(),this.setYZData({canSign:!0}),wx.showToast({title:e.msg||"签到失败",icon:"none",duration:1e3})}),void(d.logger&&d.logger.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:d.getKdtId(),params:Object(t.a)({component:"popup_ad",isCustom:this.popupCustomImage?"是":"否"},this.cloudLoggerInfo)}))):a.a.navigate({url:"/packages/shop/ump/sign-in/index"}):wx.showLoading({title:"签到中，请稍等"})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js'});require("packages/async-minor/components/shop-pop-manager/components/sign-popup/index.js");$gwx57_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_39 || [];
function gz$gwx57_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-item custom-class '],[[2,'?:'],[[7],[3,'disabled']],[1,'coupon-item-disabled'],[1,'']]])
Z([[6],[[7],[3,'coupon']],[3,'unit']])
Z([[2,'!'],[[7],[3,'disabled']]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_39=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_39_1()
var oPH=_n('view')
_rz(z,oPH,'class',0,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,1,e,s,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(oPH,oRH)
if(_oz(z,2,e,s,gg)){oRH.wxVkey=1
}
xQH.wxXCkey=1
oRH.wxXCkey=1
_(r,oPH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'] = [$gwx57_XC_39, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml'] = $gwx57_XC_39( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FhX9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FhX9:function(e,t,s){s.r(t);var a=s("Fcif"),r=s("rqVN"),o=s("ayAB"),i=s("3cdT"),c=s("RY8z"),n=s("Yfvy"),u=s("eCH0"),d=getApp(),{logger:p}=d,g=11,l={KEY:1,VALUE:"card"},b={KEY:2,VALUE:"code"};Object(r.b)({externalClasses:["custom-class"],properties:{disabled:{type:Boolean,default:!1},coupon:{type:Object,default:()=>({})},source:{type:Number,value:null},kdtId:Number},methods:{subscribeMessage(){var e=this,{source:t}=e.data;Object(u.e)({scene:u.a.COUPON,subscribePage:i.e[t],subscribeType:"进店有礼",authorizationType:"coupon",windowType:"micro_visit_gift",options:{next:e.handleUse.bind(this),onShowTips:()=>{e.triggerEvent("toggle-subscribe-mask",!0)},onCloseTips:()=>{e.triggerEvent("toggle-subscribe-mask",!1),e.handleUse()}}})},handleUse(){this.sendUseLogger();var{fetchId:e,activityType:t,activityTypeGroup:s}=this.data.coupon;if(t!==g){var a="card";s===l.KEY&&(a=l.VALUE),s===b.KEY&&(a=b.VALUE),Object(o.a)({couponId:e,groupType:a,kdtId:this.data.kdtId}).then(e=>{var{weappUrl:t,isSwitchTab:s}=e,a=s?"switchTab":"navigate";c.a[a]({url:t})}).catch(e=>{var{msg:t}=e;wx.showToast({title:t,icon:"none"})})}else c.a.navigate({url:"/packages/groupbuying/buyer-trade/buying/index?from_coupon=1"})},sendUseLogger(){var{openId:e}=getApp().getUserInfoSync(),t=getCurrentPages(),s={open_id:e},r=Object(n.b)("shop_ad_pop",{ad_name:"进店有礼弹窗",page_url:t[t.length-1].route});p&&p.log({et:"click",ei:"Ad_Click",en:"图片广告打开次数",si:d.getKdtId(),params:Object(a.a)({component:"popup_ad"},s,r)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-item/index.js");$gwx57_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_40 || [];
function gz$gwx57_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-list coupon-list-'],[[6],[[7],[3,'detail']],[3,'showType']]])
Z([[6],[[6],[[7],[3,'detail']],[3,'fetchedCoupons']],[3,'length']])
Z([3,'coupon'])
Z([[6],[[7],[3,'detail']],[3,'fetchedCoupons']])
Z([[6],[[7],[3,'coupon']],[3,'id']])
Z([3,'onClose'])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'coupon']])
Z([3,'coupon-list__item'])
Z([[6],[[7],[3,'detail']],[3,'kdtId']])
Z([[7],[3,'source']])
Z([[6],[[7],[3,'detail']],[3,'subTitle']])
Z([[6],[[6],[[7],[3,'detail']],[3,'payCoupons']],[3,'length']])
Z(z[2])
Z([[6],[[7],[3,'detail']],[3,'payCoupons']])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([1,true])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_40=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_40_1()
var cTH=_n('view')
_rz(z,cTH,'class',0,e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,1,e,s,gg)){hUH.wxVkey=1
var oXH=_v()
_(hUH,oXH)
var lYH=function(t1H,aZH,e2H,gg){
var o4H=_mz(z,'a',['bind:close',5,'bind:toggle-subscribe-mask',1,'coupon',2,'customClass',3,'kdtId',4,'source',5],[],t1H,aZH,gg)
_(e2H,o4H)
return e2H
}
oXH.wxXCkey=4
_2z(z,3,lYH,e,s,gg,oXH,'coupon','index','{{ coupon.id }}')
}
var oVH=_v()
_(cTH,oVH)
if(_oz(z,11,e,s,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(cTH,cWH)
if(_oz(z,12,e,s,gg)){cWH.wxVkey=1
var x5H=_v()
_(cWH,x5H)
var o6H=function(c8H,f7H,h9H,gg){
var cAI=_mz(z,'a',['bind:close',16,'bind:toggle-subscribe-mask',1,'coupon',2,'customClass',3,'disabled',4,'kdtId',5,'source',6],[],c8H,f7H,gg)
_(h9H,cAI)
return h9H
}
x5H.wxXCkey=4
_2z(z,14,o6H,e,s,gg,x5H,'coupon','index','{{ coupon.id }}')
}
hUH.wxXCkey=1
hUH.wxXCkey=3
oVH.wxXCkey=1
cWH.wxXCkey=1
cWH.wxXCkey=3
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'] = [$gwx57_XC_40, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml'] = $gwx57_XC_40( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("JSiW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{JSiW:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{detail:{type:Object,value:{}},source:{type:Number,value:null}},methods:{onClose(){this.triggerEvent("close")},toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/coupon-list/index.js");$gwx57_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_41 || [];
function gz$gwx57_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'detail']],[3,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_41=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_41_1()
var lCI=_v()
_(r,lCI)
if(_oz(z,0,e,s,gg)){lCI.wxVkey=1
}
lCI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'] = [$gwx57_XC_41, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml'] = $gwx57_XC_41( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cWU9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{cWU9:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{detail:{type:Object,value:{}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/error-info/index.js");$gwx57_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_42 || [];
function gz$gwx57_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'gift-container'])
Z([[7],[3,'show']])
Z([1,10000])
Z([[6],[[7],[3,'detail']],[3,'useSelfStyle']])
Z([a,[3,'gift-wrap gift-wrap-'],[[6],[[7],[3,'detail']],[3,'showType']]])
Z([[6],[[7],[3,'detail']],[3,'style']])
Z([[6],[[7],[3,'detail']],[3,'hasCoupon']])
Z(z[0])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'detail']])
Z([[7],[3,'source']])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_42=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_42_1()
var tEI=_mz(z,'a',['bind:close',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var eFI=_n('view')
var bGI=_v()
_(eFI,bGI)
if(_oz(z,4,e,s,gg)){bGI.wxVkey=1
}
var oHI=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,7,e,s,gg)){xII.wxVkey=1
var oJI=_mz(z,'c',['bind:close',8,'bind:toggle-subscribe-mask',1,'detail',2,'source',3],[],e,s,gg)
_(xII,oJI)
}
else{xII.wxVkey=2
var fKI=_n('b')
_rz(z,fKI,'detail',13,e,s,gg)
_(xII,fKI)
}
xII.wxXCkey=1
xII.wxXCkey=3
xII.wxXCkey=3
_(eFI,oHI)
bGI.wxXCkey=1
_(tEI,eFI)
_(r,tEI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'] = [$gwx57_XC_42, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml'] = $gwx57_XC_42( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xjpr",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{xjpr:function(e,s,t){t.r(s);var r=t("rqVN"),i=t("eCH0"),o=t("3cdT");Object(r.b)({properties:{show:{type:Boolean,value:!1},detail:{type:Object,value:{}},source:{type:Number,value:null}},data:{showSubscribeMask:!1},methods:{toggleSubscribeMask(e){this.triggerEvent("toggle-subscribe-mask",e.detail)},onClose(){var e=this,{source:s}=this.data;Object(i.e)({scene:i.a.COUPON,subscribePage:o.e[s],subscribeType:"进店有礼",authorizationType:"coupon",windowType:"micro_visit_gift",options:{next:()=>{this.triggerEvent("close")},onShowTips:()=>{e.toggleSubscribeMask({detail:!0})},onCloseTips:()=>{e.toggleSubscribeMask({detail:!1}),this.triggerEvent("close")}}})},toggleRules(){this.triggerEvent("toggleRules",!0)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/gift-pop/index.js");$gwx57_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_43 || [];
function gz$gwx57_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([3,'活动规则'])
Z([1,10002])
Z([[7],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_43=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_43_1()
var hMI=_mz(z,'a',['bind:close',0,'customClass',1,'position',1,'round',2,'show',3,'title',4,'zIndex',5],[],e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,7,e,s,gg)){oNI.wxVkey=1
}
oNI.wxXCkey=1
_(r,hMI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = [$gwx57_XC_43, './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml'] = $gwx57_XC_43( './packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1CT9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"1CT9":function(e,t,r){r.r(t);var a=r("rqVN"),s=getApp();Object(a.b)({properties:{show:{type:Boolean,value:!1},typeRule:{type:String,value:""},shopName:{type:String,value:"本店铺"}},data:{curShopName:""},attached(){var{shop_name:e}=s.getShopInfoSync();this.setYZData({curShopName:e})},methods:{onClose(){this.triggerEvent("toggleRules",!1)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/components/rule-pop/index.js");$gwx57_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_44 || [];
function gz$gwx57_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'visit-gift-container'])
Z([[7],[3,'showCouponIcon']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'handleLogin'])
Z([3,'closeVisitGift'])
Z([3,'toggleSubscribeMask'])
Z([3,'showRule'])
Z([[7],[3,'detail']])
Z([[7],[3,'showGiftPop']])
Z([[7],[3,'source']])
Z(z[6])
Z([[6],[[7],[3,'detail']],[3,'shopName']])
Z([[7],[3,'ruleVisible']])
Z([[6],[[7],[3,'detail']],[3,'typeRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_44=true;
var x=['./packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_44_1()
var oPI=_n('view')
_rz(z,oPI,'class',0,e,s,gg)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,1,e,s,gg)){lQI.wxVkey=1
var aRI=_mz(z,'c',['authTypeList',2,'bind:next',1],[],e,s,gg)
_(lQI,aRI)
}
var tSI=_mz(z,'a',['bind:close',4,'bind:toggle-subscribe-mask',1,'bind:toggleRules',2,'detail',3,'show',4,'source',5],[],e,s,gg)
_(oPI,tSI)
var eTI=_mz(z,'b',['bind:toggleRules',10,'shopName',1,'show',2,'typeRule',3],[],e,s,gg)
_(oPI,eTI)
lQI.wxXCkey=1
lQI.wxXCkey=3
_(r,oPI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = [$gwx57_XC_44, './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml'] = $gwx57_XC_44( './packages/async-minor/components/shop-pop-manager/components/visit-gift/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/components/visit-gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js";define("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7Pl9",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7Pl9":function(t,e,o){o.r(e);var i=o("Fcif"),s=o("rqVN"),r=o("BoIy"),a=o("Jth9"),h=o("ayAB"),n=o("3cdT"),c=o("Yfvy"),l=o("JxL/"),d=getApp(),{logger:g}=d;Object(s.b)({behaviors:[l.a],properties:{source:{type:Number,value:null}},data:{showGiftPop:!1,showCouponIcon:!1,ruleVisible:!1,detail:{}},attached(){this.cloudLoggerInfo=Object(c.b)("shop_ad_pop",Object(i.a)({},this.getCloudLoggerInfo("enter_shop"))),this.joinVisitGift()},detached(){this.iconController&&this.iconController.destroy(this)},methods:{getAdImageInfo:()=>"",sendViewLogger(){g&&g.log({et:"view",ei:"Ad_view",en:"图片广告曝光",si:d.getKdtId(),params:Object(i.a)({component:"popup_ad"},this.cloudLoggerInfo)})},joinVisitGift(t){void 0===t&&(t=!1);var{source:e}=this.data,o=d.getKdtId();Object(h.b)(e).then(t=>{var e=Object(a.a)(t,o);this.setYZData({showGiftPop:!0,detail:e}),this.sendViewLogger()}).catch(e=>{var i,{code:s}=e;if(t||s===n.c.ASYNC_SEND){var h=Object(a.a)({},o,s);return this.setYZData({showGiftPop:!0,detail:h}),void this.sendViewLogger()}s===n.c.BIND_MOBILE&&(this.setYZData({showCouponIcon:!0}),this.iconController=null==(i=new r.a)?void 0:i.setIcon(this,{priority:70,height:48,cb:[t=>{this.setYZData({bottom:t+"px"})},t=>{this.setYZData({goaway:t})}]}));this.triggerEvent("close-pop",{currentShow:this.data.showCouponIcon})})},closeVisitGift(t,e){void 0===e&&(e=!1),this.setYZData({showGiftPop:!1}),e||this.triggerEvent("close-pop",{currentShow:!1,isRealClose:!0})},showRule(t){this.setYZData({ruleVisible:t.detail})},handleLogin(){this.setYZData({showCouponIcon:!1}),this.joinVisitGift(!0)},toggleSubscribeMask(t){this.triggerEvent("toggle-subscribe-mask",t.detail)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js'});require("packages/async-minor/components/shop-pop-manager/components/visit-gift/index.js");$gwx57_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_45 || [];
function gz$gwx57_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-pop-manager'])
Z([3,'toggleSubscribeMask'])
Z([[7],[3,'showSubscribeMask']])
Z([1,10010])
Z([[7],[3,'showOrderPayPromptPopup']])
Z([3,'handleClosePop'])
Z([[7],[3,'pageSource']])
Z([[7],[3,'showShopAd']])
Z(z[5])
Z([[7],[3,'popPosition']])
Z([[7],[3,'showVisitGift']])
Z(z[5])
Z(z[1])
Z([[7],[3,'source']])
Z([[7],[3,'showMarketingPage']])
Z([[7],[3,'activeUmpId']])
Z(z[5])
Z(z[13])
Z([[7],[3,'showSignPop']])
Z(z[5])
Z(z[1])
Z(z[13])
Z([[7],[3,'showMemberGuide']])
Z(z[5])
Z([[7],[3,'showCustomerRebuy']])
Z(z[5])
Z(z[1])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_45=true;
var x=['./packages/async-minor/components/shop-pop-manager/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_45_1()
var oVI=_n('view')
_rz(z,oVI,'class',0,e,s,gg)
var o4I=_mz(z,'h',['bind:close',1,'show',1,'zIndex',2],[],e,s,gg)
_(oVI,o4I)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,4,e,s,gg)){xWI.wxVkey=1
var l5I=_mz(z,'e',['bind:close-pop',5,'source',1],[],e,s,gg)
_(xWI,l5I)
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,7,e,s,gg)){oXI.wxVkey=1
var a6I=_mz(z,'c',['bind:close-pop',8,'popPosition',1],[],e,s,gg)
_(oXI,a6I)
}
var fYI=_v()
_(oVI,fYI)
if(_oz(z,10,e,s,gg)){fYI.wxVkey=1
var t7I=_mz(z,'b',['bind:close-pop',11,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(fYI,t7I)
}
var cZI=_v()
_(oVI,cZI)
if(_oz(z,14,e,s,gg)){cZI.wxVkey=1
var e8I=_mz(z,'f',['activeUmpId',15,'bind:close-pop',1,'source',2],[],e,s,gg)
_(cZI,e8I)
}
var h1I=_v()
_(oVI,h1I)
if(_oz(z,18,e,s,gg)){h1I.wxVkey=1
var b9I=_mz(z,'a',['bind:close-pop',19,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(h1I,b9I)
}
var o2I=_v()
_(oVI,o2I)
if(_oz(z,22,e,s,gg)){o2I.wxVkey=1
var o0I=_n('d')
_rz(z,o0I,'bind:close-pop',23,e,s,gg)
_(o2I,o0I)
}
var c3I=_v()
_(oVI,c3I)
if(_oz(z,24,e,s,gg)){c3I.wxVkey=1
var xAJ=_mz(z,'g',['bind:close-pop',25,'bind:toggle-subscribe-mask',1,'source',2],[],e,s,gg)
_(c3I,xAJ)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
fYI.wxXCkey=3
cZI.wxXCkey=1
cZI.wxXCkey=3
h1I.wxXCkey=1
h1I.wxXCkey=3
o2I.wxXCkey=1
o2I.wxXCkey=3
c3I.wxXCkey=1
c3I.wxXCkey=3
_(r,oVI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/shop-pop-manager/index.wxml'] = [$gwx57_XC_45, './packages/async-minor/components/shop-pop-manager/index.wxml'];else __wxAppCode__['packages/async-minor/components/shop-pop-manager/index.wxml'] = $gwx57_XC_45( './packages/async-minor/components/shop-pop-manager/index.wxml' );
	;__wxRoute = "packages/async-minor/components/shop-pop-manager/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/shop-pop-manager/index.js";define("packages/async-minor/components/shop-pop-manager/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wU7m",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wU7m:function(e,t,r){r.r(t);var s=r("Fcif"),a=r("rqVN"),o=r("91TL"),i=r("Eagg"),p=r("JxL/"),h=r("Yfvy");var u=getApp(),n="pop_ad",d="check_in",c="enter_shop",g="member_guide",m="payment_reminders",b="ump_conference",l="member_repurchase_coupon",f={[m]:"showOrderPayPromptPopup",[n]:"showShopAd",[d]:"showSignPop",[c]:"showVisitGift",[g]:"showMemberGuide",[b]:"showMarketingPage",[l]:"showCustomerRebuy"},_=1,P=2,S=4,v=5,w={[_]:"home",[S]:"micro"},x={[_]:1,[S]:2,[v]:4},O={1:"SHOP_HOME",2:"ITEM_DETAIL",4:"MICRO",5:"GOODS_LIST"},I=[n,d,c,g,m,b,l];Object(a.b)({behaviors:[p.a],properties:{source:{type:Number,value:null,observer(e){this.setPopPosition(e)}}},data:{showOrderPayPromptPopup:!1,showShopAd:!1,showVisitGift:!1,showMarketingPage:!1,showSignPop:!1,showMemberGuide:!1,order:[],currentIndex:0,pageSource:"",popPosition:x[_],showSubscribeMask:!1,activeUmpId:0},methods:{getAdImageInfo(){return this.image_url},setPopPosition(e){this.setYZData({popPosition:x[e]})},handleClosePop(e){var t,r,a=getApp(),{logger:o}=a,i=(t=e.detail,r=typeof t,null!=t&&("object"==r||"function"==r)),{currentShow:p=!1,image_url:u="",isRealClose:n=!1}=i?e.detail:{currentShow:e.detail||!1},{currentIndex:d,order:c}=this.data,g=c[d],m=c[d+1],b=f[g],l=f[m],_=!0;if(n){this.image_url=u;var P=Object(h.b)("shop_ad_pop",Object(s.a)({},this.getCloudLoggerInfo(g)));o&&o.log({et:"click",ei:"Ad_Close",en:"关闭弹框广告",si:a.getKdtId(),params:Object(s.a)({component:"popup_ad"},P)})}this.isPageShopAdNeedsMaxNumbers&&n&&this.pageMaxNumbers&&-1!==I.indexOf(g)&&this.currentShopAdIndex++,this.pageMaxNumbers&&this.currentShopAdIndex===this.pageMaxNumbers&&(_=!1),setTimeout(()=>{this.setYZData({currentIndex:d+1,[b]:p,[l]:_})},1e3)},initData(e){var t=e[0],r=f[t],{source:s=""}=this.data,a=O[s];this.setYZData({order:e,currentIndex:0,pageSource:a,[r]:!0})},getDefaultKeys(){var{source:e=""}=this.data,t=Object(i.e)();return+e===P&&1177===t?[]:e===v?[n]:e===S?[n,m,c]:e===_?[n,d,c,g,m,b,l]:[m,c]},getOrder(){var{source:e="",popPosition:t}=this.data,r=e=>{try{return JSON.parse(e)}catch(e){throw new Error("pop ads ump_confrerence ext ext parse error")}};if(e!==_&&e!==S){var s=this.getDefaultKeys();this.initData(s)}else{var a=this.getDefaultKeys();Object(o.a)({keys:a,popPosition:t}).then(e=>{var t=[];e.filter(e=>1===e.status).sort((e,t)=>e.sort-t.sort).forEach((e,r)=>{t[r]=e.popType}),e.filter(e=>1===e.status).some(e=>!!e.ext&&(this.setData({activeUmpId:Number(r(e.ext).id)}),!0)),this.initData(t)}).catch(()=>{this.initData(a)})}},toggleSubscribeMask(e){this.setYZData({showSubscribeMask:e.detail})}},attached(){var e=this;this.currentShopAdIndex=0,u.getShopConfigData().then(function(t){void 0===t&&(t={});var{shop_ad_numbers_for_pages:r="{}"}=t,{source:s}=e.data;try{e.pageMaxNumbers=(JSON.parse(r)||{})[w[s]]}catch(e){}e.isPageShopAdNeedsMaxNumbers=!0,e.getOrder()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/shop-pop-manager/index.js'});require("packages/async-minor/components/shop-pop-manager/index.js");$gwx57_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_46 || [];
function gz$gwx57_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_46=true;
var x=['./packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_46_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'] = [$gwx57_XC_46, './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml'] = $gwx57_XC_46( './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js";define("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("2Snq",{"2Snq":function(t,a){Component({options:{addGlobalClass:!0},data:{comment:""},methods:{onCommentChanged(t){var a=t.detail.value;this.setData({comment:a})},handleTapCommentBtn(){var{comment:t}=this.data;t&&(this.triggerEvent("addcomment",t),this.setData({comment:""}))}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js'});require("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-bar/index.js");$gwx57_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_47 || [];
function gz$gwx57_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'comment']],[3,'commentList']],[[6],[[6],[[7],[3,'comment']],[3,'commentList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_47=true;
var x=['./packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_47_1()
var cDJ=_v()
_(r,cDJ)
if(_oz(z,0,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'] = [$gwx57_XC_47, './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml'] = $gwx57_XC_47( './packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js";define("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("NWSB",{NWSB:function(e,t){Component({options:{addGlobalClass:!0},properties:{comment:Object,index:Number},data:{comment:""},methods:{handleClickCommentHeart(){var{comment:e,index:t}=this.data;this.triggerEvent("tapheart",{comment:e,index:t})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js'});require("packages/async-minor/components/showcase/captain-components/feature-video/components/comment-item/index.js");$gwx57_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_48 || [];
function gz$gwx57_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_48=true;
var x=['./packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'] = [$gwx57_XC_48, './packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml'] = $gwx57_XC_48( './packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js";define("packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("mEXe",{mEXe:function(t,e){Component({options:{addGlobalClass:!0},properties:{good:Object},data:{comment:""},methods:{onCommentChanged(t){var e=t.detail.value;this.setData({comment:e})},handleTapCommentBtn(){var{comment:t}=this.data;t&&this.triggerEvent("comment",t)}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js'});require("packages/async-minor/components/showcase/captain-components/feature-video/components/goods-item/index.js");$gwx57_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_49 || [];
function gz$gwx57_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feat-video'])
Z([3,'handlePlay'])
Z([3,'capVideo'])
Z([[6],[[7],[3,'video']],[3,'displayCoverUrl']])
Z([[7],[3,'src']])
Z([3,'feat-video__extra-block'])
Z([[6],[[7],[3,'video']],[3,'itemList']])
Z([3,'good'])
Z(z[6])
Z([3,'id'])
Z([[7],[3,'good']])
Z([[6],[[7],[3,'comments']],[3,'length']])
Z([3,'feat-video__comments-block'])
Z([[7],[3,'loadingComments']])
Z([3,'handleScrollComments'])
Z([3,'feat-video__comments-scroll'])
Z([1,true])
Z([3,'commentIndex'])
Z([3,'commentItem'])
Z([[7],[3,'comments']])
Z(z[9])
Z([3,'handleTapHeart'])
Z([[7],[3,'commentItem']])
Z([[7],[3,'commentIndex']])
Z([3,'handleAddComment'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_49=true;
var x=['./packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_49_1()
var cGJ=_n('view')
_rz(z,cGJ,'class',0,e,s,gg)
var oHJ=_mz(z,'a',['bind:play',1,'class',1,'poster',2,'src',3],[],e,s,gg)
_(cGJ,oHJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',5,e,s,gg)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,6,e,s,gg)){aJJ.wxVkey=1
var eLJ=_v()
_(aJJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('b')
_rz(z,cRJ,'good',10,xOJ,oNJ,gg)
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=4
_2z(z,8,bMJ,e,s,gg,eLJ,'good','index','id')
}
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,11,e,s,gg)){tKJ.wxVkey=1
var hSJ=_n('view')
_rz(z,hSJ,'class',12,e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,13,e,s,gg)){oTJ.wxVkey=1
}
var cUJ=_mz(z,'scroll-view',['bindscrolltolower',14,'class',1,'scrollY',2],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'c',['bind:tapheart',21,'comment',1,'index',2],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,19,lWJ,e,s,gg,oVJ,'commentItem','commentIndex','id')
_(hSJ,cUJ)
oTJ.wxXCkey=1
_(tKJ,hSJ)
}
var x3J=_n('d')
_rz(z,x3J,'bind:addcomment',24,e,s,gg)
_(lIJ,x3J)
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(cGJ,lIJ)
_(r,cGJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = [$gwx57_XC_49, './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/feature-video/index.wxml'] = $gwx57_XC_49( './packages/async-minor/components/showcase/captain-components/feature-video/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/feature-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/feature-video/index.js";define("packages/async-minor/components/showcase/captain-components/feature-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pp4/",Object.assign({},require("~/v.js").modules,{"pp4/":function(e,t,i){i.r(t);var n=i("DXKY");Component({type:"feature-video",options:{addGlobalClass:!0},properties:{poster:String,objectFit:{type:String,value:"contain"},src:String,video:Object,comments:Array,loadingComments:Boolean,loadingCommentsFinished:Boolean},data:{src:"",poster:"",countUrl:"",videoId:"",comment:""},attached(){this.initEvents()},methods:{initEvents(){n.a.on("pauseOtherVideo",e=>{this!==e&&this.selectComponent(".capVideo").pause()})},handlePlay(e){n.a.trigger("pauseOtherVideo",this),this.triggerEvent("play",e)},handleAddComment(e){this.triggerEvent("addcomment",e)},handleScrollComments(e){this.data.loadingCommentsFinished||this.triggerEvent("loadcomments",e)},handleTapHeart(e){this.triggerEvent("tapheart",e)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/feature-video/index.js'});require("packages/async-minor/components/showcase/captain-components/feature-video/index.js");$gwx57_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_50 || [];
function gz$gwx57_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'redirectType']],[1,2]])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuy'])
Z([a,[3,'goods__btn-wrap goods__btn-wrap--type-'],[[7],[3,'type']],[3,' btn-wrap-class '],[[7],[3,'buttonSize']]])
Z([[7],[3,'extraData']])
Z([3,'navigate'])
Z([a,[3,'/pages/goods/detail/index?alias\x3d'],[[7],[3,'alias']]])
Z([3,'miniProgram'])
Z([[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'buttonText',[[7],[3,'buttonText']]]],[[8],'themeColor',[1,'var(--icon, #323233)']]])
Z([3,'button-content'])
Z([1,true])
Z([3,'btn-userinfo'])
Z(z[2])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4]])
Z(z[8])
Z(z[9])
Z(z[9])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([3,'btn-{type} icon-btn'])
Z([[7],[3,'themeColor']])
Z([3,'van-icon'])
Z([3,'cart-circle-o'])
Z([[2,'=='],[[7],[3,'type']],[1,2]])
Z([3,'btn-2 icon-btn'])
Z(z[19])
Z(z[20])
Z([3,'add-o'])
Z([[2,'=='],[[7],[3,'type']],[1,3]])
Z([3,'cap-btn btn-3'])
Z([3,'van-button'])
Z([3,'danger'])
Z([[2,'=='],[[7],[3,'type']],[1,4]])
Z([3,'cap-btn btn-4'])
Z(z[29])
Z([[2,'=='],[[7],[3,'type']],[1,5]])
Z(z[23])
Z(z[19])
Z(z[20])
Z([3,'add'])
Z([[2,'=='],[[7],[3,'type']],[1,6]])
Z(z[23])
Z(z[19])
Z(z[20])
Z([3,'shopping-cart-o'])
Z([[2,'=='],[[7],[3,'type']],[1,7]])
Z([3,'cap-btn btn-7'])
Z(z[29])
Z(z[30])
Z([[2,'=='],[[7],[3,'type']],[1,8]])
Z([3,'cap-btn btn-8'])
Z(z[29])
Z([[2,'=='],[[7],[3,'type']],[1,9]])
Z([3,'btn-9'])
Z(z[29])
Z(z[30])
Z([[2,'=='],[[7],[3,'type']],[1,10]])
Z([3,'btn-10 cap-btn'])
Z(z[29])
Z(z[30])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_50=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'];d_[x[0]]={}
d_[x[0]]["button-content"]=function(e,s,r,gg){
var z=gz$gwx57_XC_50_1()
var b=x[0]+':button-content'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,17,e,s,gg)){oB.wxVkey=1
var aL=_mz(z,'a',['class',18,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(oB,aL)
}
var xC=_v()
_(r,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var tM=_mz(z,'a',['class',23,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(xC,tM)
}
var oD=_v()
_(r,oD)
if(_oz(z,27,e,s,gg)){oD.wxVkey=1
var eN=_mz(z,'b',['class',28,'customClass',1,'type',2],[],e,s,gg)
_(oD,eN)
}
var fE=_v()
_(r,fE)
if(_oz(z,31,e,s,gg)){fE.wxVkey=1
var bO=_mz(z,'b',['class',32,'customClass',1],[],e,s,gg)
_(fE,bO)
}
var cF=_v()
_(r,cF)
if(_oz(z,34,e,s,gg)){cF.wxVkey=1
var oP=_mz(z,'a',['class',35,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(cF,oP)
}
var hG=_v()
_(r,hG)
if(_oz(z,39,e,s,gg)){hG.wxVkey=1
var xQ=_mz(z,'a',['class',40,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(hG,xQ)
}
var oH=_v()
_(r,oH)
if(_oz(z,44,e,s,gg)){oH.wxVkey=1
var oR=_mz(z,'b',['class',45,'customClass',1,'type',2],[],e,s,gg)
_(oH,oR)
}
var cI=_v()
_(r,cI)
if(_oz(z,48,e,s,gg)){cI.wxVkey=1
var fS=_mz(z,'b',['class',49,'customClass',1],[],e,s,gg)
_(cI,fS)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,51,e,s,gg)){oJ.wxVkey=1
var cT=_mz(z,'b',['class',52,'customClass',1,'type',2],[],e,s,gg)
_(oJ,cT)
}
var lK=_v()
_(r,lK)
if(_oz(z,55,e,s,gg)){lK.wxVkey=1
var hU=_mz(z,'b',['class',56,'customClass',1,'type',2],[],e,s,gg)
_(lK,hU)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_50_1()
var f5J=_v()
_(r,f5J)
if(_oz(z,0,e,s,gg)){f5J.wxVkey=1
var c6J=_mz(z,'navigator',['appId',1,'catch:tap',1,'class',2,'extraData',3,'openType',4,'path',5,'target',6],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
var o8J=_oz(z,9,e,s,gg)
var c9J=_gd(x[0],o8J,e_,d_)
if(c9J){
var o0J=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
h7J.wxXCkey=3
c9J(o0J,o0J,h7J,gg)
gg.f=cur_globalf
}
else _w(o8J,x[0],1,323)
_(f5J,c6J)
}
else{f5J.wxVkey=2
var lAK=_mz(z,'view',['btnClass',11,'catch:tap',1,'class',2],[],e,s,gg)
var aBK=_v()
_(lAK,aBK)
var tCK=_oz(z,15,e,s,gg)
var eDK=_gd(x[0],tCK,e_,d_)
if(eDK){
var bEK=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
aBK.wxXCkey=3
eDK(bEK,bEK,aBK,gg)
gg.f=cur_globalf
}
else _w(tCK,x[0],1,599)
_(f5J,lAK)
}
f5J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'] = [$gwx57_XC_50, './packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml'] = $gwx57_XC_50( './packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4Uf0",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"4Uf0":function(e,r,t){t.r(r);var a=t("u55p");Component({options:{addGlobalClass:!0},externalClasses:["btn-wrap-class"],behaviors:[a.a],properties:{type:{type:Number,value:1},buttonText:String,redirectType:Number,appId:String,alias:String,extraData:{type:Object,value:{}},buttonSize:String,needWxAuth:{type:Boolean,value:!0}},methods:{handleGoodsBuy(){var{redirectType:e}=this.data;0!=(1&e)&&(this.triggerEvent("user-authorize-change",!1),this.triggerEvent("buy"))},handleUserAuthorizeOpen(){this.triggerEvent("user-authorize-change",!0)},handleUserAuthorizeClose(){this.triggerEvent("user-authorize-change",!1)},handleTap(){}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index.js");$gwx57_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_51 || [];
function gz$gwx57_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'corner-mark-wrap'])
Z([[2,'!='],[[7],[3,'type']],[1,4]])
Z([a,[3,'corner-mark corner-mark--icon corner-mark--'],[[7],[3,'type']],[3,' mark-type-class']])
Z([[7],[3,'themeColor']])
Z([3,'van-icon'])
Z([[7],[3,'iconName']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_51=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_51_1()
var xGK=_n('view')
_rz(z,xGK,'class',0,e,s,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,1,e,s,gg)){oHK.wxVkey=1
var fIK=_mz(z,'a',['class',2,'color',1,'customClass',2,'name',3],[],e,s,gg)
_(oHK,fIK)
}
else{oHK.wxVkey=2
}
oHK.wxXCkey=1
oHK.wxXCkey=3
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'] = [$gwx57_XC_51, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml'] = $gwx57_XC_51( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("6fLh",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"6fLh":function(e,a,s){s.r(a);var r=s("u55p"),t=s("Xq7Z");Component({options:{addGlobalClass:!0},externalClasses:["mark-type-class","back-type-class"],behaviors:[r.a],properties:{type:{type:Number,value:1},markImage:String},data:{iconName:""},attached(){var{type:e}=this.data;4!=+e&&this.setData({iconName:t.c[e]})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-corner-mark/index.js");$gwx57_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_52 || [];
function gz$gwx57_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'goodsInfo']],[3,'showExtra']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_52=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_52_1()
var hKK=_v()
_(r,hKK)
if(_oz(z,0,e,s,gg)){hKK.wxVkey=1
}
hKK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'] = [$gwx57_XC_52, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml'] = $gwx57_XC_52( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("FZo7",{FZo7:function(o,e){Component({options:{addGlobalClass:!0},properties:{goodsInfo:{type:Object,value:{},observer(){}}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index.js");$gwx57_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_53 || [];
function gz$gwx57_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'photo '],[[7],[3,'photoClass']],[3,' '],[[2,'?:'],[[7],[3,'skeletonShow']],[1,'photo-skeleton-bg'],[1,'']],[3,' photo-class']])
Z([[7],[3,'photoStyle']])
Z([3,'tag-info'])
Z([3,'corner-mark'])
Z([3,'label'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_53=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_53_1()
var cMK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNK=_n('slot')
_rz(z,oNK,'name',2,e,s,gg)
_(cMK,oNK)
var lOK=_n('slot')
_rz(z,lOK,'name',3,e,s,gg)
_(cMK,lOK)
var aPK=_n('slot')
_rz(z,aPK,'name',4,e,s,gg)
_(cMK,aPK)
_(r,cMK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = [$gwx57_XC_53, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml'] = $gwx57_XC_53( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2HgI",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2HgI":function(t,e,o){o.r(e);var a=o("a1Mm"),s=o("RC6s"),l=o("Xq7Z");Component({behaviors:[s.a],options:{addGlobalClass:!0,multipleSlots:!0},externalClasses:["photo-class","image-class"],properties:{layout:Number,imageUrl:{type:String,observer(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl();this.setData({curImageUrl:t,skeletonShow:e})}},soldoutFlag:String,imageFillStyle:{type:Number,value:2},imageRatio:{type:Number,value:1},isSoldout:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},isEnd:{type:Boolean,value:!1,observer(){this.setData({photoClass:this.computePhotoClass()})}},hideImageStatus:Boolean,isWaterfall:Boolean,goodsInfo:Object},data:{imageFillMode:"aspectFit",photoClass:"",photoStyle:null,curImageUrl:"",skeletonShow:!0,couponData:{},containerStyle:""},attached(){var{curImageUrl:t,skeletonShow:e}=this.computeImageUrl(),{goodsInfo:o}=this.data;this.setData({imageFillMode:this.computeImageFillMode(),photoClass:this.computePhotoClass(),photoStyle:this.computePhotoStyle(),curImageUrl:t,skeletonShow:e,couponData:o&&o.couponData})},ready(){var{goodsInfo:t,layout:e}=this.data;t&&t.isCoupon&&+e!==l.f.BIG&&this.createSelectorQuery().select("#points-coupon-box").boundingClientRect(t=>{if(t&&t.width){var e=(.9*t.width/165).toFixed(2);this.setData({containerStyle:"transform: scale("+e+")"})}}).exec()},methods:{computeImageUrl(){var{imageUrl:t=l.l,layout:e,goodsInfo:{skeleton:o=!1}}=this.data;if(o)return{skeletonShow:!0,curImageUrl:""};var s="!400x0.jpg";return+e!==l.f.BIG&&+e!==l.f.HYBRID||(s="!730x0.jpg"),{skeletonShow:!1,curImageUrl:Object(a.a)(t,s)}},computeImageFillMode(){var{imageFillStyle:t=2,isWaterfall:e}=this.data;return e?"widthFix":2==+t?"aspectFit":"aspectFill"},computePhotoClass(){var{isSoldout:t,isEnd:e,hideImageStatus:o}=this.data;return o?"":t?"photo--soldout":e?"photo--end":""},computePhotoStyle(){var{imageRatio:t=1,isWaterfall:e,soldoutFlag:o}=this.data,a=t,s="--soldOutBgColor: "+(o?"":"rgba(0, 0, 0, 0.3)")+" ;--soldOutImageUrl: url("+(o||"https://img01.yzcdn.cn/v2/image/wsc-wap/showcase/soldout.png")+");";if(e)return s;var[r,i]=l.e[a].split(":");return"padding-top: "+100*(+i/+r).toFixed(4)+"%; "+s}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-image/index.js");$gwx57_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_54 || [];
function gz$gwx57_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'infoData']],[3,'showPrice']],[[6],[[7],[3,'infoData']],[3,'showOriginPrice']]],[[6],[[7],[3,'infoData']],[3,'showBuyButton']]])
Z([a,[3,'c-goods-layout__info-price custom-class '],[[7],[3,'showcaseClass']],[3,' '],[[7],[3,'containerClass']]])
Z([3,'price-info'])
Z([[7],[3,'priceInfoStyle']])
Z([[7],[3,'isPointsGoods']])
Z([3,'points-price'])
Z([3,'van-icon-exchange'])
Z([3,'exchange'])
Z([3,'points-price__value'])
Z([3,'main-bg'])
Z([[6],[[7],[3,'goodsInfo']],[3,'remainPrice']])
Z(z[8])
Z(z[9])
Z([1,true])
Z([[6],[[7],[3,'infoData']],[3,'showPrice']])
Z([3,'sale-price'])
Z([3,'color: var(--price, #323233)'])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPaidContent']],[[6],[[7],[3,'goodsInfo']],[3,'isFree']]],[[6],[[7],[3,'mediaIconUrlAndFreeText']],[1,1]]])
Z(z[13])
Z([[7],[3,'hasUnit']])
Z([[6],[[7],[3,'goodsInfo']],[3,'isMinPrice']])
Z([3,'price-label'])
Z([[6],[[7],[3,'goodsInfo']],[3,'priceLabel']])
Z([3,'vice-bg'])
Z([3,'price-sign'])
Z([3,'0.5'])
Z([[7],[3,'showSoldNum']])
Z(z[13])
Z([a,[3,'width: 30px; height: '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'infoData']],[3,'textAlignType']],[1,'center']],[[2,'!'],[[6],[[7],[3,'infoData']],[3,'showBuyButton']]]],[1,16],[1,20]],[3,'px;']])
Z([3,'rect'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'infoData']],[3,'showOriginPrice']],[[6],[[7],[3,'goodsInfo']],[3,'originPrice']]],[[2,'?:'],[[7],[3,'showOriginPriceByGoodsInfo']],[[6],[[7],[3,'goodsInfo']],[3,'showOriginPrice']],[1,true]]])
Z([3,'sale-price__origin'])
Z(z[17])
Z(z[21])
Z(z[13])
Z([3,'width: 20px; height: 12px;'])
Z(z[30])
Z([[7],[3,'showItemBuyButton']])
Z([[6],[[7],[3,'goodsInfo']],[3,'alias']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'btnLoad'])
Z([3,'goods__btn-wrap'])
Z([[7],[3,'buttonSize']])
Z([[2,'||'],[[6],[[7],[3,'goodsInfo']],[3,'buttonText']],[[6],[[7],[3,'infoData']],[3,'buttonText']]])
Z([a,[3,'buy-button '],[[2,'?:'],[[7],[3,'isPromotion']],[1,'buy-button--promotion'],[1,'']]])
Z([[7],[3,'extraData']])
Z([3,'buy-button'])
Z([[2,'!'],[[6],[[7],[3,'infoData']],[3,'isPlugin']]])
Z([[7],[3,'redirectType']])
Z([[7],[3,'buyButtonType']])
Z([[7],[3,'goodsInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_54=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_54_1()
var eRK=_v()
_(r,eRK)
if(_oz(z,0,e,s,gg)){eRK.wxVkey=1
var bSK=_n('view')
_rz(z,bSK,'class',1,e,s,gg)
var xUK=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,4,e,s,gg)){oVK.wxVkey=1
var fWK=_n('view')
_rz(z,fWK,'class',5,e,s,gg)
var hYK=_mz(z,'a',['class',6,'name',1],[],e,s,gg)
_(fWK,hYK)
var oZK=_mz(z,'c',['class',8,'color',1],[],e,s,gg)
_(fWK,oZK)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,10,e,s,gg)){cXK.wxVkey=1
var c1K=_mz(z,'c',['class',11,'color',1],[],e,s,gg)
_(cXK,c1K)
}
cXK.wxXCkey=1
cXK.wxXCkey=3
_(oVK,fWK)
}
else{oVK.wxVkey=2
var o2K=_v()
_(oVK,o2K)
if(_oz(z,14,e,s,gg)){o2K.wxVkey=1
var a4K=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,17,e,s,gg)){t5K.wxVkey=1
var e6K=_v()
_(t5K,e6K)
if(_oz(z,18,e,s,gg)){e6K.wxVkey=1
}
else{e6K.wxVkey=2
var x9K=_v()
_(e6K,x9K)
if(_oz(z,20,e,s,gg)){x9K.wxVkey=1
}
var o0K=_v()
_(e6K,o0K)
if(_oz(z,21,e,s,gg)){o0K.wxVkey=1
}
var fAL=_n('slot')
_rz(z,fAL,'name',22,e,s,gg)
_(e6K,fAL)
x9K.wxXCkey=1
o0K.wxXCkey=1
}
var b7K=_v()
_(t5K,b7K)
if(_oz(z,23,e,s,gg)){b7K.wxVkey=1
var cBL=_mz(z,'c',['bg',24,'customClass',1,'opacity',2],[],e,s,gg)
_(b7K,cBL)
}
var o8K=_v()
_(t5K,o8K)
if(_oz(z,27,e,s,gg)){o8K.wxVkey=1
}
e6K.wxXCkey=1
b7K.wxXCkey=1
b7K.wxXCkey=3
o8K.wxXCkey=1
}
else{t5K.wxVkey=2
var hCL=_mz(z,'b',['rectStyle',29,'type',1],[],e,s,gg)
_(t5K,hCL)
}
t5K.wxXCkey=1
t5K.wxXCkey=3
t5K.wxXCkey=3
_(o2K,a4K)
}
var l3K=_v()
_(oVK,l3K)
if(_oz(z,31,e,s,gg)){l3K.wxVkey=1
var oDL=_n('view')
_rz(z,oDL,'class',32,e,s,gg)
var cEL=_v()
_(oDL,cEL)
if(_oz(z,33,e,s,gg)){cEL.wxVkey=1
var oFL=_v()
_(cEL,oFL)
if(_oz(z,34,e,s,gg)){oFL.wxVkey=1
}
oFL.wxXCkey=1
}
else{cEL.wxVkey=2
var lGL=_mz(z,'b',['rectStyle',36,'type',1],[],e,s,gg)
_(cEL,lGL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
_(l3K,oDL)
}
o2K.wxXCkey=1
o2K.wxXCkey=3
l3K.wxXCkey=1
l3K.wxXCkey=3
}
oVK.wxXCkey=1
oVK.wxXCkey=3
oVK.wxXCkey=3
_(bSK,xUK)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,38,e,s,gg)){oTK.wxVkey=1
var aHL=_mz(z,'buy-button',['alias',39,'appId',1,'bind:buy',2,'bind:on-load',3,'btnWrapClass',4,'buttonSize',5,'buttonText',6,'class',7,'extraData',8,'id',9,'needWxAuth',10,'redirectType',11,'type',12],[],e,s,gg)
_(oTK,aHL)
}
var tIL=_n('goods-item-extra')
_rz(z,tIL,'goodsInfo',52,e,s,gg)
_(bSK,tIL)
oTK.wxXCkey=1
oTK.wxXCkey=3
_(eRK,bSK)
}
eRK.wxXCkey=1
eRK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'] = [$gwx57_XC_54, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml'] = $gwx57_XC_54( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FbZj",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{FbZj:function(t,e,o){o.r(e);var i=o("Xq7Z"),r=o("RC6s"),s=o("RLHe");Component({behaviors:[s.a,r.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.data.infoData&&(this.initPriceInfo(),this.computePaidContent())}},showcaseClass:String,showOriginPriceByGoodsInfo:{type:Boolean,value:!1}},data:{containerClass:"",buttonSize:"",goodsPrice:null,priceInfoStyle:"",priceNumStyle:"",hasUnit:!1,isPromotion:!1,isPointsGoods:!1,buyButtonType:1,showSoldNum:!1,showItemBuyButton:!1},externalClasses:["custom-class"],options:{styleIsolation:"shared",multipleSlots:!0},ready(){this.setPriceInfoStyle()},methods:{btnLoad(){setTimeout(()=>{this.setPriceInfoStyle()})},setPriceInfoStyle(){var t,{textStyleType:e=1,textAlignType:o="left",showOriginPrice:r,showPrice:s,priceInfoStyle:a=""}=this.data.infoData||{},n=this.computeIsPromotion(),u=2==+e?"font-weight: bold;":"",c=this.selectComponent("#buy-button"),{layout:l,goodsInfo:{price:p}={}}=this.data||{},d=this.isOriginPriceStyle(),h=i.f.SWIPE===l?4:5,y=!(!d&&(null==(t=this.goodsPrice)?void 0:t.length)>h);c?c.createSelectorQuery().select(".goods__btn-wrap").boundingClientRect(t=>{var{width:e=50}=t||{},i="center"===o?"padding-right: 0;":"padding-right: "+(n?e-2:e+2)+"px;",c="";"center"!==o||s||r||(c="height: 0;"),this.setData({priceInfoStyle:u+i+c+a,priceNumStyle:"center"===o||y||d?"":"font-size: 13px;",hasUnit:!d&&+(p||0)>=1e4})}).exec():this.setData({priceInfoStyle:u+a,hasUnit:!d&&+(p||0)>=1e4})},initPriceInfo(){this.setData({containerClass:this.computeContainerClass(),goodsPrice:this.computeSalePrice(),isPromotion:this.computeIsPromotion(),isPointsGoods:this.computeIsPointsGoods(),buyButtonType:this.computeBuyButtonType(),showSoldNum:this.computeShowSoldNum(),showItemBuyButton:this.computeShowBuyButton()})},computeShowSoldNum(){var{showSoldNum:t=!1}=this.data.infoData||{},{totalSoldNum:e=-1}=this.data.goodsInfo||{};return t&&Number(e)>-1},computeIsPointsGoods(){var{sizeType:t}=this.data||{};return t===i.j.POINTS},computeBuyButtonType(){var{buyButtonType:t=1}=this.data.infoData||{};return this.computeIsPromotion()?9:t}}})},Qwxn:function(t,e,o){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},RLHe:function(t,e,o){var i=o("Fcif"),r=o("x5Yp"),s=o("GrZP"),a=o("Qwxn"),n=o("Xq7Z"),u=getApp();e.a=Behavior({behaviors:[a.a,s.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{buttonSize:""},attached(){this.initPriceInfo(),this.setData({buttonSize:this.computeBuyButtonSize()})},methods:{formatPrice(t){var{oldPrice:e,priceIsOriginStyle:o}=void 0===t?{}:t;return o||+e<1e4?e:(""+Math.round(+e/100)/100).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1")},computeShowBuyButton(){var{infoData:{showBuyButton:t=!1}={},isPaidContent:e=!1}=this.data;return t&&!e},isOriginPriceStyle(){var{layout:t=n.f.BIG,goodsIndex:e,goodsInfo:o={}}=this.data;if(!o.price)return!0;var i=""+o.price,{infoData:r={}}=this.data,s=this.computeShowBuyButton(),a=[1,2,5,6].indexOf(r.buyButtonType)>-1,u=i.replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1").length,c=(!s||a)&&u<10;return-1!==[n.f.BIG,n.f.LIST].indexOf(t)||n.f.HYBRID===t&&e%3==0||n.f.HYBRID===t&&-1!==[1,2].indexOf(e%3)&&c||n.f.SMALL===t&&c},computeSalePrice(){var{goodsInfo:t={}}=this.data;if(!t.price)return 0;var e=this.isOriginPriceStyle(),o=(""+t.price).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1");return this.formatPrice({oldPrice:o,priceIsOriginStyle:e})},computeContainerClass(){var t=this.computeBuyButtonSize(),{layout:e,infoData:o={}}=this.data,{showPrice:i,showBuyButton:r,textAlignType:s}=o,a=["has-price-"+ +i,"has-btn-"+ +r,"size--"+t,""+n.g[e]];return e!==n.f.LIST&&a.push(s),a},computeBuyButtonSize(){var{layout:t}=this.data;return t===n.f.THREE||t===n.f.SWIPE?n.a.SMALL:n.a.BIG},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===n.f.SMALL&&e===n.j.PROMOTION},handleGoodsBuyClick(){var t,e,o,{goodsInfo:s}=this.data,{loggerParams:a={},extraInfo:n={}}=s,c=(null==(t=u.logger)||null==(e=t.options)||null==(o=e.user)?void 0:o.uuid)||"";if(!Object(r.a)(a)){var l=n.slg||"0";this.ensureAppLogger("click_buy",Object(i.a)({},a,{slg:l,uuid:c}))}this.triggerEvent("buy",s)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index.js");$gwx57_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_55 || [];
function gz$gwx57_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'infoData']],[3,'showTags']])
Z([a,[3,'c-goods-layout__info-goods-tag '],[[2,'?:'],[[7],[3,'exhibitionTag']],[1,'good_info_tag'],[1,'']]])
Z([3,'showMoreTag'])
Z([a,[3,'goods-tag  '],[[2,'?:'],[[7],[3,'arrowDirection']],[1,''],[1,'exhibition-tag']]])
Z([a,[3,'flex-wrap:'],[[2,'?:'],[[7],[3,'exhibitionTag']],[1,'wrap'],[1,'nowrap']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'curTagsList']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'theme']],[1,'primary']],[[2,'||'],[[6],[[7],[3,'item']],[3,'color']],[1,'var(--ump-main-bg, #323233)']],[1,'var(--ump-tag-bg, #f2f2ff)']])
Z(z[10])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'theme']],[1,'primary']],[1,'var(--ump-main-text, #fff)'],[[2,'||'],[[6],[[7],[3,'item']],[3,'color']],[1,'var(--ump-tag-text, #323233)']]])
Z([3,'goods-tag_item'])
Z([3,'flex: none'])
Z([[6],[[7],[3,'item']],[3,'preLabel']])
Z([3,'var(--ump-border, #C9C9FF)'])
Z([3,'good-sign'])
Z([3,'goods-tag_item--sign'])
Z([[7],[3,'showDropDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_55=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_55_1()
var bKL=_v()
_(r,bKL)
if(_oz(z,0,e,s,gg)){bKL.wxVkey=1
var oLL=_n('view')
_rz(z,oLL,'class',1,e,s,gg)
var oNL=_mz(z,'view',['catchtap',2,'class',1,'style',2],[],e,s,gg)
var fOL=_v()
_(oNL,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_v()
_(cSL,lUL)
if(_oz(z,9,oRL,hQL,gg)){lUL.wxVkey=1
var aVL=_mz(z,'a',['bg',10,'border',1,'color',2,'customClass',3,'style',4],[],oRL,hQL,gg)
var tWL=_v()
_(aVL,tWL)
if(_oz(z,15,oRL,hQL,gg)){tWL.wxVkey=1
var eXL=_mz(z,'a',['border',16,'class',1,'customClass',2],[],oRL,hQL,gg)
_(tWL,eXL)
}
tWL.wxXCkey=1
tWL.wxXCkey=3
_(lUL,aVL)
}
lUL.wxXCkey=1
lUL.wxXCkey=3
return cSL
}
fOL.wxXCkey=4
_2z(z,7,cPL,e,s,gg,fOL,'item','index','index')
_(oLL,oNL)
var xML=_v()
_(oLL,xML)
if(_oz(z,19,e,s,gg)){xML.wxVkey=1
}
xML.wxXCkey=1
_(bKL,oLL)
}
bKL.wxXCkey=1
bKL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'] = [$gwx57_XC_55, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml'] = $gwx57_XC_55( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("NFTH",Object.assign({},require("~/c.js").modules,{NFTH:function(t,e,a){a.r(e);var i=a("Qwxn"),s=a("Xq7Z");Component({behaviors:[i.a],externalClasses:["custom-class"],properties:{goodsInfo:{type:Object,value:{}},itemIndex:Number,exhibitionTag:Boolean},options:{addGlobalClass:!0},data:{curTagsList:[],showDropDown:!1,arrowDirection:!0,tagListWidth:"",preLabelListWidth:""},attached(){this.data.exhibitionTag?this.getTagList():this.setData({curTagsList:this.computedTagsList()})},methods:{computedTagsList(){var{itemIndex:t,layout:e,goodsInfo:{tagsList:a=[]}}=this.data,i=3;return e!==s.f.THREE&&e!==s.f.SWIPE||(i=1),e!==s.f.SMALL&&e!==s.f.LIST||(i=2),e===s.f.HYBRID&&(i=t%3==0?3:2),a.splice(0,i)},getTagList(){var{goodsInfo:{tagsList:t=[]}}=this.data;this.setData({curTagsList:t}),wx.createSelectorQuery().in(this).selectAll(".goods-tag").boundingClientRect(t=>{this.setData({tagListWidth:t[0].width})}).exec(),wx.createSelectorQuery().in(this).selectAll(".good-sign").boundingClientRect(t=>{var e=t.reduce((t,e)=>e.width+t,0);this.setData({preLabelListWidth:e})}).exec(),wx.createSelectorQuery().in(this).selectAll(".goods-tag_item--padding").boundingClientRect(t=>{t.reduce((t,e)=>e.width+t,0)+this.data.preLabelListWidth>this.data.tagListWidth-5*t.length&&this.setData({showDropDown:!0})}).exec()},showMoreTag(){if(this.data.arrowDirection)return this.setData({curTagsList:this.data.curTagsList.splice(0,10),arrowDirection:!1});this.data.arrowDirection||this.setData({arrowDirection:!0})}}})},Qwxn:function(t,e,a){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-tags/index.js");$gwx57_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_56 || [];
function gz$gwx57_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'isShowTitle']],[[7],[3,'isShowSubTitle']]])
Z([a,[3,'c-goods-layout__info-title custom-class '],[[7],[3,'infoTitleClass']]])
Z([[7],[3,'textAlignStyle']])
Z([[7],[3,'isShowTitle']])
Z([3,'title'])
Z([[7],[3,'titleStyle']])
Z([[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]])
Z([[7],[3,'isShowTitleTag']])
Z([3,'general'])
Z(z[8])
Z([3,'title-tag'])
Z([3,'0.1'])
Z([1,true])
Z([1,14])
Z([1,20])
Z([[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'layout']],[1,0]],[[2,'=='],[[7],[3,'layout']],[1,2]]],[1,1],[1,2]])
Z([[7],[3,'isShowSubTitle']])
Z([3,'sub-title'])
Z(z[6])
Z(z[12])
Z([[2,'&&'],[[7],[3,'isPaidContent']],[[7],[3,'goodsType']]])
Z(z[8])
Z(z[8])
Z([3,'goods-type'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_56=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_56_1()
var oZL=_v()
_(r,oZL)
if(_oz(z,0,e,s,gg)){oZL.wxVkey=1
var x1L=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,3,e,s,gg)){o2L.wxVkey=1
var h5L=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,6,e,s,gg)){o6L.wxVkey=1
var c7L=_v()
_(o6L,c7L)
if(_oz(z,7,e,s,gg)){c7L.wxVkey=1
var o8L=_mz(z,'b',['bg',8,'color',1,'customClass',2,'opacity',3],[],e,s,gg)
_(c7L,o8L)
}
c7L.wxXCkey=1
c7L.wxXCkey=3
}
else{o6L.wxVkey=2
var l9L=_mz(z,'a',['fontSize',13,'lineHeight',1,'rows',2],[],e,s,gg)
_(o6L,l9L)
}
o6L.wxXCkey=1
o6L.wxXCkey=3
o6L.wxXCkey=3
_(o2L,h5L)
}
var f3L=_v()
_(x1L,f3L)
if(_oz(z,16,e,s,gg)){f3L.wxVkey=1
var a0L=_n('view')
_rz(z,a0L,'class',17,e,s,gg)
var tAM=_v()
_(a0L,tAM)
if(_oz(z,18,e,s,gg)){tAM.wxVkey=1
}
else{tAM.wxVkey=2
var eBM=_n('a')
_(tAM,eBM)
}
tAM.wxXCkey=1
tAM.wxXCkey=3
_(f3L,a0L)
}
var c4L=_v()
_(x1L,c4L)
if(_oz(z,20,e,s,gg)){c4L.wxVkey=1
var bCM=_mz(z,'b',['border',21,'color',1,'customClass',2],[],e,s,gg)
_(c4L,bCM)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
f3L.wxXCkey=1
f3L.wxXCkey=3
c4L.wxXCkey=1
c4L.wxXCkey=3
_(oZL,x1L)
}
oZL.wxXCkey=1
oZL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'] = [$gwx57_XC_56, './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml'] = $gwx57_XC_56( './packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("7QIu",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"7QIu":function(t,e,i){i.r(e);var o=i("RC6s"),s=i("Qwxn"),a=i("Xq7Z");Component({behaviors:[s.a,o.a],externalClasses:["custom-class"],properties:{goodsInfo:{type:Object,value:{},observer(){this.setData({isShowSubTitle:this.computeIsShowSubTitle(),isShowTitleTag:this.computeIsShowTitleTag()})}},goodsIndex:Number},options:{addGlobalClass:!0},data:{titleStyle:"",textAlignStyle:"",isShowTitle:!1,isShowSubTitle:!1,isShowTitleTag:!1,infoTitleClass:""},attached(){this.setData({titleStyle:this.computeTitleStyle(),textAlignStyle:this.computeTextAlignStyle(),isShowTitle:this.computeIsShowTitle(),isShowSubTitle:this.computeIsShowSubTitle(),isShowTitleTag:this.computeIsShowTitleTag(),infoTitleClass:this.computeInfoTitleClass()})},methods:{computeHybridClass(){return this.data.goodsIndex%3==0?"one-big":"two-small"},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===a.f.SMALL&&e===a.j.PROMOTION},computeTitleStyle(){var{textStyleType:t=1}=this.data.infoData||{};return"font-weight: "+a.m[t]},computeTextAlignStyle(){var{textAlignType:t="left"}=this.data.infoData||{};return"text-align: "+t},computeIsShowTitle(){var{layout:t,infoData:e={}}=this.data,{showTitle:i}=e;return!this.computeIsPromotion()&&(t===a.f.LIST||i)},computeIsShowSubTitle(){var{layout:t,goodsInfo:e={},infoData:i={}}=this.data||{};if(!i)return!1;var{showSubTitle:o=!1}=i,s=this.computeIsPromotion(),{subTitle:l=""}=e;return!s&&(t===a.f.SMALL||t===a.f.HYBRID||t===a.f.THREE||t===a.f.SWIPE||0!==l.length)&&o},computeIsShowTitleTag(){var{layout:t,goodsInfo:e={}}=this.data||{},{showTitleTag:i=!0,titleTagText:o=""}=e;return t!==a.f.THREE&&t!==a.f.SWIPE&&i&&o},computeInfoTitleClass(){var{layout:t,sizeType:e,goodsIndex:i}=this.data,o=this.computeIsShowTitle(),s=this.computeIsShowSubTitle(),l=this.computeHybridClass(),u=["has-title-"+ +o,"has-subtitle-"+ +s,""+a.g[t],""+a.k[e],""+l];if(+t===a.f.HYBRID){var r=i%3==0?"big":"small";u.push("hybrid-"+r)}return u.join(" ")}}})},Qwxn:function(t,e,i){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-title/index.js");$gwx57_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_57 || [];
function gz$gwx57_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-goods-layout__more '],[[7],[3,'buttonTypeClass']],[3,' custom-class']])
Z([[7],[3,'buttonMarginStyle']])
Z([[2,'||'],[[2,'==='],[[7],[3,'buttonType']],[1,2]],[[2,'==='],[[7],[3,'buttonType']],[1,3]]])
Z([1,false])
Z([1,true])
Z([[2,'?:'],[[2,'==='],[[7],[3,'buttonType']],[1,3]],[[7],[3,'moreText']],[1,'']])
Z([[7],[3,'moreUrl']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'buttonType']],[1,2]],[[7],[3,'moreText']],[1,'']])
Z([[2,'==='],[[7],[3,'buttonType']],[1,5]])
Z([3,'more-text'])
Z([[7],[3,'loading']])
Z(z[4])
Z([[2,'==='],[[7],[3,'buttonType']],[1,6]])
Z(z[4])
Z(z[4])
Z([3,'van-button'])
Z([3,'normal'])
Z([3,'default'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_57=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_57_1()
var xEM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,2,e,s,gg)){oFM.wxVkey=1
var fGM=_n('a')
_rz(z,fGM,'border',3,e,s,gg)
var cHM=_mz(z,'b',['isLink',4,'title',1,'url',2,'value',3],[],e,s,gg)
_(fGM,cHM)
_(oFM,fGM)
}
else if(_oz(z,8,e,s,gg)){oFM.wxVkey=2
var hIM=_n('view')
_rz(z,hIM,'class',9,e,s,gg)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,10,e,s,gg)){oJM.wxVkey=1
var cKM=_n('d')
_(oJM,cKM)
}
else{oJM.wxVkey=2
}
oJM.wxXCkey=1
oJM.wxXCkey=3
_(oFM,hIM)
}
else if(_oz(z,12,e,s,gg)){oFM.wxVkey=3
}
else{oFM.wxVkey=4
var oLM=_mz(z,'c',['block',14,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(oFM,oLM)
}
oFM.wxXCkey=1
oFM.wxXCkey=3
oFM.wxXCkey=3
oFM.wxXCkey=3
_(r,xEM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'] = [$gwx57_XC_57, './packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml'] = $gwx57_XC_57( './packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("KyuK",{KyuK:function(t,e){var o=5,a=6;Component({externalClasses:["custom-class"],properties:{moreUrl:String,buttonType:{type:Number,value:1},goodsMargin:{type:Number,value:10},moreText:{type:String,value:"查看更多"},loading:Boolean},data:{buttonTypeClass:""},attached(){this.setData({buttonTypeClass:this.computeButtonTypeClass(),buttonMarginStyle:this.computeButtonMargin()})},methods:{computeButtonTypeClass(){return"c-goods-layout__more--"+this.data.buttonType},computeButtonMargin(){var{goodsMargin:t,buttonType:e}=this.data,n=t/2+"px";return e===a||e===o?"padding-top: "+n+";padding-bottom: "+n+";margin-left: "+n+";":"margin-top: "+n+";"}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/components/more-button/index.js");$gwx57_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_58 || [];
function gz$gwx57_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-goods-layout th_vw-buy '],[[7],[3,'showcaseClass']]])
Z([[7],[3,'isWaterfall']])
Z([3,'listIndex'])
Z([3,'listCols'])
Z([[7],[3,'waterfallGoodsList']])
Z([a,[[7],[3,'listIndex']],[3,'-'],[[6],[[7],[3,'listCols']],[3,'length']]])
Z([3,'goods-wrap'])
Z([3,'goodsIndex'])
Z([3,'goodsInfo'])
Z([[7],[3,'listCols']])
Z([3,'alias'])
Z([3,'overflow: hidden;'])
Z([[6],[[7],[3,'goodsInfo']],[3,'isExtra']])
Z([[9],[[9],[[9],[[9],[[8],'info',[[7],[3,'goodsInfo']]],[[8],'heightStyle',[[7],[3,'heightStyle']]]],[[8],'goodsMarginStyle',[[7],[3,'goodsMarginStyle']]]],[[8],'index',[[7],[3,'goodsIndex']]]],[[8],'layoutConfig',[[9],[[9],[[8],'layout',[[7],[3,'layout']]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[10],[[7],[3,'infoData']]]]]])
Z([[4],[[5],[[5],[1,'waterfall']],[[7],[3,'borderRadiusTypeClass']]]])
Z([1,true])
Z([3,'handleGoodsItemClick'])
Z([a,[3,'goods-item goods-item--'],[[7],[3,'layoutName']],[3,' waterfall '],[[7],[3,'borderRadiusTypeClass']]])
Z([[2,'+'],[[2,'+'],[[7],[3,'listIndex']],[1,'-']],[[7],[3,'goodsIndex']]])
Z([[7],[3,'goodsMarginStyle']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'appId',[[7],[3,'appId']]],[[8],'goodsInfo',[[7],[3,'goodsInfo']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'isWaterfall',[[7],[3,'isWaterfall']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'pageUtils',[[7],[3,'pageUtils']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z([3,'goods-item'])
Z([[2,'>'],[[7],[3,'skeletonNumber']],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'appId',[[7],[3,'appId']]],[[10],[[7],[3,'skeletonGoodsConfig']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z(z[15])
Z([3,'onTouchEnd'])
Z(z[26])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([a,[3,'layout-container '],z[0][2],[3,' '],[[7],[3,'containerClass']]])
Z([[7],[3,'pageMarginStyle']])
Z(z[7])
Z(z[8])
Z([[7],[3,'list']])
Z(z[10])
Z([a,[3,'goods-wrap goods-wrap--'],[[7],[3,'goodsIndex']]])
Z(z[12])
Z(z[13])
Z([[4],[[5],[[5],[[7],[3,'sizeName']]],[[7],[3,'borderRadiusTypeClass']]]])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2],z[30][3],[[7],[3,'sizeName']],z[30][3],z[17][4]])
Z(z[36][2])
Z([[2,'+'],[[2,'+'],[[7],[3,'goodsMarginStyle']],[1,';']],[[7],[3,'heightStyle']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showcaseClass',[[7],[3,'showcaseClass']]],[[8],'appId',[[7],[3,'appId']]]],[[8],'goodsInfo',[[7],[3,'goodsInfo']]]],[[8],'goodsIndex',[[7],[3,'goodsIndex']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'showUmpTags',[[7],[3,'showUmpTags']]]],[[8],'umpTagsMaxCount',[[7],[3,'umpTagsMaxCount']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'showLabel',[[7],[3,'showLabel']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'exhibitionTag',[[7],[3,'exhibitionTag']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z([[7],[3,'showLastSelfDefineItem']])
Z([3,'last-item-in-list'])
Z(z[22])
Z([[7],[3,'skeletonNumber']])
Z([3,'item'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'showcaseClass',[[7],[3,'showcaseClass']]],[[8],'appId',[[7],[3,'appId']]]],[[10],[[7],[3,'skeletonGoodsConfig']]]],[[8],'imageFillStyle',[[7],[3,'imageFillStyle']]]],[[8],'imageRatio',[[7],[3,'imageRatio']]]],[[8],'showCornerMark',[[7],[3,'showCornerMark']]]],[[8],'cornerMarkType',[[7],[3,'cornerMarkType']]]],[[8],'cornerMarkImage',[[7],[3,'cornerMarkImage']]]],[[8],'infoData',[[7],[3,'infoData']]]],[[8],'layout',[[7],[3,'layout']]]],[[8],'sizeType',[[7],[3,'sizeType']]]],[[8],'redirectType',[[7],[3,'redirectType']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'pageData',[[7],[3,'pageData']]]],[[8],'showPriceLabel',[[7],[3,'showPriceLabel']]]],[[8],'showUmpTags',[[7],[3,'showUmpTags']]]],[[8],'umpTagsMaxCount',[[7],[3,'umpTagsMaxCount']]]],[[8],'soldOutFlag',[[7],[3,'soldOutFlag']]]],[[8],'borderRadiusType',[[7],[3,'borderRadiusType']]]],[[8],'themeColor',[[7],[3,'themeColor']]]],[[8],'showOriginPriceByGoodsInfo',[[7],[3,'showOriginPriceByGoodsInfo']]]])
Z(z[21])
Z([[2,'&&'],[[7],[3,'isSwipeLayout']],[[7],[3,'openSwipePagination']]])
Z([[7],[3,'isSwipeLoadFinished']])
Z([[7],[3,'appId']])
Z([1,6])
Z([3,'more-button--6'])
Z([[7],[3,'goodsMargin']])
Z([3,'查看全部'])
Z([[7],[3,'moreUrl']])
Z(z[15])
Z([1,5])
Z(z[59])
Z([[7],[3,'isSwipeLoading']])
Z([[7],[3,'isShowMore']])
Z(z[56])
Z([[7],[3,'moreButtonType']])
Z(z[59])
Z(z[61])
Z(z[21])
Z([[7],[3,'goodsInfo']])
Z([[6],[[7],[3,'goodsInfo']],[3,'hideImageStatus']])
Z([3,'photo__image'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[2,'||'],[[6],[[7],[3,'goodsInfo']],[3,'imageUrl']],[[6],[[7],[3,'goodsInfo']],[3,'thumbUrl']]])
Z([[2,'||'],[[6],[[7],[3,'infoData']],[3,'isEnd']],[[6],[[7],[3,'goodsInfo']],[3,'isEnd']]])
Z([[6],[[7],[3,'goodsInfo']],[3,'isSoldout']])
Z(z[1])
Z([[7],[3,'layout']])
Z([3,'photo'])
Z([[7],[3,'soldOutFlag']])
Z([3,'tag-info'])
Z([3,'tagInfoChange'])
Z(z[72])
Z([[7],[3,'infoData']])
Z(z[81])
Z([[7],[3,'pageData']])
Z([[7],[3,'sizeType']])
Z([3,'corner-mark'])
Z([[7],[3,'showCornerMark']])
Z([[2,'+'],[1,'corner-back--'],[[7],[3,'cornerMarkType']]])
Z(z[72])
Z([[7],[3,'cornerMarkImage']])
Z([[2,'+'],[1,'corner-mark--'],[[7],[3,'cornerMarkType']]])
Z([[7],[3,'cornerMarkType']])
Z([3,'label'])
Z([[2,'&&'],[[7],[3,'showLabel']],[[6],[[7],[3,'goodsInfo']],[3,'keyLabel']]])
Z([a,[3,'c-goods-layout__info c-goods-layout__info-size'],z[90],[3,' c-goods-layout__info-layout'],z[81]])
Z([3,'c-goods-layout__info-title'])
Z(z[36][2])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[90])
Z([3,'c-goods-layout__tags'])
Z([[7],[3,'exhibitionTag']])
Z(z[72])
Z(z[87])
Z(z[36][2])
Z(z[81])
Z(z[90])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']]],[[7],[3,'showUmpTags']]])
Z(z[72])
Z([[7],[3,'umpTagsMaxCount']])
Z([[7],[3,'showUmpTags']])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'skeleton']],[[7],[3,'showUmpTags']]])
Z([3,'width: 56px; height: 16px;'])
Z([3,'rect'])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[90])
Z(z[56])
Z([3,'handleBuyClick'])
Z([3,'c-goods-layout__info-price'])
Z([[7],[3,'extraData']])
Z([3,'buy-button'])
Z([3,'goods-item-extra'])
Z(z[36][2])
Z(z[72])
Z(z[87])
Z(z[81])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showOriginPriceByGoodsInfo']])
Z(z[0][2])
Z(z[90])
Z([[7],[3,'showPriceLabel']])
Z([3,'goods-price-label'])
Z([3,'price-label'])
Z([3,'member-tag'])
Z(z[72])
Z(z[87])
Z(z[81])
Z(z[89])
Z(z[0][2])
Z(z[90])
Z([[7],[3,'textAlignType']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_58=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'];d_[x[0]]={}
d_[x[0]]["goods-item"]=function(e,s,r,gg){
var z=gz$gwx57_XC_58_1()
var b=x[0]+':goods-item'
r.wxVkey=b
gg.f=$gdc(f_["./packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'goods-item-image',['goodsInfo',72,'hideImageStatus',1,'imageClass',2,'imageFillStyle',3,'imageRatio',4,'imageUrl',5,'isEnd',6,'isSoldout',7,'isWaterfall',8,'layout',9,'photoClass',10,'soldoutFlag',11],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'slot',84,e,s,gg)
var oD=_mz(z,'goods-item-tag-info',['bind:tag-info-change',85,'goodsInfo',1,'infoData',2,'layout',3,'pageData',4,'size',5],[],e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'slot',91,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,92,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'goods-item-corner-mark',['backTypeClass',93,'goodsInfo',1,'markImage',2,'markTypeClass',3,'type',4],[],e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(oB,fE)
var oH=_n('view')
_rz(z,oH,'slot',98,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,99,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(oB,oH)
_(r,oB)
var oJ=_n('view')
_rz(z,oJ,'class',100,e,s,gg)
var tM=_mz(z,'goods-item-title',['customClass',101,'goodsIndex',1,'goodsInfo',2,'infoData',3,'layout',4,'sizeType',5],[],e,s,gg)
_(oJ,tM)
var eN=_mz(z,'goods-item-tags',['customClass',107,'exhibitionTag',1,'goodsInfo',2,'infoData',3,'itemIndex',4,'layout',5,'sizeType',6],[],e,s,gg)
_(oJ,eN)
var lK=_v()
_(oJ,lK)
if(_oz(z,114,e,s,gg)){lK.wxVkey=1
var bO=_mz(z,'goods-item-ump-tags',['goodsInfo',115,'maxCount',1,'show',2],[],e,s,gg)
_(lK,bO)
}
var aL=_v()
_(oJ,aL)
if(_oz(z,118,e,s,gg)){aL.wxVkey=1
var oP=_mz(z,'b',['rectStyle',119,'type',1],[],e,s,gg)
_(aL,oP)
}
var xQ=_mz(z,'goods-item-expand',['goodsInfo',121,'infoData',1,'layout',2,'sizeType',3],[],e,s,gg)
_(oJ,xQ)
var oR=_mz(z,'goods-item-price',['appId',125,'bind:buy',1,'customClass',2,'extraData',3,'goodsIndex',6,'goodsInfo',7,'infoData',8,'layout',9,'redirectType',10,'showOriginPriceByGoodsInfo',11,'showcaseClass',12,'sizeType',13],['wx-buy-button',4,'wx-goods-item-extra',5],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,139,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['class',140,'slot',1],[],e,s,gg)
var hU=_mz(z,'goods-price-label',['customClass',142,'goodsInfo',1,'infoData',2,'layout',3,'pageData',4,'showcaseClass',5,'size',6,'textAlignType',7],[],e,s,gg)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
_(oJ,oR)
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
_(r,oJ)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_58_1()
var aNM=_n('view')
_rz(z,aNM,'class',0,e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,1,e,s,gg)){tOM.wxVkey=1
var bQM=_v()
_(tOM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_n('view')
_rz(z,hWM,'class',6,oTM,xSM,gg)
var cYM=_v()
_(hWM,cYM)
var oZM=function(a2M,l1M,t3M,gg){
var b5M=_n('view')
_rz(z,b5M,'style',11,a2M,l1M,gg)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,12,a2M,l1M,gg)){o6M.wxVkey=1
var x7M=_mz(z,'item-extra',['item',13,'layoutClass',1],[],a2M,l1M,gg)
_(o6M,x7M)
}
else{o6M.wxVkey=2
var o8M=_mz(z,'view',['catch:tap',16,'class',1,'data-index',2,'style',3],[],a2M,l1M,gg)
var f9M=_v()
_(o8M,f9M)
var c0M=_oz(z,21,a2M,l1M,gg)
var hAN=_gd(x[0],c0M,e_,d_)
if(hAN){
var oBN=_1z(z,20,a2M,l1M,gg) || {}
var cur_globalf=gg.f
f9M.wxXCkey=3
hAN(oBN,oBN,f9M,gg)
gg.f=cur_globalf
}
else _w(c0M,x[0],1,1003)
_(o6M,o8M)
}
o6M.wxXCkey=1
o6M.wxXCkey=3
_(t3M,b5M)
return t3M
}
cYM.wxXCkey=4
_2z(z,9,oZM,oTM,xSM,gg,cYM,'goodsInfo','goodsIndex','alias')
var oXM=_v()
_(hWM,oXM)
if(_oz(z,22,oTM,xSM,gg)){oXM.wxVkey=1
var cCN=_v()
_(oXM,cCN)
var oDN=_oz(z,24,oTM,xSM,gg)
var lEN=_gd(x[0],oDN,e_,d_)
if(lEN){
var aFN=_1z(z,23,oTM,xSM,gg) || {}
var cur_globalf=gg.f
cCN.wxXCkey=3
lEN(aFN,aFN,cCN,gg)
gg.f=cur_globalf
}
else _w(oDN,x[0],1,1532)
}
oXM.wxXCkey=1
_(fUM,hWM)
return fUM
}
bQM.wxXCkey=4
_2z(z,4,oRM,e,s,gg,bQM,'listCols','listIndex','{{ listIndex }}-{{ listCols.length }}')
}
else{tOM.wxVkey=2
var tGN=_mz(z,'view',['bind:touchcancel',26,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'style',5],[],e,s,gg)
var xKN=_v()
_(tGN,xKN)
var oLN=function(cNN,fMN,hON,gg){
var cQN=_n('view')
_rz(z,cQN,'class',36,cNN,fMN,gg)
var oRN=_v()
_(cQN,oRN)
if(_oz(z,37,cNN,fMN,gg)){oRN.wxVkey=1
var lSN=_mz(z,'item-extra',['item',38,'layoutClass',1],[],cNN,fMN,gg)
_(oRN,lSN)
}
else{oRN.wxVkey=2
var aTN=_mz(z,'view',['catch:tap',41,'class',1,'data-index',2,'style',3],[],cNN,fMN,gg)
var tUN=_v()
_(aTN,tUN)
var eVN=_oz(z,46,cNN,fMN,gg)
var bWN=_gd(x[0],eVN,e_,d_)
if(bWN){
var oXN=_1z(z,45,cNN,fMN,gg) || {}
var cur_globalf=gg.f
tUN.wxXCkey=3
bWN(oXN,oXN,tUN,gg)
gg.f=cur_globalf
}
else _w(eVN,x[0],1,2785)
_(oRN,aTN)
}
oRN.wxXCkey=1
oRN.wxXCkey=3
_(hON,cQN)
return hON
}
xKN.wxXCkey=4
_2z(z,34,oLN,e,s,gg,xKN,'goodsInfo','goodsIndex','alias')
var eHN=_v()
_(tGN,eHN)
if(_oz(z,47,e,s,gg)){eHN.wxVkey=1
var xYN=_n('slot')
_rz(z,xYN,'name',48,e,s,gg)
_(eHN,xYN)
}
var bIN=_v()
_(tGN,bIN)
if(_oz(z,49,e,s,gg)){bIN.wxVkey=1
var oZN=_v()
_(bIN,oZN)
var f1N=function(h3N,c2N,o4N,gg){
var o6N=_v()
_(o4N,o6N)
var l7N=_oz(z,53,h3N,c2N,gg)
var a8N=_gd(x[0],l7N,e_,d_)
if(a8N){
var t9N=_1z(z,52,h3N,c2N,gg) || {}
var cur_globalf=gg.f
o6N.wxXCkey=3
a8N(t9N,t9N,o6N,gg)
gg.f=cur_globalf
}
else _w(l7N,x[0],1,3685)
return o4N
}
oZN.wxXCkey=2
_2z(z,50,f1N,e,s,gg,oZN,'item','index','item')
}
var oJN=_v()
_(tGN,oJN)
if(_oz(z,54,e,s,gg)){oJN.wxVkey=1
var e0N=_v()
_(oJN,e0N)
if(_oz(z,55,e,s,gg)){e0N.wxVkey=1
var bAO=_mz(z,'a',['appId',56,'buttonType',1,'class',2,'goodsMargin',3,'moreText',4,'moreUrl',5],[],e,s,gg)
_(e0N,bAO)
}
else{e0N.wxVkey=2
var oBO=_mz(z,'a',['buttonType',63,'goodsMargin',1,'loading',2],[],e,s,gg)
_(e0N,oBO)
}
e0N.wxXCkey=1
e0N.wxXCkey=3
e0N.wxXCkey=3
}
eHN.wxXCkey=1
bIN.wxXCkey=1
oJN.wxXCkey=1
oJN.wxXCkey=3
_(tOM,tGN)
}
var ePM=_v()
_(aNM,ePM)
if(_oz(z,66,e,s,gg)){ePM.wxVkey=1
var xCO=_mz(z,'a',['appId',67,'buttonType',1,'goodsMargin',2,'moreUrl',3],[],e,s,gg)
_(ePM,xCO)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
tOM.wxXCkey=3
ePM.wxXCkey=1
ePM.wxXCkey=3
_(r,aNM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'] = [$gwx57_XC_58, './packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml'] = $gwx57_XC_58( './packages/async-minor/components/showcase/captain-components/goods-layout/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods-layout/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods-layout/index.js";define("packages/async-minor/components/showcase/captain-components/goods-layout/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ufLQ",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{ufLQ:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("9KEa"),s=a("QY3K"),r=a("x5Yp"),l=a("GrZP"),n=a("u55p"),u=a("Xq7Z"),p=a("gUUB"),d=a("flXC"),h=getApp();Component({options:{addGlobalClass:!0,multipleSlots:!0},behaviors:[p.a,d.a,l.a,n.a],properties:{componentIndex:Number,appId:String,list:{type:Array,value:[],observer(e){this.setData({waterfallGoodsList:this.computeWaterfallGoods(e)})}},showcaseClass:String,layout:{type:Number,value:0},sizeType:{type:Number,value:0},imageFillStyle:{type:Number,value:2},imageRatio:{type:Number,value:1},showCornerMark:Boolean,cornerMarkType:{type:Number,value:0},cornerMarkImage:String,isShowMore:Boolean,moreUrl:String,moreButtonType:{type:Number,value:1},extraData:{type:Object,value:{}},redirectType:{type:Number,value:3},infoData:{type:Object,value:{}},pageMargin:{type:Number,value:15},goodsMargin:{type:Number,value:10},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"},borderRadiusType:{type:Number,value:2},openSwipePagination:Boolean,swipeLoadMaxTimes:{type:Number,value:2},showPriceLabel:Boolean,heightStyle:String,skeletonNumber:{type:Number,value:0},showUmpTags:Boolean,umpTagsMaxCount:Number,showLastSelfDefineItem:Boolean,showLabel:Boolean,exhibitionTag:Boolean,showOriginPriceByGoodsInfo:{type:Boolean,value:!1}},data:{isSwipeLoadFinished:!1,isSwipeLoading:!1,swipeLoadTimes:0,isWaterfall:!1,layoutName:"",sizeName:"",containerClass:"",waterfallGoodsList:[],pageMarginStyle:"",goodsMarginStyle:"",borderRadiusTypeClass:"",skeletonGoodsConfig:{goodsInfo:{skeleton:!0},goodsIndex:0},soldOutFlag:""},attached(){this.getShopConfigData(),this.setData({isWaterfall:this.computeIsWaterfall(),isSwipeLayout:this.computeIsSwipeLayout(),layoutName:this.computeLayoutName(),sizeName:this.computeSizeName(),containerClass:this.computeContainerClass(),waterfallGoodsList:this.computeWaterfallGoods(this.data.list),pageMarginStyle:this.computePageMarginStyle(),goodsMarginStyle:this.computeGoodsMarginStyle(),borderRadiusTypeClass:this.computeBorderRadiusTypeClass()})},methods:{getShopConfigData(){var e=this;h.getShopConfigData().then(function(t){void 0===t&&(t={});var{sold_out_goods_flag:a}=t;e.setData({soldOutFlag:a})})},computePageMarginStyle(){var{pageMargin:e,goodsMargin:t}=this.data,a="-"+t/2+"px",i="padding-left: "+e+"px; padding-right: "+e+"px; margin-left: "+a+";";return this.computeIsSwipeLayout()||(i+="margin-right: "+a),i},computeGoodsMarginStyle(){var{goodsMargin:e}=this.data;return"margin: "+(e/2+"px")},computeIsWaterfall(){var{sizeType:e}=this.data;return u.j.WATERFALL===+e},computeIsSwipeLayout(){var{layout:e}=this.data;return u.f.SWIPE===+e},computeLayoutName(){var{layout:e}=this.data;return u.g[e]},computeSizeName(){var{sizeType:e}=this.data;return u.k[e]},computeWaterfallGoods(e){var t=[];return e&&this.computeIsWaterfall()&&(t=function(e,t){var a=[];t=t||2;for(var i=0;i<e.length;i+=t)for(var o=0;o<t;o++)a[o]||(a[o]=[]),e[i+o]&&a[o].push(e[i+o]);return a}(e,2)),t},computeContainerClass(){return["layout-container--"+this.computeLayoutName(),this.computeSizeName()].join(" ")},computeBorderRadiusTypeClass(){var{borderRadiusType:e=1}=this.data;return u.i[e]},handleGoodsItemClick(e){var t,a,o,s,l,{index:n}=e.currentTarget.dataset,{isWaterfall:u,waterfallGoodsList:p,list:d}=this.data;if(u){var[g,m]=n.split("-");l=p[+g][+m]}else l=d[+n];if(null==(t=l)||!t.skeleton){var{loggerParams:c={},extraInfo:y={}}=l,w=y.slg||"0",S=(null==(a=h.logger)||null==(o=a.options)||null==(s=o.user)?void 0:s.uuid)||"";h.logger.setContext({slg:y.slg||"",alg_id:y.alg||""},30),Object(r.a)(c)||this.ensureAppLogger("open_goods",Object(i.a)({},c,{slg:w,uuid:S})),this.setLsForGoodsDetail(l),this.triggerEvent("item-click",l)}},setLsForGoodsDetail(e){var{picture:t=[],title:a="",price:i="0.00",alias:o="",imageUrl:r="",width:l,height:n}=e,u={};t.length?u=t[0]:r&&(u={url:r,width:l,height:n}),u&&o&&Object(s.a)({image:u,alias:o,title:a,price:i})},handleBuyClick(e){this.triggerEvent("buy",e.detail)},tagInfoChange(e){this.triggerEvent("tag-info-change",e.detail)},checkSwipeable(){var e=this,t=this.computeIsSwipeLayout(),{openSwipePagination:a,swipeLoadTimes:i,isSwipeLoading:s,list:r,isSwipeLoadFinished:l,swipeLoadMaxTimes:n}=this.data;return new Promise(u=>{this.createSelectorQuery().select(".goods-wrap--"+(r.length-1)).boundingClientRect(function(r){if(void 0===r&&(r={}),!e.windowWidth){var p=Object(o.b)(),{windowWidth:d=375}=p;e.windowWidth=d}r.left>=0&&r.right<e.windowWidth&&t&&a&&i<n&&!s&&!l&&u()}).exec()})},onTouchStart(e){this.data.isSwipeLayout&&this.checkSwipeable().then(()=>{this.touchStart(e),this.isTouchStart=!0}).catch(()=>{})},onTouchMove(e){this.data.isSwipeLayout&&this.isTouchStart&&this.touchMove(e)},onTouchEnd(){if(this.data.isSwipeLayout&&this.isTouchStart){var{direction:e,deltaX:t}=this;"horizontal"===e&&-t>=60&&this.setData({isSwipeLoading:!0,swipeLoadTimes:++this.data.swipeLoadTimes},()=>{this.triggerEvent("load-more")}),this.isTouchStart=!1}},setSwipeStatus(e){void 0===e&&(e={});var{loading:t,swipeFinished:a,isPullDownRefresh:i}=e,o=i?0:this.data.swipeLoadTimes;this.setData({isSwipeLoading:t,isSwipeLoadFinished:o>=this.data.swipeLoadMaxTimes||a,swipeLoadTimes:o})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods-layout/index.js'});require("packages/async-minor/components/showcase/captain-components/goods-layout/index.js");$gwx57_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_59 || [];
function gz$gwx57_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'goodsInfo']],[3,'preSale']],[1,1]])
Z([3,'general'])
Z([3,'c-goods__presale-tag'])
Z([3,'0.6'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_59=true;
var x=['./packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_59_1()
var fEO=_v()
_(r,fEO)
if(_oz(z,0,e,s,gg)){fEO.wxVkey=1
var cFO=_mz(z,'a',['bg',1,'class',1,'opacity',2],[],e,s,gg)
_(fEO,cFO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'] = [$gwx57_XC_59, './packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml'] = $gwx57_XC_59( './packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js";define("packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ngzr",{Qwxn:function(e,t,r){t.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},ngzr:function(e,t,r){r.r(t);var a=r("Qwxn");Component({behaviors:[a.a],options:{addGlobalClass:!0}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js'});require("packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index.js");$gwx57_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_60 || [];
function gz$gwx57_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([a,[3,'hot-words-tags '],[[7],[3,'extraCls']]])
Z([[7],[3,'themeStyle']])
Z([[7],[3,'showHot']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_60=true;
var x=['./packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_60_1()
var oHO=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,3,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
_(r,oHO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'] = [$gwx57_XC_60, './packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml'] = $gwx57_XC_60( './packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js";define("packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("WGK5",{WGK5:function(e,t){Component({properties:{item:{type:Object,default:()=>{}},showHot:{type:Boolean,default:!1},themeStyle:{type:String,default:""},extraCls:String},methods:{onTap(){this.triggerEvent("search")}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js'});require("packages/async-minor/components/showcase/captain-components/hot-words/components/hot-words-item/index.js");$gwx57_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_61 || [];
function gz$gwx57_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cap-hot-words-box '],[[2,'?:'],[[7],[3,'isSingle']],[1,'cap-hot-words-box-inline'],[1,'']]])
Z([[6],[[7],[3,'config']],[3,'title']])
Z([[7],[3,'isSingle']])
Z([3,'#ee0a24'])
Z([3,'fire'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'hot']])
Z([[7],[3,'index']])
Z([3,'handleSearch'])
Z(z[8])
Z([[7],[3,'item']])
Z([[7],[3,'extraCls']])
Z(z[11])
Z([[6],[[7],[3,'config']],[3,'is_hot']])
Z([[7],[3,'hotStyle']])
Z(z[5])
Z(z[6])
Z([[7],[3,'normal']])
Z(z[8])
Z(z[9])
Z([[2,'+'],[[6],[[7],[3,'hot']],[3,'length']],[[7],[3,'index']]])
Z(z[11])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_61=true;
var x=['./packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_61_1()
var lKO=_n('view')
_rz(z,lKO,'class',0,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,1,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,2,e,s,gg)){tMO.wxVkey=1
var eNO=_mz(z,'a',['color',3,'name',1],[],e,s,gg)
_(tMO,eNO)
}
var bOO=_v()
_(lKO,bOO)
var oPO=function(oRO,xQO,fSO,gg){
var hUO=_mz(z,'b',['bind:search',9,'data-index',1,'data-word-item',2,'extraCls',3,'item',4,'showHot',5,'themeStyle',6],[],oRO,xQO,gg)
_(fSO,hUO)
return fSO
}
bOO.wxXCkey=4
_2z(z,7,oPO,e,s,gg,bOO,'item','index','{{ index }}')
var oVO=_v()
_(lKO,oVO)
var cWO=function(lYO,oXO,aZO,gg){
var e2O=_mz(z,'b',['bind:search',20,'data-index',1,'data-word-item',2,'item',3],[],lYO,oXO,gg)
_(aZO,e2O)
return aZO
}
oVO.wxXCkey=4
_2z(z,18,cWO,e,s,gg,oVO,'item','index','{{ index }}')
aLO.wxXCkey=1
tMO.wxXCkey=1
tMO.wxXCkey=3
_(r,lKO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'] = [$gwx57_XC_61, './packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/hot-words/index.wxml'] = $gwx57_XC_61( './packages/async-minor/components/showcase/captain-components/hot-words/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/hot-words/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/hot-words/index.js";define("packages/async-minor/components/showcase/captain-components/hot-words/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("5ltV",{"5ltV":function(t,e){Component({properties:{config:{type:Object,default:()=>{}},hotStyle:{type:String,default:""},hot:{type:Array,default:()=>[]},normal:{type:Array,default:()=>[]},isSingle:{type:Boolean,default:!1},needOpacity:{type:Boolean,default:!1}},data:{extraCls:""},attached(){this.initData()},methods:{handleSearch(t){var e,{wordItem:a,index:r}=null==t||null==(e=t.currentTarget)?void 0:e.dataset;this.triggerEvent("search",{wordItem:a,index:r})},initData(){var{isSingle:t,needOpacity:e}=this.data,a=e?"hot-words-tags-light":"",r=t?"hot-words-tags-inline":"";this.setData({extraCls:a+" "+r})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/hot-words/index.js'});require("packages/async-minor/components/showcase/captain-components/hot-words/index.js");$gwx57_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_62 || [];
function gz$gwx57_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c-list'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'finished']]],[[2,'!'],[[7],[3,'disabled']]]])
Z([[7],[3,'loading']])
Z([3,'c-list-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_62=true;
var x=['./packages/async-minor/components/showcase/captain-components/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_62_1()
var o4O=_n('view')
_rz(z,o4O,'class',0,e,s,gg)
var o6O=_n('slot')
_(o4O,o6O)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,1,e,s,gg)){x5O.wxVkey=1
var f7O=_v()
_(x5O,f7O)
if(_oz(z,2,e,s,gg)){f7O.wxVkey=1
var c8O=_n('a')
_rz(z,c8O,'customClass',3,e,s,gg)
_(f7O,c8O)
}
f7O.wxXCkey=1
f7O.wxXCkey=3
}
x5O.wxXCkey=1
x5O.wxXCkey=3
_(r,o4O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = [$gwx57_XC_62, './packages/async-minor/components/showcase/captain-components/list/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/list/index.wxml'] = $gwx57_XC_62( './packages/async-minor/components/showcase/captain-components/list/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/list/index.js";define("packages/async-minor/components/showcase/captain-components/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("7jdR",{"7jdR":function(e,t){var o=0;Component({properties:{loading:{type:Boolean,value:!1,observer(e){!e&&this.properties.autoCheck&&setTimeout(()=>{this.check()},500)}},finished:{type:Boolean,value:!1},relativeTo:{type:String,value:"viewport"},bottomDistance:{type:Number,value:200},disabled:{type:Boolean,value:!1,observer:"removeObserver"},autoCheck:{type:Boolean,value:!1}},ready(){this.initObserver()},detached(){this.removeObserver()},methods:{initObserver(){var{relativeTo:e,bottomDistance:t,disabled:o}=this.properties;if(!o){var i={bottom:t},r=this.createIntersectionObserver();"viewport"===e?r.relativeToViewport(i):r.relativeTo(e,i),r.observe(".c-hook",e=>{var{intersectionRatio:t}=e,{loading:o,finished:i,disabled:r}=this.properties;!o&&!i&&!r&&t>0&&this.triggerEvent("load")}),this.ob=r}},removeObserver(){this.ob&&(this.ob.disconnect(),this.ob=null)},check(){var{loading:e,finished:t,disabled:i,bottomDistance:r}=this.properties;e||t||i||this.createSelectorQuery().select(".c-hook").boundingClientRect(e=>{e&&e.top>=0&&e.top<=(o||(o=wx.getSystemInfoSync().windowHeight),o+r)&&this.triggerEvent("load")}).exec()}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/list/index.js'});require("packages/async-minor/components/showcase/captain-components/list/index.js");$gwx57_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_63 || [];
function gz$gwx57_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[7],[3,'linkType']],[1,'otherWeapp']],[[2,'==='],[[7],[3,'useShortLink']],[1,1]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'linkType']],[1,'otherWeapp']],[[2,'!'],[[7],[3,'useShortLink']]]])
Z([[2,'==='],[[7],[3,'linkType']],[1,'chat']])
Z([3,'handleContactBack'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'businessId']],[1,'']])
Z([3,'btn custom-class'])
Z([3,'contact'])
Z([[2,'||'],[[6],[[7],[3,'im']],[3,'sourceParam']],[1,'']])
Z([[7],[3,'customStyle']])
Z([[2,'==='],[[7],[3,'linkType']],[1,'share']])
Z(z[3])
Z(z[5])
Z([3,'share'])
Z(z[8])
Z([1,true])
Z([3,'handleTap'])
Z([3,'custom-class'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_63=true;
var x=['./packages/async-minor/components/showcase/captain-components/navigator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_63_1()
var o0O=_v()
_(r,o0O)
if(_oz(z,0,e,s,gg)){o0O.wxVkey=1
var cAP=_n('slot')
_(o0O,cAP)
}
else if(_oz(z,1,e,s,gg)){o0O.wxVkey=2
var oBP=_n('slot')
_(o0O,oBP)
}
else if(_oz(z,2,e,s,gg)){o0O.wxVkey=3
var lCP=_mz(z,'button',['bind:contact',3,'businessId',1,'class',2,'openType',3,'sessionFrom',4,'style',5],[],e,s,gg)
var aDP=_n('slot')
_(lCP,aDP)
_(o0O,lCP)
}
else if(_oz(z,9,e,s,gg)){o0O.wxVkey=4
var tEP=_mz(z,'button',['bind:contact',10,'class',1,'openType',2,'style',3],[],e,s,gg)
var eFP=_n('slot')
_(tEP,eFP)
_(o0O,tEP)
}
else{o0O.wxVkey=5
var bGP=_mz(z,'view',['bind:tap',15,'class',1,'style',2],[],e,s,gg)
var oHP=_n('slot')
_(bGP,oHP)
_(o0O,bGP)
}
o0O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.wxml'] = [$gwx57_XC_63, './packages/async-minor/components/showcase/captain-components/navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/navigator/index.wxml'] = $gwx57_XC_63( './packages/async-minor/components/showcase/captain-components/navigator/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/navigator/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/navigator/index.js";define("packages/async-minor/components/showcase/captain-components/navigator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pudG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{pudG:function(e,t,r){r.r(t);var a=r("Fcif"),s=r("iBvy");Component({behaviors:[s.a],externalClasses:["custom-class"],properties:{customStyle:String},methods:{handleTap(e){var{detail:t}=e;this.triggerEvent("navigate",Object(a.a)({},t,this.properties.itemInfo))},handleContactBack(e){var{detail:t}=e;this.triggerEvent("contactback",t)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/navigator/index.js'});require("packages/async-minor/components/showcase/captain-components/navigator/index.js");$gwx57_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_64 || [];
function gz$gwx57_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-column-item'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'column']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'columnUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_64=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_64_1()
var oJP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'statusList',3,'subtitle',4,'thumbnail',5,'title',6,'url',7],[],e,s,gg)
_(r,oJP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = [$gwx57_XC_64, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml'] = $gwx57_XC_64( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("92OU",Object.assign({},require("../../../../../c.js").modules,require("~/c.js").modules,{"92OU":function(t,e,a){a.r(e);var s=a("oePL"),i=0,u=1,r=2,o=3,c=4,p=5,d=6;Component({properties:{themeClass:String,column:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===i,getBuyStatus(t){var{showPriceInfo:e}=this.data,{price:a,isBought:s=!1,isFree:m=!1,isVipDiscount:n=!1,isFreeForVip:l=!1,isGroupOn:h=!1}=t;return e?s?i:m?u:l?o:0===a?u:h?p:n?c:r:d},initState(){var{column:t={}}=this.data,e=this.getBuyStatus(t);this.setData({buyStatus:e,isPaid:this.getPaidStatus(e)}),this.parseComputed()},parseComputed(){var{column:t,isPaid:e,buyStatus:a}=this.data;this.setData({"computed.subtitle":s.a.subtitle(t,e),"computed.thumbnailUrl":s.a.thumbnailUrl(t),"computed.statusList":s.a.statusList(t,e),"computed.priceText":s.a.priceText(t,a),"computed.priceTagText":s.a.priceTagText(t,a),"computed.columnUrl":s.a.columnUrl(t)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-column-item/index.js");$gwx57_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_65 || [];
function gz$gwx57_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([[6],[[7],[3,'computed']],[3,'priceTagText']])
Z([3,'cap-content-item'])
Z([[6],[[7],[3,'computed']],[3,'icon']])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'computed']],[3,'subtitle']])
Z([[6],[[7],[3,'computed']],[3,'thumbnailUrl']])
Z([[6],[[7],[3,'content']],[3,'title']])
Z([[6],[[7],[3,'computed']],[3,'contentUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_65=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_65_1()
var cLP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'bottomTagText',1,'class',2,'icon',3,'statusList',4,'subtitle',5,'thumbnail',6,'title',7,'url',8],[],e,s,gg)
_(r,cLP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = [$gwx57_XC_65, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml'] = $gwx57_XC_65( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tvNx",Object.assign({},require("../../../../../c.js").modules,{tvNx:function(t,e,i){i.r(e);var a=i("lDC5"),u=0,s=1,n=2,o=3,r=4,c=5,p=6,d=7,l=8;Component({properties:{content:{type:Object,value:{}},showPriceInfo:Boolean},data:{buyStatus:0,isPaid:!1,inColumn:!1,columnOnly:!1,typeSuffix:"",computed:{}},attached(){this.initState()},methods:{getPaidStatus:t=>t===u,getBuyStatus(t,e){var{showPriceInfo:i}=this.data,{price:a,isBought:m=!1,isFree:f=!1,isVipDiscount:h=!1,isFreeForVip:S=!1,isGroupOn:x=!1}=t;return i?m?u:f?s:e?o:S?r:0===a?d:x?p:h?c:n:l},getTypeSuffix:t=>["","读","听","看","看"][+t],getCountSuffix:t=>["","学习","学习","观看","观看"][+t],initState(){var{content:t={}}=this.data,e=!!t.columnAlias,i=2===t.sellerType,a=this.getBuyStatus(t,i);this.setData({columnOnly:i,inColumn:e,buyStatus:a,isPaid:this.getPaidStatus(a),typeSuffix:this.getTypeSuffix(t.mediaType),countSuffix:this.getCountSuffix(t.mediaType)}),this.parseComputed()},goToContent(t){var{alias:e}=t.currentTarget.dataset;e&&wx.navigateTo({url:"/packages/paidcontent/content/index?alias="+e})},parseComputed(){var{content:t,inColumn:e,isPaid:i,typeSuffix:u,countSuffix:s,buyStatus:n}=this.data;this.setData({"computed.subtitle":a.a.subtitle(t,e),"computed.thumbnailUrl":a.a.thumbnailUrl(t),"computed.icon":a.a.icon(t),"computed.statusList":a.a.statusList(t,i,s),"computed.priceText":a.a.priceText(t,n,u),"computed.priceTagText":a.a.priceTagText(t,n),"computed.contentUrl":a.a.contentUrl(t)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-content-item/index.js");$gwx57_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_66 || [];
function gz$gwx57_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'live']],[3,'buyStatus']],[[6],[[6],[[7],[3,'live']],[3,'buyStatus']],[3,'isBought']]],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([3,'cap-live-item'])
Z([3,'https://img01.yzcdn.cn/weapp/wsc/f1QVqZ.png'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[6],[[7],[3,'live']],[3,'summary']])
Z([[6],[[7],[3,'live']],[3,'cover']])
Z([[6],[[7],[3,'live']],[3,'title']])
Z([[6],[[7],[3,'statusText']],[[6],[[7],[3,'live']],[3,'liveStatus']]])
Z([[6],[[7],[3,'statusColor']],[[6],[[7],[3,'live']],[3,'liveStatus']]])
Z([[6],[[7],[3,'live']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_66=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_66_1()
var oNP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'class',1,'icon',2,'statusList',3,'subtitle',4,'thumbnail',5,'title',6,'titleTag',7,'titleTagClass',8,'url',9],[],e,s,gg)
_(r,oNP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'] = [$gwx57_XC_66, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml'] = $gwx57_XC_66( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("8GPk",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"8GPk":function(e,t,i){i.r(t);var r=i("Fcif"),s=i("D2kW");Component({properties:{liveItem:Object,showPriceInfo:Boolean,pageView:Number},data:{slots:{title:!0,label:!0},statusText:["已删除","未开始","直播中","回看"],statusColor:["","success","danger",""],live:{},computed:{}},attached(){this.setData({live:this.covertLiveItem(this.properties.liveItem)}),this.parseComputed()},methods:{covertLiveItem(e){var{buyStatus:t={}}=e;return this.genPriceFreeTag(Object(r.a)({},e,t,{price:((t.price||e.price)/100).toFixed(2),title:e.title||"",url:"/packages/paidcontent/live/index?alias="+e.alias}))},genPriceFreeTag(e){if(!e.showPriceInfo)return e.freetext="",e.price=null,e;if(e.isBought)e.buytext="已购买";else if(e.isFreeForVip)e.freetext="会员免费",e.price=null;else if(e.isGroupOn)e.tag=e.groupOnNum+"人拼团价";else if(e.isVipDiscount)e.tag="会员价";else switch(e.sellerType){case 1:0==e.price?(e.freetext="免费",e.price=null):e.showPriceInfo&&(e.price=null);break;case 2:e.isFree?(e.freetext="免费",e.price=null):e.price=null;break;case 3:(0==e.price||e.isFree)&&(e.freetext="免费",e.price=null);}return e},parseComputed(){var{live:e}=this.data;this.setData({"computed.statusList":s.a.statusList(e),"computed.priceText":s.a.priceText(e)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-live-item/index.js");$gwx57_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_67 || [];
function gz$gwx57_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isPaid']],[1,''],[1,'theme-color']])
Z([[6],[[7],[3,'computed']],[3,'priceText']])
Z([3,'cap-member-item'])
Z([[6],[[7],[3,'computed']],[3,'statusList']])
Z([[2,'||'],[[7],[3,'summary']],[1,'']])
Z([[7],[3,'cover']])
Z([[7],[3,'title']])
Z([a,[3,'/packages/paidcontent/rights/index?alias\x3d'],[[7],[3,'alias']]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_67=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_67_1()
var oPP=_mz(z,'a',['bottomCornerClass',0,'bottomCornerText',1,'class',1,'statusList',2,'subtitle',3,'thumbnail',4,'title',5,'url',6],[],e,s,gg)
_(r,oPP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'] = [$gwx57_XC_67, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml'] = $gwx57_XC_67( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("L7BR",Object.assign({},require("../../../../../c.js").modules,{L7BR:function(e,t,a){a.r(t);var r=a("Dq5y");Component({properties:{hideTag:{type:Boolean,value:!1},themeClass:String,alias:{type:String,value:""},cover:{type:String,value:""},count:{type:Number,value:0},subCount:{type:Number,value:0},summary:{type:String,value:""},title:{type:String,value:""},price:null,time:{type:String,value:""},noBorder:{type:Boolean,value:!1},hasBuy:{type:Boolean,value:!1},isGroupon:{type:Boolean,value:!1},grouponNum:{type:Number,value:0},isFree:Number,isPaid:Boolean,isVip:{type:Boolean,value:!1},tagName:{type:Number,value:0},showPriceInfo:Boolean},data:{computed:{}},attached(){this.parseComputed()},methods:{goToMember(e){var{alias:t}=e.currentTarget.dataset;t&&wx.navigateTo({url:"/packages/paidcontent/rights/index?alias="+t})},parseComputed(){var{count:e,subCount:t,isPaid:a,price:u,showPriceInfo:o}=this.data;this.setData({"computed.statusList":r.a.statusList(e,t,a),"computed.priceText":r.a.priceText(a,u,o)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-member-item/index.js");$gwx57_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_68 || [];
function gz$gwx57_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'punch-item '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'card']],[1,'punch-item--card'],[1,'']]])
Z([3,'punch-item__item'])
Z([[7],[3,'slots']])
Z([[7],[3,'statusList']])
Z([1,true])
Z([[7],[3,'themeClass']])
Z([[6],[[7],[3,'punch']],[3,'coverUrl']])
Z([1,56])
Z([1,98])
Z([[6],[[7],[3,'punch']],[3,'name']])
Z([[2,'?:'],[[7],[3,'price']],[[2,'+'],[1,'￥'],[[2,'/'],[[7],[3,'price']],[1,100]]],[1,'']])
Z([[7],[3,'url']])
Z([[2,'==='],[[7],[3,'mode']],[1,'card']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_68=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_68_1()
var aRP=_n('view')
_rz(z,aRP,'class',0,e,s,gg)
var eTP=_mz(z,'a',['externalClass',1,'slots',1,'statusList',2,'supportsMultiLines',3,'themeClass',4,'thumbnail',5,'thumbnailHeight',6,'thumbnailWidth',7,'title',8,'topCornerText',9,'url',10],[],e,s,gg)
_(aRP,eTP)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,12,e,s,gg)){tSP.wxVkey=1
}
tSP.wxXCkey=1
_(r,aRP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'] = [$gwx57_XC_68, './packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml'] = $gwx57_XC_68( './packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("bE4d",{bE4d:function(a,t){var s=1,e=2,i=3;Component({properties:{themeClass:String,mode:String,bought:Boolean,disabled:Boolean,price:Number,punch:{type:Object,observer:"initState"}},data:{statusList:[],url:"",tagText:"",slots:{icon:!0}},methods:{initState(a){var t="/packages/new-punch/introduction/index?alias="+a.alias;(this.data.bought||a.bought)&&(t="/packages/new-punch/task/index?alias="+a.alias+"&startDate="+a.startAt+"&proceedStatus="+a.proceedStatus);var n=[],o="",u="",r="";switch(a.proceedStatus){case s:o="未开始",u="共计"+(a.totalDays||0)+"天",r="暂未开始打卡";break;case e:o="进行中",u="已进行"+(a.proceedingDays||0)+"天",r="你已打卡"+(a.customerGciTimes||0)+"次";break;case i:o="已结束",u="共计"+(a.totalDays||0)+"天",r="你已打卡"+(a.customerGciTimes||0)+"次";}0===a.status&&(o="已删除",t=""),this.data.bought||a.bought||(r=""),n.push(u),r&&n.push(r),this.setData({tagText:o,statusList:n,url:this.data.disabled?"":t})},onMyPunchTap(){wx.navigateTo({url:this.data.bought||this.data.punch.bought?"/packages/new-punch/rank/index?alias="+this.data.punch.alias:"/packages/new-punch/introduction/index?alias="+this.data.punch.alias})},onIntroTap(){wx.navigateTo({url:"/packages/new-punch/introduction/index?alias="+this.data.punch.alias})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/cap-punch-item/index.js");$gwx57_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_69 || [];
function gz$gwx57_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'paidcontent-item external-class'])
Z([3,'none'])
Z([[7],[3,'url']])
Z([[7],[3,'navigateType']])
Z(z[2])
Z([3,'paidcontent-item__thumbnail-wrapper'])
Z([[6],[[7],[3,'slots']],[3,'thumbnail']])
Z([3,'thumbnail'])
Z([1,true])
Z([[7],[3,'statusTag']])
Z([[6],[[7],[3,'slots']],[3,'icon']])
Z([3,'icon'])
Z(z[8])
Z([[7],[3,'courseTypeName']])
Z([3,'paidcontent-item-detail'])
Z([a,[3,'height: '],[[7],[3,'thumbnailHeight']],[3,'px']])
Z([3,'paidcontent-item-row'])
Z([3,'paidcontent-item-col'])
Z([3,'paidcontent-item__title-bar'])
Z([[6],[[7],[3,'slots']],[3,'title']])
Z([3,'title'])
Z(z[8])
Z([[7],[3,'titleTag']])
Z([3,'paidcontent-item__title-tag'])
Z([[7],[3,'titleTagClass']])
Z([[2,'||'],[[6],[[7],[3,'slots']],[3,'subtitle']],[[7],[3,'_subtitle']]])
Z([a,[3,'paidcontent-item__subtitle '],[[2,'?:'],[[7],[3,'bottomTagText']],[1,''],[1,'paidcontent-item__subtitle--notag']]])
Z([[6],[[7],[3,'slots']],[3,'subtitle']])
Z([3,'subtitle'])
Z(z[8])
Z([[2,'!'],[[12],[[7],[3,'isIOS']],[[5]]]])
Z([3,'paidcontent-item-col paidcontent-item__corner-top'])
Z([[6],[[7],[3,'slots']],[3,'topTag']])
Z([3,'topTag'])
Z(z[8])
Z([[7],[3,'topTagText']])
Z([3,'paidcontent-item__top-tag paidcontent-item-tag'])
Z(z[8])
Z([3,'danger'])
Z([3,'paidcontent-item-row paidcontent-item-detail__footer'])
Z([3,'paidcontent-item-col paidcontent-item__status-list'])
Z([[6],[[7],[3,'slots']],[3,'status']])
Z([3,'status'])
Z(z[8])
Z([[2,'!'],[[7],[3,'isIOS']]])
Z([3,'paidcontent-item-col paidcontent-item__corner-bottom'])
Z([[6],[[7],[3,'slots']],[3,'bottomTag']])
Z([3,'bottomTag'])
Z(z[8])
Z([[7],[3,'bottomTagText']])
Z([[7],[3,'themeGeneral']])
Z([3,'paidcontent-item__bottom-tag paidcontent-item-tag'])
Z(z[8])
Z([[2,'?:'],[[7],[3,'bottomCornerClass']],[1,'general'],[1,'']])
Z([3,'paidcontent-item__corner-bottom-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_69=true;
var x=['./packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_69_1()
var oVP=_mz(z,'navigator',['class',0,'hoverClass',1,'path',1,'type',2,'url',3],[],e,s,gg)
var xWP=_n('view')
_rz(z,xWP,'class',5,e,s,gg)
var oXP=_v()
_(xWP,oXP)
if(_oz(z,6,e,s,gg)){oXP.wxVkey=1
var o2P=_n('slot')
_rz(z,o2P,'name',7,e,s,gg)
_(oXP,o2P)
}
else{oXP.wxVkey=2
}
var fYP=_v()
_(xWP,fYP)
if(_oz(z,9,e,s,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(xWP,cZP)
if(_oz(z,10,e,s,gg)){cZP.wxVkey=1
var c3P=_n('slot')
_rz(z,c3P,'name',11,e,s,gg)
_(cZP,c3P)
}
else{cZP.wxVkey=2
}
var h1P=_v()
_(xWP,h1P)
if(_oz(z,13,e,s,gg)){h1P.wxVkey=1
}
oXP.wxXCkey=1
fYP.wxXCkey=1
cZP.wxXCkey=1
h1P.wxXCkey=1
_(oVP,xWP)
var o4P=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var l5P=_n('view')
_rz(z,l5P,'class',16,e,s,gg)
var t7P=_n('view')
_rz(z,t7P,'class',17,e,s,gg)
var b9P=_n('view')
_rz(z,b9P,'class',18,e,s,gg)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,19,e,s,gg)){o0P.wxVkey=1
var xAQ=_n('slot')
_rz(z,xAQ,'name',20,e,s,gg)
_(o0P,xAQ)
}
else{o0P.wxVkey=2
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,22,e,s,gg)){oBQ.wxVkey=1
var fCQ=_mz(z,'b',['customClass',23,'type',1],[],e,s,gg)
_(oBQ,fCQ)
}
oBQ.wxXCkey=1
oBQ.wxXCkey=3
}
o0P.wxXCkey=1
o0P.wxXCkey=3
_(t7P,b9P)
var e8P=_v()
_(t7P,e8P)
if(_oz(z,25,e,s,gg)){e8P.wxVkey=1
var cDQ=_n('view')
_rz(z,cDQ,'class',26,e,s,gg)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,27,e,s,gg)){hEQ.wxVkey=1
var oFQ=_n('slot')
_rz(z,oFQ,'name',28,e,s,gg)
_(hEQ,oFQ)
}
else{hEQ.wxVkey=2
}
hEQ.wxXCkey=1
_(e8P,cDQ)
}
e8P.wxXCkey=1
_(l5P,t7P)
var a6P=_v()
_(l5P,a6P)
if(_oz(z,30,e,s,gg)){a6P.wxVkey=1
var cGQ=_n('view')
_rz(z,cGQ,'class',31,e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,32,e,s,gg)){oHQ.wxVkey=1
var lIQ=_n('slot')
_rz(z,lIQ,'name',33,e,s,gg)
_(oHQ,lIQ)
}
else{oHQ.wxVkey=2
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,35,e,s,gg)){aJQ.wxVkey=1
var tKQ=_mz(z,'b',['customClass',36,'plain',1,'type',2],[],e,s,gg)
_(aJQ,tKQ)
}
aJQ.wxXCkey=1
aJQ.wxXCkey=3
}
oHQ.wxXCkey=1
oHQ.wxXCkey=3
_(a6P,cGQ)
}
a6P.wxXCkey=1
a6P.wxXCkey=3
_(o4P,l5P)
var eLQ=_n('view')
_rz(z,eLQ,'class',39,e,s,gg)
var oNQ=_n('view')
_rz(z,oNQ,'class',40,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,41,e,s,gg)){xOQ.wxVkey=1
var oPQ=_n('slot')
_rz(z,oPQ,'name',42,e,s,gg)
_(xOQ,oPQ)
}
else{xOQ.wxVkey=2
}
xOQ.wxXCkey=1
_(eLQ,oNQ)
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,44,e,s,gg)){bMQ.wxVkey=1
var fQQ=_n('view')
_rz(z,fQQ,'class',45,e,s,gg)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,46,e,s,gg)){cRQ.wxVkey=1
var hSQ=_n('slot')
_rz(z,hSQ,'name',47,e,s,gg)
_(cRQ,hSQ)
}
else{cRQ.wxVkey=2
var oTQ=_v()
_(cRQ,oTQ)
if(_oz(z,49,e,s,gg)){oTQ.wxVkey=1
var cUQ=_mz(z,'b',['color',50,'customClass',1,'plain',2],[],e,s,gg)
_(oTQ,cUQ)
}
var oVQ=_mz(z,'a',['color',53,'customClass',1],[],e,s,gg)
_(cRQ,oVQ)
oTQ.wxXCkey=1
oTQ.wxXCkey=3
}
cRQ.wxXCkey=1
cRQ.wxXCkey=3
_(bMQ,fQQ)
}
bMQ.wxXCkey=1
bMQ.wxXCkey=3
_(o4P,eLQ)
_(oVP,o4P)
_(r,oVP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'] = [$gwx57_XC_69, './packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml'] = $gwx57_XC_69( './packages/async-minor/components/showcase/captain-components/paidcontent/item/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/paidcontent/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js";define("packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("P1MD",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{P1MD:function(t,e,a){a.r(e);var r=a("a1Mm"),i=a("6i0Q"),l=a("9KEa"),{platform:s}=Object(l.b)();Component({externalClasses:["external-class"],options:{multipleSlots:!0,addGlobalClass:!0},properties:{slots:{type:Object,value:{thumbnail:!1,icon:!1,title:!1,subtitle:!1,status:!1,label:!1}},navigateType:{type:String,value:"navigate"},url:String,thumbnail:String,title:String,titleTag:String,titleTagClass:String,supportsMultiLines:Boolean,subtitle:{type:String,observer(t){this.setData({_subtitle:t.replace(/\n/g," ")})}},statusList:Array,topCornerText:String,topTagText:String,topCornerClass:String,bottomCornerText:String,bottomTagText:String,bottomCornerClass:String,thumbnailHeight:{type:Number,value:64},thumbnailWidth:{type:Number,value:110},icon:String,collectFormId:{type:Boolean,value:!1},courseTypeName:{type:String,value:""}},data:{_subtitle:"",isIOS:"ios"===s},attached(){this.setData({_thumbnail:Object(r.a)(this.data.thumbnail,"!220x220.jpg")}),i.a.getThemeColor("general").then(t=>{this.setData({themeGeneral:t})})},methods:{goTo(){this.data.url&&wx.navigateTo({url:this.data.url})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js'});require("packages/async-minor/components/showcase/captain-components/paidcontent/item/index.js");$gwx57_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_70 || [];
function gz$gwx57_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z([3,'handleGoodsItemClick'])
Z([3,'handleLoadMore'])
Z([[7],[3,'borderRadiusType']])
Z([[7],[3,'cornerMarkImage']])
Z([[7],[3,'cornerMarkType']])
Z([[7],[3,'extraData']])
Z([3,'goods-item-corner-mark'])
Z([3,'e'])
Z([3,'c'])
Z([3,'b'])
Z([3,'goods-item-ump-tags'])
Z([3,'d'])
Z([[7],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-goods-layout'])
Z([[7],[3,'imageFillStyle']])
Z([[7],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[7],[3,'isShowMore']])
Z([[7],[3,'layout']])
Z([[7],[3,'curList']])
Z([[7],[3,'moreButtonType']])
Z([[7],[3,'moreUrl']])
Z([[7],[3,'openSwipePagination']])
Z([[7],[3,'pageMargin']])
Z([[7],[3,'redirectType']])
Z([[7],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[7],[3,'showUmpTags']])
Z([[7],[3,'sizeType']])
Z([[7],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[33])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_70=true;
var x=['./packages/async-minor/components/showcase/captain-components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_70_1()
var aXQ=_mz(z,'a',['appId',0,'bind:buy',1,'bind:item-click',1,'bind:load-more',2,'borderRadiusType',3,'cornerMarkImage',4,'cornerMarkType',5,'extraData',6,'goodsMargin',13,'heightStyle',14,'id',15,'imageFillStyle',16,'imageRatio',17,'infoData',18,'isShowMore',19,'layout',20,'list',21,'moreButtonType',22,'moreUrl',23,'openSwipePagination',24,'pageMargin',25,'redirectType',26,'showCornerMark',27,'showLastSelfDefineItem',28,'showUmpTags',29,'sizeType',30,'umpTagsMaxCount',31],['wx-goods-item-corner-mark',7,'wx-goods-item-extra',8,'wx-goods-item-price',9,'wx-goods-item-tag-info',10,'wx-goods-item-ump-tags',11,'wx-item-extra',12],e,s,gg)
var tYQ=_n('view')
_rz(z,tYQ,'slot',33,e,s,gg)
var eZQ=_n('slot')
_rz(z,eZQ,'name',34,e,s,gg)
_(tYQ,eZQ)
_(aXQ,tYQ)
_(r,aXQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.wxml'] = [$gwx57_XC_70, './packages/async-minor/components/showcase/captain-components/recommend/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/recommend/index.wxml'] = $gwx57_XC_70( './packages/async-minor/components/showcase/captain-components/recommend/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/recommend/index.js";define("packages/async-minor/components/showcase/captain-components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("akLL",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{akLL:function(t,e,o){o.r(e);var a=o("Fcif"),s=o("3tyi"),i=o("mvTU"),r=o("flXC");Component({type:"goods",options:{multipleSlots:!0},behaviors:[r.a,i.a],properties:{list:{type:Array,value:[],observer(t){this.setData({curList:this.computeGoodsLayoutList(t)})}},skeletonNumber:{type:Number,value:0,observer(t){this.setSkeleton(t)}},showSoldNum:{type:Boolean,value:!1,observer(t){this.computeInfoItemData("showSoldNum",t)}},showOriginPrice:Boolean,isShowMore:Boolean,moreUrl:String,moreButtonType:{type:Number,value:1},isPlugin:Boolean,openSwipePagination:Boolean,heightStyle:{type:String,value:""}},data:{curList:[],infoData:{}},attached(){this.setData({infoData:this.computeInfoData()})},methods:{computeGoodsLayoutList:t=>t.map(t=>(t.isSoldout=2==+t.soldStatus&&0!=+t.buyWay,t)),computeInfoData(){return Object(s.a)(this.data,"showTitle","showSubTitle","showPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType","isPlugin","showOriginPrice","imageRatio","imageFillStyle","borderRadiusType")},computeInfoItemData(t,e){var o={};o["infoData."+t]=e,this.setData(Object(a.a)({},o))},setSkeleton(t){this.setData({curList:this.computeGoodsLayoutList(this.data.list).concat(new Array(t).fill({skeleton:!0}))})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/recommend/index.js'});require("packages/async-minor/components/showcase/captain-components/recommend/index.js");$gwx57_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_71 || [];
function gz$gwx57_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_71=true;
var x=['./packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_71_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'] = [$gwx57_XC_71, './packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/skeleton/index.wxml'] = $gwx57_XC_71( './packages/async-minor/components/showcase/captain-components/skeleton/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/skeleton/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/skeleton/index.js";define("packages/async-minor/components/showcase/captain-components/skeleton/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("UdPT",{UdPT:function(t,e){Component({externalClasses:["custom-class"],properties:{type:{type:String,value:"text"},rows:{type:Number,value:1},fontSize:{type:Number,value:12},lineHeight:{type:Number,value:16},color:{type:String,value:"#f2f2f2"},rectStyle:{type:String,value:"width: 20px; height: 20px;"}},data:{rowStyle:""},attached(){this.setData({rowStyle:this.computeRowStyle(),rowsList:new Array(this.data.rows)})},methods:{computeRowStyle(){var{color:t,fontSize:e,lineHeight:r}=this.data;return"background-color: "+t+"; height: "+e+"px; padding: "+Math.max((r-e)/2,2)+"px 0"}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/skeleton/index.js'});require("packages/async-minor/components/showcase/captain-components/skeleton/index.js");$gwx57_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_72 || [];
function gz$gwx57_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_72=true;
var x=['./packages/async-minor/components/showcase/captain-components/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_72_1()
var x3Q=_n('slot')
_(r,x3Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = [$gwx57_XC_72, './packages/async-minor/components/showcase/captain-components/sticky/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/sticky/index.wxml'] = $gwx57_XC_72( './packages/async-minor/components/showcase/captain-components/sticky/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/sticky/index.js";define("packages/async-minor/components/showcase/captain-components/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("psjG",{psjG:function(t,e){Component({externalClasses:["sticky-wrap-class"],properties:{offsetTop:{type:Number,value:0,observer:"setWrapStyle"},zIndex:{type:Number,value:1},stickyHeight:{type:Number,value:10,observer(t){this.setData({indexStyle:"height: "+t+"px"})}}},attached(){var{stickyHeight:t}=this.data;this.setData({indexStyle:"height: "+t+"px"})},detached(){this.createIntersectionObserver().disconnect()},ready(){this.observerContentScroll()},data:{indexStyle:"",wrapStyle:"",position:""},methods:{observerContentScroll(){this.createIntersectionObserver().disconnect(),this.createIntersectionObserver({thresholds:[1]}).relativeToViewport().observe(".showcase-sticky-box",t=>{var{intersectionRatio:e}=t,s=1!==e?"top":"";this.triggerEvent("scroll",{isFixed:"top"===s}),this.setPosition(s)})},setPosition(t){t!==this.data.position&&this.setData({position:t},()=>{this.setWrapStyle()})},setWrapStyle(){var{offsetTop:t,position:e,zIndex:s}=this.data,i="";switch(e){case"top":i="\n            top: "+t+"px;\n            position: fixed;\n            z-index: "+s+";\n          ";break;case"bottom":i="\n            top: auto;\n            bottom: 0;\n          ";break;default:i="";}i!==this.data.wrapStyle&&this.setData({wrapStyle:i})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/sticky/index.js'});require("packages/async-minor/components/showcase/captain-components/sticky/index.js");$gwx57_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_73 || [];
function gz$gwx57_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
Z([[2,'!'],[[7],[3,'hidePoster']]])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_73=true;
var x=['./packages/async-minor/components/showcase/captain-components/video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_73_1()
var f5Q=_v()
_(r,f5Q)
if(_oz(z,0,e,s,gg)){f5Q.wxVkey=1
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,1,e,s,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
}
f5Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.wxml'] = [$gwx57_XC_73, './packages/async-minor/components/showcase/captain-components/video/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/captain-components/video/index.wxml'] = $gwx57_XC_73( './packages/async-minor/components/showcase/captain-components/video/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/captain-components/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/captain-components/video/index.js";define("packages/async-minor/components/showcase/captain-components/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("xdVS",Object.assign({},require("~/c.js").modules,{xdVS:function(e,t,i){i.r(t);var d=i("9KEa");Component({type:"video",properties:{src:String,poster:String,objectFit:{type:String,value:"contain"}},data:{height:0,hidePoster:!1,showVideo:!1},ready(){this.init()},methods:{init(){this.setData({height:9*Object(d.b)().windowWidth/16,id:Math.random().toString(36).substr(2,9)}),this.videoContext=wx.createVideoContext("video-id",this)},handlePosterClick(){this.setData({showVideo:!0},()=>{setTimeout(()=>{this.setData({hidePoster:!0,showVideo:!0},()=>{this.videoContext.play()})},200)})},handleVideoPlay(e){this.triggerEvent("play",e.detail)},handleVideoPause(e){this.triggerEvent("pause",e.detail)},handleVideoEnded(e){this.triggerEvent("ended",e.detail)},handleUpdateTime(e){this.triggerEvent("timeupdate",e.detail)},pause(){this.videoContext.pause()},play(){this.videoContext.play()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/captain-components/video/index.js'});require("packages/async-minor/components/showcase/captain-components/video/index.js");$gwx57_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_74 || [];
function gz$gwx57_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'>'],[[7],[3,'activeTitleIndex']],[[2,'-'],[1,1]]])
Z([3,'handleScroll'])
Z([3,'handleGroupTouchStart'])
Z([3,'groups'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'shouldCheckActive']]],[[2,'+'],[1,'group-'],[[7],[3,'activeIndex']]],[1,null]])
Z([1,true])
Z(z[6])
Z([[7],[3,'categoryList']])
Z([[7],[3,'index']])
Z([3,'group'])
Z([a,[3,'group-'],z[9]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'banner']],[[6],[[6],[[7],[3,'item']],[3,'banner']],[3,'imageUrl']]])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([[7],[3,'extraData']])
Z([[6],[[7],[3,'item']],[3,'banner']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'item']],[3,'navInfo']],[3,'path']])
Z([3,'linkIndex'])
Z([3,'link'])
Z([[6],[[7],[3,'item']],[3,'subCategoryList']])
Z([[7],[3,'linkIndex']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'appId']])
Z(z[14])
Z(z[15])
Z(z[21])
Z(z[16])
Z([[7],[3,'link']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'link']],[3,'navInfo']],[3,'path']])
Z([[6],[[7],[3,'link']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_74=true;
var x=['./packages/async-minor/components/showcase/category/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_74_1()
var o8Q=_n('view')
_rz(z,o8Q,'class',0,e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,1,e,s,gg)){c9Q.wxVkey=1
}
var o0Q=_mz(z,'scroll-view',['bindscroll',2,'bindtouchstart',1,'class',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
var aBR=function(eDR,tCR,bER,gg){
var xGR=_mz(z,'view',['class',10,'id',1],[],eDR,tCR,gg)
var oHR=_v()
_(xGR,oHR)
if(_oz(z,12,eDR,tCR,gg)){oHR.wxVkey=1
var fIR=_mz(z,'a',['appId',13,'bind:contactback',1,'bind:navigate',2,'im',3,'itemInfo',4,'linkType',5,'path',6],[],eDR,tCR,gg)
_(oHR,fIR)
}
var cJR=_v()
_(xGR,cJR)
var hKR=function(cMR,oLR,oNR,gg){
var aPR=_mz(z,'a',['appId',24,'bind:contactback',1,'bind:navigate',2,'customClass',3,'im',4,'itemInfo',5,'linkType',6,'path',7],[],cMR,oLR,gg)
var tQR=_v()
_(aPR,tQR)
if(_oz(z,32,cMR,oLR,gg)){tQR.wxVkey=1
}
tQR.wxXCkey=1
_(oNR,aPR)
return oNR
}
cJR.wxXCkey=4
_2z(z,22,hKR,eDR,tCR,gg,cJR,'link','linkIndex','{{ linkIndex }}')
oHR.wxXCkey=1
oHR.wxXCkey=3
_(bER,xGR)
return bER
}
lAR.wxXCkey=4
_2z(z,8,aBR,e,s,gg,lAR,'item','index','{{ index }}')
_(o8Q,o0Q)
c9Q.wxXCkey=1
_(r,o8Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = [$gwx57_XC_74, './packages/async-minor/components/showcase/category/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/category/index.wxml'] = $gwx57_XC_74( './packages/async-minor/components/showcase/category/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/category/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/category/index.js";define("packages/async-minor/components/showcase/category/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wKxz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(e,t,i){i.d(t,"a",function(){return a});i("taYb"),i("7WUL");function a(e){var{extraData:t={}}=e;return{linkType:"weapplink"===e.linkType&&2==t.linkType?"otherWeapp":e.linkType||"",appId:t.otherWeappAppid||"",path:t.otherWeappLink||"",useShortLink:+t.useShortLink||0,shortLink:t.shortLink||""}}},wKxz:function(e,t,i){i.r(t);var a=i("Fcif"),r=i("taYb"),n=i("a1Mm"),s=i("zwWb"),o=i("9KEa"),c=i("94yW"),{windowHeight:l,system:h}=Object(o.b)(),d=-1!==h.indexOf("Android");Component({properties:{componentData:{type:Object,value:{},observer:"init"},extraData:{type:Object,value:{}}},data:{categoryList:[],skeletonNumList:[],activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},attached(){this.obList=[],this.groupHeightList=[],this.bannerHeightList=[],this.top=0,this._handleScroll=null},ready(){this.initObserver()},detached(){this.emptyObserver()},methods:{init(){var{categoryList:e=[]}=r.a.toCamelCase(this.properties.componentData);e=e.map(e=>{var{subCategoryList:t=[],banner:i={}}=e;return t.forEach(e=>{e.imageUrl=Object(n.a)(e.imageUrl,"!400x0.jpg"),e.navInfo=Object(c.a)(e)}),i.imageUrl&&(i.imageUrl=Object(n.a)(i.imageUrl,"!650x0.jpg")),Object(a.a)({},e,{navInfo:Object(c.a)(i),subCategoryList:t,banner:i})}),this.setData({categoryList:e,skeletonNumList:this.getSkeletonNumList(e),activeIndex:0,activeTitleIndex:-1,shouldCheckActive:!1,navScrollTop:0,navFixed:!1},()=>{this.calcGroupHeight()})},getSkeletonNumList:e=>e.map(e=>{var t=3-e.subCategoryList.length%3;return 3===t?0:t}),initObserver(){var e=this.createIntersectionObserver();e.relativeToViewport().observe(".hairline",e=>{0===e.intersectionRatio?this.setData({navFixed:!0}):this.setData({navFixed:!1})}),this.obList.push(e)},emptyObserver(){this.obList.forEach(e=>{e.disconnect()}),this.obList=[]},calcGroupHeight(){wx.createSelectorQuery().in(this).selectAll(".group").boundingClientRect(e=>{e&&(this.groupHeightList=e.map(e=>e.height))}).exec(),wx.createSelectorQuery().in(this).selectAll(".groups >>> .banner").boundingClientRect(e=>{if(e&&0!==e.length){var t=0;this.bannerHeightList=this.data.categoryList.map(i=>i.banner&&i.banner.imageUrl?e[t++].height:0)}}).exec(),wx.createSelectorQuery().in(this).select(".category").boundingClientRect(e=>{e&&(this.top=d?e.top:e.top/2)}).exec()},handleScroll(e){this._handleScroll||this.createScrollHandler(),this._handleScroll(e)},createScrollHandler(){this._handleScroll=Object(s.a)(e=>{var{scrollTop:t,deltaY:i}=e.detail,{activeIndex:a,activeTitleIndex:r,shouldCheckActive:n,navFixed:s}=this.data;if(this.fixCategoryContainer(s,i),n){var[o,c]=this.getActiveIndex(t),h={activeTitleIndex:c};if(a!==o)h.activeIndex=o,wx.createSelectorQuery().in(this).select("#nav-item-"+o).boundingClientRect(e=>{var t=e.top;wx.createSelectorQuery().in(this).select(".nav").scrollOffset(e=>{h.navScrollTop=t+e.scrollTop-l/3,this.setData(h)}).exec()}).exec();else{if(r===c)return;this.setData(h)}}},100)},fixCategoryContainer(e,t,i){void 0===i&&(i=30),e&&t>i&&wx.pageScrollTo({scrollTop:this.top,duration:0})},getActiveIndex(e){var t=0,i=0,a=-1;return this.groupHeightList.some((r,n)=>{var{banner:s={}}=this.data.categoryList[n];return t+r>e?(i=n,a=s.imageUrl&&t+this.bannerHeightList[n]>e?-1:n,!0):(t+=r,!1)}),[i,a]},handleNavClick(e){var{navIndex:t}=e.currentTarget.dataset,{banner:i={}}=this.data.categoryList[t],a={activeIndex:t,shouldCheckActive:!1};i.imageUrl?a.activeTitleIndex=-1:a.activeTitleIndex=t,this.setData(a)},handleGroupTouchStart(){var{shouldCheckActive:e}=this.data;e||this.setData({shouldCheckActive:!0})},handleNavigate(e){var{detail:t={}}=e;this.triggerEvent("navigate",t)},handleContactBack(e){var{detail:t={}}=e;this.triggerEvent("contactback",t)}}})},zwWb:function(e,t,i){var a=i("Ix7h");t.a=a.a}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/category/index.js'});require("packages/async-minor/components/showcase/category/index.js");$gwx57_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_75 || [];
function gz$gwx57_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-code-icon'])
Z([[7],[3,'number']])
Z([[7],[3,'showArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_75=true;
var x=['./packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_75_1()
var bSR=_n('view')
_rz(z,bSR,'class',0,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,1,e,s,gg)){oTR.wxVkey=1
}
var xUR=_v()
_(bSR,xUR)
if(_oz(z,2,e,s,gg)){xUR.wxVkey=1
}
oTR.wxXCkey=1
xUR.wxXCkey=1
_(r,bSR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'] = [$gwx57_XC_75, './packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml'] = $gwx57_XC_75( './packages/async-minor/components/showcase/components/lottery-code-icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/components/lottery-code-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/components/lottery-code-icon/index.js";define("packages/async-minor/components/showcase/components/lottery-code-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QRDw",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{QRDw:function(t,e,i){i.r(e);var s=i("rqVN"),o=i("GFa9"),r=i("gNlG"),a=i("8B9M"),n=Object(a.a)();Object(s.b)({data:{number:0,showArrow:!0,btnText:"滑动浏览"},behaviors:[r.a],ready(){setTimeout(()=>{this.setPageScrollControlSubscribe(this.handleScroll,this)},2e3)},detached(){clearTimeout(this.timer),this.delPageScrollControlSubscribe(this.handleScroll,this)},methods:{handleScroll(t){var e=this,{scrollTop:i}=t,s=getCurrentPages(),{options:o}=s[s.length-1];if(this.options=o,this.initScrollTop||(this.initScrollTop=i),i!==this.initScrollTop&&!this.begin){this.begin=!0;for(var r=function(t){e.timer=setTimeout(()=>{e.setYZData({btnText:"浏览 "+(30-t)+" 秒"}),30===t&&e.joinActivity()},1e3*t)},a=0;a<31;a++)r(a)}},joinActivity(){var{alias:t,codeAlias:e}=this.options||{},i={kdtId:n.getKdtId(),eventType:3,pageAlias:t,alias:e};n.request({path:"/wscump/lottery-code/join.json",data:i}).then(t=>{var e=t?t.tickets.length:0;e&&(wx.showToast({title:"任务完成，获得"+e+"个幸运码",icon:"none"}),this.setYZData({btnText:"返回抽奖页",number:e,showArrow:!1}))}).catch(t=>{wx.showToast({title:t.msg||"获取抽奖码失败",icon:"none"}),this.setYZData({btnText:"返回抽奖页",showArrow:!1})})},toBack(){if("返回抽奖页"===this.data.btnText){var{codeAlias:t}=this.options||{};o.a.redirect({url:"/packages/ump/lottery-code/index?alias="+t})}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/components/lottery-code-icon/index.js'});require("packages/async-minor/components/showcase/components/lottery-code-icon/index.js");$gwx57_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_76 || [];
function gz$gwx57_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickDialogConfirm'])
Z([3,'cross-store-coupon-dialog'])
Z([1,true])
Z([[7],[3,'crossDialogShow']])
Z([1,false])
Z([[7],[3,'crossDialogTitle']])
Z(z[2])
Z([[7],[3,'authDialogShow']])
Z([[4],[[5],[1,'mobile']]])
Z([3,'onAuthClose'])
Z([3,'onAuthSuccess'])
Z([3,'mobile-dialog__content-button-confirm'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_76=true;
var x=['./packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_76_1()
var cXR=_mz(z,'a',['bind:close',0,'class',1,'closeOnClickOverlay',1,'show',2,'showConfirmButton',3,'title',4,'useSlot',5],[],e,s,gg)
_(r,cXR)
var fWR=_v()
_(r,fWR)
if(_oz(z,7,e,s,gg)){fWR.wxVkey=1
var hYR=_mz(z,'b',['authTypeList',8,'bind:fail',1,'bind:next',2,'class',3],[],e,s,gg)
_(fWR,hYR)
}
fWR.wxXCkey=1
fWR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = [$gwx57_XC_76, './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml'] = $gwx57_XC_76( './packages/async-minor/components/showcase/components/platform-coupon-pop/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/components/platform-coupon-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/components/platform-coupon-pop/index.js";define("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("apz0",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{apz0:function(o,t,a){a.r(t);var e=a("DXKY"),i=a("9Bnu"),s=a("taYb"),l=a("2wjL"),r=a("GFa9"),c=a("jA1y");Component({properties:{},data:{crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",authDialogShow:!1,tempAlias:""},attached(){e.a.on("feature-platform-coupon:open",o=>{var t=s.a.toCamelCase(o),{promoterResourceAlias:a="",linkType:e="",linkUrl:r=""}=t,c="";c="platform_coupon"===e?(l.a.getAll(r)||{}).promoterResourceAlias:a,Object(i.a)().then(o=>{o.mobile?this.touchPlatformCoupon(c):this.setData({authDialogShow:!0,tempAlias:c})})})},methods:{computedDialogTitle(o){this.setData({crossDialogTitle:o?"你已添加过该优惠券":"已经添加至我的优惠券",crossDialogShow:!0})},onAuthClose(){this.setData({authDialogShow:!1})},onAuthSuccess(){this.setData({authDialogShow:!1}),this.touchPlatformCoupon(this.data.tempAlias)},touchPlatformCoupon(o){var t={operator:{},alias:o};Object(c.c)({path:"/wscdeco/ump/platformCoupon/touchCoupon.json",method:"POST",data:t}).then(o=>{var{code:t,msg:a}=o;t?349303005===t?this.computedDialogTitle(!0):wx.showToast({title:a||"未知错误",icon:"none"}):this.computedDialogTitle(!1)}).catch(o=>{wx.showToast({title:o||"未知错误",icon:"none"}),this.setData({tempAlias:""})})},viewCoupon(){r.a.navigate({url:"/packages/user/mediator-coupon/list/index"}),this.onClickDialogConfirm()},onClickDialogConfirm(){this.setData({crossDialogShow:!1,crossDialogTitle:"已经添加至我的优惠券",tempAlias:""})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/components/platform-coupon-pop/index.js'});require("packages/async-minor/components/showcase/components/platform-coupon-pop/index.js");$gwx57_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_77 || [];
function gz$gwx57_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'image']],[[7],[3,'snapshotUrl']]])
Z([3,'none'])
Z([[2,'!'],[[7],[3,'snapshotUrl']]])
Z([[7],[3,'image']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_77=true;
var x=['./packages/async-minor/components/showcase/components/timeline-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_77_1()
var c1R=_v()
_(r,c1R)
if(_oz(z,0,e,s,gg)){c1R.wxVkey=1
var o2R=_n('navigator')
_rz(z,o2R,'hoverClass',1,e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,2,e,s,gg)){l3R.wxVkey=1
var a4R=_v()
_(l3R,a4R)
if(_oz(z,3,e,s,gg)){a4R.wxVkey=1
}
a4R.wxXCkey=1
}
else{l3R.wxVkey=2
}
l3R.wxXCkey=1
_(c1R,o2R)
}
c1R.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = [$gwx57_XC_77, './packages/async-minor/components/showcase/components/timeline-share/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = $gwx57_XC_77( './packages/async-minor/components/showcase/components/timeline-share/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/components/timeline-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/components/timeline-share/index.js";define("packages/async-minor/components/showcase/components/timeline-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+JRO",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+JRO":function(e,a,i){i.r(a);var t=i("Fcif"),o=i("9gsa");Component({properties:{alias:String,kdtId:String,isHomePage:Boolean,timelineSnapshotInfo:Object},data:{title:"",image:"",snapshotUrl:"",shopName:"",logo:"",showHeight:700},attached(){var{alias:e,kdtId:a,isHomePage:i,timelineSnapshotInfo:s}=this.data,{cacheKey:l}=s||{},r={alias:e,kdt_id:a,pageType:i?"homepage":"micropage"};wx.showLoading(),Promise.all([Object(o.b)(r),l?Object(o.a)(Object(t.a)({},s,{kdt_id:a,otherParams:JSON.stringify({})})):Promise.resolve({})]).then(e=>{var[a,i]=e,{title:t="",image:o="",shopName:s="",logo:l="",shareInfo:r}=a||{};this.setData({title:t,image:o,shopName:s,logo:l,snapshotUrl:null!=r&&r.customizeStyle?"":(null==i?void 0:i.img)||o||""}),wx.hideLoading()}).catch(e=>{wx.hideLoading(),this.setData({image:"https://img01.yzcdn.cn/upload_files/2020/07/09/FhlA5R9G7Yw98g9DlgNclUuRZa3i.png"})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/components/timeline-share/index.js'});require("packages/async-minor/components/showcase/components/timeline-share/index.js");$gwx57_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_78 || [];
function gz$gwx57_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'entry'])
Z([[7],[3,'subEntry']])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'cap-double-eleven__entry-wrap'])
Z(z[2])
Z([[7],[3,'extraData']])
Z([[7],[3,'entry']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'linkType']])
Z([[6],[[6],[[7],[3,'entry']],[3,'navInfo']],[3,'path']])
Z([[6],[[7],[3,'entry']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_78=true;
var x=['./packages/async-minor/components/showcase/double-eleven/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_78_1()
var e6R=_v()
_(r,e6R)
var b7R=function(x9R,o8R,o0R,gg){
var cBS=_mz(z,'a',['appId',3,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-index',4,'im',5,'itemInfo',6,'linkType',7,'path',8],[],x9R,o8R,gg)
var hCS=_v()
_(cBS,hCS)
if(_oz(z,12,x9R,o8R,gg)){hCS.wxVkey=1
}
hCS.wxXCkey=1
_(o0R,cBS)
return o0R
}
e6R.wxXCkey=4
_2z(z,1,b7R,e,s,gg,e6R,'entry','index','{{ index }}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.wxml'] = [$gwx57_XC_78, './packages/async-minor/components/showcase/double-eleven/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/double-eleven/index.wxml'] = $gwx57_XC_78( './packages/async-minor/components/showcase/double-eleven/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/double-eleven/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/double-eleven/index.js";define("packages/async-minor/components/showcase/double-eleven/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("U1LE",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(t,e,a){a.d(e,"a",function(){return r});a("taYb"),a("7WUL");function r(t){var{extraData:e={}}=t;return{linkType:"weapplink"===t.linkType&&2==e.linkType?"otherWeapp":t.linkType||"",appId:e.otherWeappAppid||"",path:e.otherWeappLink||"",useShortLink:+e.useShortLink||0,shortLink:e.shortLink||""}}},U1LE:function(t,e,a){a.r(e);var r=a("Fcif"),n=a("taYb"),i=a("a1Mm"),o=a("94yW");Component({properties:{componentData:{type:Object,value:{},observer:"transformData"},extraData:{type:Object,value:{}}},methods:{transformData(t){var{bgStyle:e="1",bgImageUrl:a="",textColor:p="#fff",subEntry:s=[]}=n.a.toCamelCase(t||this.properties.componentData),c=s.map(t=>Object(r.a)({},t,{navInfo:Object(o.a)(t),imageUrl:Object(i.a)(t.imageUrl,"!450x0.jpg")}));this.setData({bgStyle:+e,bgImageUrl:Object(i.a)(a,"!800x0.jpg"),textColor:p,subEntry:c})},handleNavigate(t){var{detail:e={}}=t;this.triggerEvent("navigate",e)},handleContactBack(t){var{detail:e={}}=t;this.triggerEvent("contactback",e)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/double-eleven/index.js'});require("packages/async-minor/components/showcase/double-eleven/index.js");$gwx57_XC_79=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_79 || [];
function gz$gwx57_XC_79_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_79_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_79_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_79_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'typeReady']]])
Z([3,'handleSearch'])
Z([[7],[3,'componentData']])
Z([[7],[3,'hot']])
Z([[7],[3,'hotStyle']])
Z([[7],[3,'isSingle']])
Z([[7],[3,'needOpacity']])
Z([[7],[3,'normal']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_79_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_79_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_79=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_79=true;
var x=['./packages/async-minor/components/showcase/hot-words/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_79_1()
var cES=_v()
_(r,cES)
if(_oz(z,0,e,s,gg)){cES.wxVkey=1
var oFS=_mz(z,'a',['bind:search',1,'config',1,'hot',2,'hotStyle',3,'isSingle',4,'needOpacity',5,'normal',6],[],e,s,gg)
_(cES,oFS)
}
cES.wxXCkey=1
cES.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_79";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_79();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/hot-words/index.wxml'] = [$gwx57_XC_79, './packages/async-minor/components/showcase/hot-words/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/hot-words/index.wxml'] = $gwx57_XC_79( './packages/async-minor/components/showcase/hot-words/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/hot-words/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/hot-words/index.js";define("packages/async-minor/components/showcase/hot-words/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("DGqN",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{DGqN:function(e,a,t){t.r(a);var i=t("Fcif"),o=t("taYb"),n=t("hIZB"),r=t("JBq8"),s=t("lZq6"),l=t("GXW/"),d=t("6SJJ"),c=t("SBQm"),p=t("YeA1"),g=getApp();Component({behaviors:[s.a,l.a],data:{show:!1,typeReady:!1,hot:[],normal:[],hotStyle:"",isSingle:!1,needOpacity:!1},properties:{alias:String},attached(){var{mode:e,colorStyle:a,bgColor:t,textColor:i}=o.a.toCamelCase(this.data.componentData);this.getHotWords(),e===c.a.multi&&a===c.b.theme?this.getGlobalTheme():this.setData({hotStyle:"color: "+i+"; background-color: "+t+";",typeReady:!0,isSingle:e===c.a.single})},methods:{getHotWords(){d.a.getHotWords().then(e=>{var{chosenWords:a=[],normalWords:t=[]}=e||{},i=Object(r.a)(e),o=[].concat(a||[],t||[]).length>=3;o&&this.handleLog(),this.setData({hot:Object(r.b)(a,!0,i.chosenWords||[]),normal:Object(r.b)(t,!1,i.normalWords||[]),show:o})})},getGlobalTheme(){g.getShopTheme().then(e=>{var{mode:a,themeStyle:t}=o.a.toCamelCase(this.data.componentData),{colors:i={}}=e||{},n=i["main-bg"],r="color: "+(t===c.c.dark?"#fff":n)+";",s="background-color: "+(t===c.c.dark?n:"");this.setData({hotStyle:""+r+s,needOpacity:t===c.c.light,typeReady:!0,isSingle:a===c.a.single})})},handleSearch(e){var{wordItem:a={},index:t}=e.detail,i=this.getBannerId(),o={words:a.text||"",banner_id:i,component_index:t};this.handleClickLog(o),this.startSearch({text:a.text,bannerId:i,loggerParams:o},a)},startSearch(e,a){void 0===a&&(a={});var{text:t="",bannerId:i,loggerParams:o}=e;if(a.link_switch&&a.link_url)Object(n.a)(a.link_type,a);else if(t){this.handleSearchLog(o);var{dmc:r}=Object(p.a)();r.redirectTo("Search",{q:t,banner_id:i})}},handleLog(){this.ensureAppLogger("logger",{et:"view",ei:"component_view",en:"组件曝光",params:{component:"hot_words_reference",banner_id:this.getBannerId()}})},handleClickLog(e){this.ensureAppLogger("logger",{et:"click",ei:"click_content",en:"内容点击",params:e})},handleSearchLog(e){this.ensureAppLogger("logger",{et:"click",ei:"search",en:"搜索",params:Object(i.a)({},e,{s_type:"hot-words",template_alias:this.data.alias})})}}})},JBq8:function(e,a,t){t.d(a,"a",function(){return o}),t.d(a,"b",function(){return n});var i=t("Fcif"),o=e=>{var a={};if(e&&e.wordConfigs)try{(a=JSON.parse(e.wordConfigs)||{})&&a.length&&(a=a[0])}catch(e){}return a},n=(e,a,t)=>(e||[]).map((e,o)=>{var n=t[o]||{};return Object(i.a)({},n,{text:e,hot:a})})},hIZB:function(e,a,t){t.d(a,"a",function(){return h});var i=t("GFa9"),o=t("yUfZ"),n=t("Fcif"),r=t("+I+c"),s=["type"],l=getApp();var d=t("DXKY"),c=t("8B9M"),p=t("YeA1"),{dmc:g}=Object(p.a)();function h(e,a,t){if(void 0===t&&(t={}),"offlinepage"===e)return void 0===(p=a.link_id)&&(p=""),void(p&&(Object(c.a)().setOfflineId(p),i.a.switchTab({url:"/packages/home/dashboard/index"})));var p;if("platform_coupon"!==e){if("video_number_dynamic"!==e){if("weapplink"===e){var{extra_data:h}=a;if(h&&"2"===h.link_type)return void(+h.use_short_link?wx.navigateToMiniProgram({shortLink:h.short_link}):wx.navigateToMiniProgram({appId:h.other_weapp_appid,path:h.other_weapp_link}))}var{url:u,isTab:m,isReLaunch:f,dmcExtra:_}=Object(o.a)(e,a,t);if(u||_){var v=m?"switchTab":f?"reLaunch":"navigate";if(_){var{pageName:b,query:x}=_;g[v](b,x)}else i.a[v]({url:u})}}else!function(e){var{linkTitle:a}=e,t=Object(r.a)(e.videoDynamicParams,s),i=Object(n.a)({},e.videoDynamicParams,{image_url:null==e?void 0:e.imageUrl,link_title:a});l.logger.log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:i}),wx.openChannelsActivity&&wx.openChannelsActivity(Object(n.a)({},t,{success:()=>{l.logger.log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:i})},fail:e=>{l.logger.log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},i,{error_msg:null==e?void 0:e.errMsg})})}}))}(a);}else d.a.trigger("feature-platform-coupon:open",a)}},yUfZ:function(e,a,t){t.d(a,"a",function(){return m});var i=t("Fcif"),o=t("8B9M"),n=t("x5Yp"),r=t("2wjL"),s=t("7WUL"),l=t("lRMv"),d=t("YeA1"),{dmc:c}=Object(d.a)(),p="packages",g=Object(o.a)(),h="/"+p+"/shop/goods/tag-list/index",u="/"+p+"/shop/goods/all/index";function m(e,a,t){var o="",d=!1,c=!1,m=null,{alias:f,link_title:_="",link_url:v="",link_id:b,extra_data:x={}}=a,{banner_id:w}=t||{},k={};if(w&&(k.banner_id=w),"goods"===e&&f)o="/pages/goods/detail/index?alias="+f;else if("tag"===e){var y=f?{alias:f}:r.a.getAll(v);y.alias&&(o=h+"?alias="+y.alias+"&title="+encodeURIComponent(_),m={pageName:"GoodsTag",query:{alias:y.alias,title:_}})}else if("weappfeature"===e)o="/pages/home/feature/index?id="+b+"&title="+_;else if("feature"===e&&f)o="/pages/home/feature/index?alias="+f;else if("homepage"===e)d=!0,o="/pages/home/dashboard/index";else if("cart"===e)d=!0,o="/"+p+"/goods/cart/index";else if("usercenter"===e)d=!0,o="/pages/usercenter/dashboard/index",g.globalData.isRetailApp&&(o="/"+p+"/retail/usercenter/dashboard-v2/index");else if("allgoods"===e)o=u+"?title="+encodeURIComponent(_),m={pageName:"AllGoodsList",query:{title:_}};else if("pointsstore"===e)o="/"+p+"/ump/integral-store/index";else if("coupon"===e)o="/"+p+"/user/coupon/detail/index?id="+a.link_id+(7===a.coupon_type?"&type=promocard":"");else if("seckill"===e)o="/"+p+"/goods/seckill/index?alias="+f;else if("weapplink"===e&&"1"===x.link_type){var j;if("/"!==(o=x.my_weapp_link)[0]&&(o="/"+o),null!=(j=Object(l.o)())&&j.client_enter_shop_linkto_switch)try{var O=r.a.getAll(o)||{},{subKdtId:C,sub_kdt_id:I,kdtId:S,kdt_id:A}=O,L=C||I||S||A,R=g.getKdtId(),q=g.getHQKdtId();L&&+L!==R&&+L!==q&&(c=!0),Object(l.f)({text:"[wx] 自定义外链处理ReLaunch"})}catch(e){Object(l.f)({text:"[wx] 自定义外链处理有误",err:e})}var U=o.split("?")[0];if(s.a.indexOf(U)>-1&&(d=!0),0===(o=r.a.remove(o,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var T=r.a.getAll(o);if(T.weappSharePath){var D=decodeURIComponent(T.weappSharePath);D=r.a.remove(D,"shopAutoEnter"),T.weappSharePath=encodeURIComponent(D),o=r.a.add("/pages/common/blank-page/index",T)}}}else if("paidcolumn"===e)o="/"+p+"/paidcontent/column/index?alias="+f;else if("paidcontent"===e)o="/"+p+"/paidcontent/content/index?alias="+f;else if("mypaidcontent"===e)o="/"+p+"/paidcontent/list/index";else if("paidlive"===e)o="/"+p+"/paidcontent/live/index?alias="+f;else if("allcourse"===e)o="/"+p+"/edu/goods/list/index";else if("course"===e||"educourse"===e||"allofflinecourse"===e||"eduappointment"===e||"course_group"===e||"course_category"===e||"edumoments"===e)o="/"+p+"/edu/webview/index?targetUrl="+encodeURIComponent(v.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5"));else if("link"===e){var G=a.link_url;G&&/mp.weixin.qq.com\/s/.test(G)&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(G))}else if("shopnote"===e)d=!0,o="/"+p+"/shop/shopnote/list/index";else if("calendar_checkin"===e)o="/"+p+"/shop/ump/sign-in/index";else if("zodiac"===e)o="/"+p+"/ump/new-lottery/casino/index?alias="+a.alias;else if(["guaguale","wheel","crazyguess"].includes(e)){var P="";null!=v&&v.includes("lottery")&&(P="LuckyLottery"),null!=v&&v.includes("cards")&&(P="Cards"),null!=v&&v.includes("zodiac")&&(P="Zodiac"),null!=v&&v.includes("crazy")&&(P="CrazyGuess"),P&&(m={pageName:P,query:Object(i.a)({alias:f},k)})}else if("shopnote_detail"===e)o="/"+p+"/shop/shopnote/detail/index?noteAlias="+a.alias;else if("mp_article"===e)o="/"+p+"/shop/shopnote/mparticle/detail/index?noteAlias="+a.alias;else if("hotellist"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(v);else if("recharge_center"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(v);else{if("red-package"===e)return wx.showRedPackage({url:v}),{};"member_code"===e?o="/"+p+"/member-code/index":"vipcenter"===e?o="/"+p+"/shop/levelcenter/free/index":"weapp_marketing_page"===e||"marketing_page"===e?o="/"+p+"/ext-marketing-page/index?id="+(x.id||""):"storelist"===e||"nearby_store_way"===e?o="/"+p+"/shop/physical-store/index":"goods_classify"===e&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(v))}return Object(n.a)(t)||d||(o=r.a.add(o,t)),{url:o,isTab:d,isReLaunch:c,dmcExtra:m}}!function(){try{Promise.all([c.route.readRoute("AllGoodsList"),c.route.readRoute("GoodsTag")]).then(e=>{var[a,t]=e;u=a.path,h=t.path})}catch(e){}}()}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/hot-words/index.js'});require("packages/async-minor/components/showcase/hot-words/index.js");$gwx57_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_80 || [];
function gz$gwx57_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'src']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_80=true;
var x=['./packages/async-minor/components/showcase/present-gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_80_1()
var aHS=_v()
_(r,aHS)
if(_oz(z,0,e,s,gg)){aHS.wxVkey=1
}
aHS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/present-gift/index.wxml'] = [$gwx57_XC_80, './packages/async-minor/components/showcase/present-gift/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/present-gift/index.wxml'] = $gwx57_XC_80( './packages/async-minor/components/showcase/present-gift/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/present-gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/present-gift/index.js";define("packages/async-minor/components/showcase/present-gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("n4/J",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"n4/J":function(a,e,t){t.r(e);var r=t("2wjL"),s=t("lZq6"),i=t("GXW/");Component({behaviors:[s.a,i.a],data:{src:""},attached(){var{componentData:{data:a={}}}=this.data,{images:e=[]}=a,t=e.length>0?e[0].image_url:"";this.setData({src:t})},methods:{jumpToGiftPage(){var a=this.getBannerId();wx.navigateTo({url:r.a.add("/packages/ump/gift/cart/index",{banner_id:a})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/present-gift/index.js'});require("packages/async-minor/components/showcase/present-gift/index.js");$gwx57_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_81 || [];
function gz$gwx57_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([1,true])
Z([3,'subscribe-fail-popup'])
Z([3,'bottom'])
Z(z[1])
Z([[7],[3,'show']])
Z([3,'subscribe-fail-popup__content'])
Z([3,'desc__icon'])
Z([3,'icon-collect-gift-share-icon'])
Z(z[0])
Z([3,'confirm-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_81=true;
var x=['./packages/async-minor/components/subscribe-fail-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_81_1()
var eJS=_mz(z,'c',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'position',2,'round',3,'show',4],[],e,s,gg)
var bKS=_n('view')
_rz(z,bKS,'class',6,e,s,gg)
var oLS=_mz(z,'a',['customClass',7,'name',1],[],e,s,gg)
_(bKS,oLS)
var xMS=_mz(z,'b',['bind:tap',9,'customClass',1],[],e,s,gg)
_(bKS,xMS)
_(eJS,bKS)
_(r,eJS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.wxml'] = [$gwx57_XC_81, './packages/async-minor/components/subscribe-fail-popup/index.wxml'];else __wxAppCode__['packages/async-minor/components/subscribe-fail-popup/index.wxml'] = $gwx57_XC_81( './packages/async-minor/components/subscribe-fail-popup/index.wxml' );
	;__wxRoute = "packages/async-minor/components/subscribe-fail-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/subscribe-fail-popup/index.js";define("packages/async-minor/components/subscribe-fail-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("H6K7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{H6K7:function(e,r,s){s.r(r);var t=s("rqVN");Object(t.b)({properties:{show:{type:Boolean,value:!1},openImageSrc:{type:String,value:"https://img01.yzcdn.cn/public_files/2019/12/23/7b987495fc6bbd066262153577881592.png"}},methods:{onClose(){this.triggerEvent("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/subscribe-fail-popup/index.js'});require("packages/async-minor/components/subscribe-fail-popup/index.js");$gwx57_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_82 || [];
function gz$gwx57_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'state']],[3,'isShow']],[[2,'!'],[[7],[3,'isChannels']]]])
Z([3,'eventHandler'])
Z([a,[3,'entry-container '],[[2,'?:'],[[2,'||'],[[7],[3,'goaway']],[[7],[3,'pGoaway']]],[1,'goaway'],[1,'']]])
Z([3,'navigateToActivityHomePage'])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']],[3,';'],[[2,'?:'],[[2,'||'],[[7],[3,'bottom']],[[7],[3,'pBottom']]],[[2,'+'],[1,'bottom:'],[[2,'||'],[[7],[3,'bottom']],[[7],[3,'pBottom']]]],[1,'']]])
Z(z[1])
Z([3,'entry-container_close-button'])
Z([3,'closeContainer'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_82=true;
var x=['./packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_82_1()
var fOS=_v()
_(r,fOS)
if(_oz(z,0,e,s,gg)){fOS.wxVkey=1
var cPS=_mz(z,'view',['bindtap',1,'class',1,'data-event',2,'style',3],[],e,s,gg)
var hQS=_mz(z,'a',['catchtap',5,'class',1,'data-event',2,'name',3],[],e,s,gg)
_(cPS,hQS)
_(fOS,cPS)
}
fOS.wxXCkey=1
fOS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'] = [$gwx57_XC_82, './packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'];else __wxAppCode__['packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml'] = $gwx57_XC_82( './packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.wxml' );
	;__wxRoute = "packages/async-minor/components/ump/collect-gift/entry-in-homepage/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js";define("packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("yCRs",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{yCRs:function(t,e,o){o.r(e);var a=o("rqVN"),i=o("BoIy"),s=o("O829"),r=o("cgm0"),c=o("Eagg"),n=o("LOL7"),l=getApp();Object(a.b)({behaviors:[r.a],data:{popupController:{isShow:!1},isChannels:Object(c.b)()},properties:{customPosition:{type:Boolean,default:!1},pBottom:{type:String,default:""},pGoaway:{type:Number,default:!1},zIndex:{type:Number,default:140}},attached(){Object(c.b)()||this.data.customPosition||(this.iconController=new i.a().setIcon(this,{priority:80,height:74,cb:[t=>{this.setYZData({bottom:t+"px"})},t=>{this.setYZData({goaway:t})}]}))},detached(){this.data.customPosition||(this.iconController.setIcon(this,{height:0}),this.iconController.destroy(this))},methods:{eventHandler(t){var{target:{dataset:{event:e}}}=t;switch(e){case"closeContainer":return Object(n.a)().catch(()=>{}),this.setYZData({"state.isShow":!1});case"navigateToActivityHomePage":return l.logger.log({et:"click",ei:"click_collect_gift",en:"点击收藏有礼"}),wx.navigateTo({url:s.a.url.activityHomePage});}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js'});require("packages/async-minor/components/ump/collect-gift/entry-in-homepage/index.js");$gwx57_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_83 || [];
function gz$gwx57_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'state']],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_83=true;
var x=['./packages/async-minor/components/ump/marketing-page/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_83_1()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = [$gwx57_XC_83, './packages/async-minor/components/ump/marketing-page/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = $gwx57_XC_83( './packages/async-minor/components/ump/marketing-page/icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/ump/marketing-page/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/ump/marketing-page/icon/index.js";define("packages/async-minor/components/ump/marketing-page/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lk1m",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lk1m:function(t,e,o){o.r(e);var a=o("rqVN"),i=o("BoIy"),r=o("RY8z"),s=o("STCT"),n=o("1oaI");Object(a.b)({behaviors:[n.a],data:{popupController:{isShow:!1},iconImgStyle:"background-image: url(https://img01.yzcdn.cn/upload_files/2021/10/19/Fod8WsdlHHOZgINop9qK4n0om66y.gif)"},properties:{customPosition:{type:Boolean,default:!1},pBottom:{type:String,default:""},pGoaway:{type:Number,default:!1}},attached(){this.data.customPosition||(this.iconController=new i.a().setIcon(this,{priority:60,height:48,cb:[t=>{this.setYZData({bottom:t+"px;"})},t=>{this.setYZData({goaway:t})}]}))},detached(){this.data.customPosition||(this.iconController.setIcon(this,{height:0}),this.iconController.destroy(this))},methods:{eventHandler(t){var{target:{dataset:{event:e}}}=t;"navigateToMarketingPage"===e&&r.a.navigate({url:s.a.url.activityMarketingPage})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/ump/marketing-page/icon/index.js'});require("packages/async-minor/components/ump/marketing-page/icon/index.js");$gwx57_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_84 || [];
function gz$gwx57_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigateTo'])
Z([3,'custom-class'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_84=true;
var x=['./packages/async-minor/components/web-view-navigator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_84_1()
var lUS=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aVS=_n('slot')
_(lUS,aVS)
_(r,lUS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/web-view-navigator/index.wxml'] = [$gwx57_XC_84, './packages/async-minor/components/web-view-navigator/index.wxml'];else __wxAppCode__['packages/async-minor/components/web-view-navigator/index.wxml'] = $gwx57_XC_84( './packages/async-minor/components/web-view-navigator/index.wxml' );
	;__wxRoute = "packages/async-minor/components/web-view-navigator/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/web-view-navigator/index.js";define("packages/async-minor/components/web-view-navigator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("XIZK",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XIZK:function(e,t,a){a.r(t);var r=a("RY8z"),i=a("2wjL"),s=["navigate","redirect"];Component({properties:{url:String,type:{type:String,value:"navigate"}},externalClasses:["custom-class"],attached(){this.data.path,s.indexOf(this.data.type)},methods:{navigateTo(){var e=r.a[this.data.type];if(!e)return this.triggerEvent("fail",{message:"type 仅支持 navigate, redirect"});e({url:i.a.add("/packages/zan-web-view/index",{url:encodeURIComponent(this.data.url)}),fail:e=>{this.triggerEvent("fail",e)},success:e=>{this.triggerEvent("success",e)}})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/web-view-navigator/index.js'});require("packages/async-minor/components/web-view-navigator/index.js");$gwx57_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_85 || [];
function gz$gwx57_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_85=true;
var x=['./packages/async-minor/components/zan-contact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_85_1()
var eXS=_n('slot')
_(r,eXS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/zan-contact/index.wxml'] = [$gwx57_XC_85, './packages/async-minor/components/zan-contact/index.wxml'];else __wxAppCode__['packages/async-minor/components/zan-contact/index.wxml'] = $gwx57_XC_85( './packages/async-minor/components/zan-contact/index.wxml' );
	;__wxRoute = "packages/async-minor/components/zan-contact/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/zan-contact/index.js";define("packages/async-minor/components/zan-contact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RVKR",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RVKR:function(t,e,s){s.r(e);var a=s("u8kV"),c=s("GFa9");Component({externalClasses:["custom-class"],ready(){Object(a.d)().getContactInfo&&Object(a.d)(this).getContactInfo().then(t=>{this.setData(t)})},methods:{onContactBack:c.a.contactBack}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/zan-contact/index.js'});require("packages/async-minor/components/zan-contact/index.js");$gwx57_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_86 || [];
function gz$gwx57_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_86=true;
var x=['./packages/async-minor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_86_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/index.wxml'] = [$gwx57_XC_86, './packages/async-minor/index.wxml'];else __wxAppCode__['packages/async-minor/index.wxml'] = $gwx57_XC_86( './packages/async-minor/index.wxml' );
	;__wxRoute = "packages/async-minor/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/index.js";define("packages/async-minor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
Page({})
},{isPage:true,isComponent:true,currentFile:'packages/async-minor/index.js'});require("packages/async-minor/index.js");