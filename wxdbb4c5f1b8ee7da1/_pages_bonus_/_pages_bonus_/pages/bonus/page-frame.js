var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/bonus/result.json'] = {"navigationBarTitleText":"红包详情","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/bonus/result.wxml"]=["./footer.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/bonus/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/bonus/');$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDraw']])
Z([3,'collectFormId'])
Z([3,'detail-page'])
Z([3,'bonus'])
Z([3,'red-desc'])
Z([3,'送你微信电影红包，'])
Z([3,'快来领取吧~'])
Z([3,'onGetPhoneNumber'])
Z([3,'statusIcon'])
Z([3,'submit'])
Z([3,'getPhoneNumber'])
Z([3,'flower'])
Z([3,'show-result'])
Z([[7],[3,'resultDetail']])
Z([3,'result-page'])
Z([[7],[3,'backgroundStyle']])
Z([3,'draw-content'])
Z([[2,'=='],[[6],[[7],[3,'resultDetail']],[3,'drawStatus']],[1,1]])
Z([3,'draw-success'])
Z([[6],[[6],[[7],[3,'resultDetail']],[3,'couponCellList']],[3,'length']])
Z([3,'city-bonus'])
Z([3,'i'])
Z([3,'info'])
Z([[6],[[7],[3,'resultDetail']],[3,'couponCellList']])
Z(z[21])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'cellTitle']],[[2,'>'],[[6],[[6],[[7],[3,'resultDetail']],[3,'couponCellList']],[3,'length']],[1,1]]])
Z([3,'city-title'])
Z([3,'city-title-left-line'])
Z([3,'split-after'])
Z([[7],[3,'deviderColor']])
Z([3,'city-title-text'])
Z([a,[[6],[[7],[3,'info']],[3,'cellTitle']]])
Z([3,'city-title-right-line'])
Z(z[28])
Z(z[29])
Z([[6],[[7],[3,'info']],[3,'couponList']])
Z([3,'index'])
Z([3,'bonus-list'])
Z([3,'bonus-item'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'valueType']],[1,1]])
Z([3,'bonus-left'])
Z([a,[3,'price '],[[6],[[7],[3,'item']],[3,'valueClass']]])
Z([a,[[2,'/'],[[6],[[7],[3,'item']],[3,'value']],[1,100]]])
Z([3,'unit'])
Z([3,'元'])
Z(z[40])
Z(z[43])
Z([a,[[6],[[7],[3,'item']],[3,'valueDesc']]])
Z([3,'bonus-right'])
Z([3,'bonus-title ellipsis-wrap'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'bonus-desc ellipsis'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'limitDesc']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'limitDesc']],[3,'length']],[1,2]]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'limitDesc']],[1,0]]])
Z([3,'bonus-time'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'limitDesc']],[[6],[[6],[[7],[3,'item']],[3,'limitDesc']],[3,'length']]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'limitDesc']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'limitDesc']],[3,'length']],[1,1]]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'costType']],[1,2]])
Z([3,'bonus-flag'])
Z([3,'https://p1.meituan.net/mmdb/a4732617716a9b4670f8856c2321e2451230.png'])
Z([3,'draw-fail'])
Z([3,'fail-status'])
Z([a,[[6],[[7],[3,'resultDetail']],[3,'drawMessage']]])
Z([3,'hot-movie-recommend'])
Z([3,'title'])
Z([3,'title-left'])
Z([[7],[3,'leftIcon']])
Z([3,'title-text'])
Z([[7],[3,'titleStyle']])
Z([3,'热门电影推荐'])
Z([3,'title-right'])
Z([[7],[3,'rightIcon']])
Z([3,'movie-content'])
Z([3,'hot-movie'])
Z([[7],[3,'hotMovielist']])
Z([3,'goMovieDetail'])
Z([3,'movie-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'movie-img'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'movie-name'])
Z([a,[[6],[[7],[3,'item']],[3,'nm']]])
Z([3,'moreMovie'])
Z([3,'more-btn'])
Z([3,'去看看还有啥好电影～'])
Z(z[17])
Z([3,'desc-success'])
Z([3,'explain'])
Z([3,'line'])
Z([3,'红包已放至您的账户'])
Z(z[88])
Z([3,'请在微信-我的-钱包-电影演出玩乐小程序-我的优惠券中查看'])
Z([3,'split'])
Z(z[28])
Z(z[29])
Z([[2,'&&'],[[6],[[7],[3,'resultDetail']],[3,'bonusDrawList']],[[2,'>'],[[6],[[6],[[7],[3,'resultDetail']],[3,'bonusDrawList']],[3,'length']],[1,0]]])
Z([3,'frinds-bonus'])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z([3,'看朋友们手气如何'])
Z(z[70])
Z(z[71])
Z([3,'friends-list'])
Z([[6],[[7],[3,'resultDetail']],[3,'bonusDrawList']])
Z([3,'avatarUrl'])
Z([[2,'+'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'resultDetail']],[3,'bonusDrawList']],[3,'length']],[1,1]]],[1,''],[1,'one-px-border-bottom ']],[1,'friends-item']])
Z([3,'friends-item-avatar'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'avatarUrl']],[1,'https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png']])
Z([3,'friends-item-info'])
Z([3,'line-text ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'drawTime']]])
Z([3,'friends-item-num'])
Z([3,'line-text'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'valueType']],[1,1]],[[2,'+'],[[6],[[7],[3,'item']],[3,'value']],[1,'元']],[[6],[[7],[3,'item']],[3,'valueDesc']]]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'best'])
Z([3,'crown'])
Z([3,'https://s0.pipi.cn/wxapp/images/bonus/crown.png'])
Z([3,'手气最佳'])
Z([3,'activity-desc'])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z([3,'活动细则'])
Z(z[70])
Z(z[71])
Z([3,'desc-cpntent'])
Z(z[88])
Z([3,'1.购票成功即可分享红包给小伙伴'])
Z(z[88])
Z([3,'2.每次购票后分享最多限20人领取'])
Z(z[88])
Z([3,'3.红包金额随机分配'])
Z(z[88])
Z([3,'4.红包不能与其他电影活动同时共用'])
Z(z[88])
Z([3,'5.红包仅限在线支付使用，且购票人手机号、领取红包时输入的手机号需为同一手机号'])
Z(z[88])
Z([3,'6.每天最多可领取3个红包'])
Z(z[88])
Z([3,'7.在参与活动过程中，如果出现作弊行为（如批量注册、恶意领取、虚假分享、虚假交易等），猫眼将自动取消您本次活动资格，并有权取消后续参与猫眼任意活动的权利，必要时追究法律责任'])
Z(z[17])
Z([3,'to-use-btn'])
Z([3,'gotoUse'])
Z([3,'red-btn'])
Z([3,'b_d6m4vj2n'])
Z([a,[[2,'?:'],[[6],[[7],[3,'resultDetail']],[3,'sharer']],[1,'去查看热映电影'],[1,'去使用']]])
Z(z[151])
Z([3,'share'])
Z([3,'分享给好友'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./pages/bonus/result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
var fE=_mz(z,'form',['reportSubmit',-1,'bindsubmit',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',2,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',3,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',4,e,s,gg)
var cI=_n('view')
var oJ=_oz(z,5,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('view')
var aL=_oz(z,6,e,s,gg)
_(lK,aL)
_(oH,lK)
_(hG,oH)
var tM=_n('view')
var eN=_mz(z,'button',['bindgetphonenumber',7,'class',1,'formType',2,'openType',3],[],e,s,gg)
_(tM,eN)
var bO=_n('icon')
_rz(z,bO,'class',11,e,s,gg)
_(tM,bO)
_(hG,tM)
_(cF,hG)
_(fE,cF)
_(oD,fE)
_(xC,oD)
}
else{xC.wxVkey=2
var oP=_n('view')
_rz(z,oP,'class',12,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,13,e,s,gg)){xQ.wxVkey=1
var oR=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',16,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,17,e,s,gg)){cT.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',18,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,19,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',20,e,s,gg)
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_n('view')
var c8=_v()
_(f7,c8)
if(_oz(z,25,o4,b3,gg)){c8.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',26,o4,b3,gg)
var o0=_n('view')
_rz(z,o0,'class',27,o4,b3,gg)
var cAB=_mz(z,'text',['class',28,'style',1],[],o4,b3,gg)
var oBB=_n('text')
_(cAB,oBB)
_(o0,cAB)
_(h9,o0)
var lCB=_n('view')
_rz(z,lCB,'class',30,o4,b3,gg)
var aDB=_oz(z,31,o4,b3,gg)
_(lCB,aDB)
_(h9,lCB)
var tEB=_n('view')
_rz(z,tEB,'class',32,o4,b3,gg)
var eFB=_mz(z,'text',['class',33,'style',1],[],o4,b3,gg)
var bGB=_n('text')
_(eFB,bGB)
_(tEB,eFB)
_(h9,tEB)
_(c8,h9)
}
var oHB=_v()
_(f7,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_n('view')
_rz(z,oNB,'class',37,fKB,oJB,gg)
var cOB=_n('view')
_rz(z,cOB,'class',38,fKB,oJB,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,39,fKB,oJB,gg)){oPB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',40,fKB,oJB,gg)
var aRB=_n('text')
_rz(z,aRB,'class',41,fKB,oJB,gg)
var tSB=_oz(z,42,fKB,oJB,gg)
_(aRB,tSB)
_(lQB,aRB)
var eTB=_n('text')
_rz(z,eTB,'class',43,fKB,oJB,gg)
var bUB=_oz(z,44,fKB,oJB,gg)
_(eTB,bUB)
_(lQB,eTB)
_(oPB,lQB)
}
else{oPB.wxVkey=2
var oVB=_n('view')
_rz(z,oVB,'class',45,fKB,oJB,gg)
var xWB=_n('text')
_rz(z,xWB,'class',46,fKB,oJB,gg)
var oXB=_oz(z,47,fKB,oJB,gg)
_(xWB,oXB)
_(oVB,xWB)
_(oPB,oVB)
}
var fYB=_n('view')
_rz(z,fYB,'class',48,fKB,oJB,gg)
var h1B=_n('text')
_rz(z,h1B,'class',49,fKB,oJB,gg)
var o2B=_oz(z,50,fKB,oJB,gg)
_(h1B,o2B)
_(fYB,h1B)
var c3B=_n('text')
_rz(z,c3B,'class',51,fKB,oJB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,52,fKB,oJB,gg)){o4B.wxVkey=1
var l5B=_oz(z,53,fKB,oJB,gg)
_(o4B,l5B)
}
o4B.wxXCkey=1
_(fYB,c3B)
var a6B=_n('text')
_rz(z,a6B,'class',54,fKB,oJB,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,55,fKB,oJB,gg)){t7B.wxVkey=1
var e8B=_oz(z,56,fKB,oJB,gg)
_(t7B,e8B)
}
t7B.wxXCkey=1
_(fYB,a6B)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,57,fKB,oJB,gg)){cZB.wxVkey=1
var b9B=_mz(z,'image',['class',58,'src',1],[],fKB,oJB,gg)
_(cZB,b9B)
}
cZB.wxXCkey=1
_(cOB,fYB)
oPB.wxXCkey=1
_(oNB,cOB)
_(cLB,oNB)
return cLB
}
oHB.wxXCkey=2
_2z(z,35,xIB,o4,b3,gg,oHB,'item','index','index')
c8.wxXCkey=1
_(x5,f7)
return x5
}
t1.wxXCkey=2
_2z(z,23,e2,e,s,gg,t1,'info','i','i')
_(lY,aZ)
}
lY.wxXCkey=1
_(cT,oX)
}
else{cT.wxVkey=2
var o0B=_n('view')
_rz(z,o0B,'class',60,e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',61,e,s,gg)
var oBC=_n('text')
var fCC=_oz(z,62,e,s,gg)
_(oBC,fCC)
_(xAC,oBC)
_(o0B,xAC)
var cDC=_n('view')
_rz(z,cDC,'class',63,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',64,e,s,gg)
var oFC=_mz(z,'view',['class',65,'style',1],[],e,s,gg)
_(hEC,oFC)
var cGC=_mz(z,'view',['class',67,'style',1],[],e,s,gg)
var oHC=_oz(z,69,e,s,gg)
_(cGC,oHC)
_(hEC,cGC)
var lIC=_mz(z,'view',['class',70,'style',1],[],e,s,gg)
_(hEC,lIC)
_(cDC,hEC)
var aJC=_n('view')
_rz(z,aJC,'class',72,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',73,e,s,gg)
var eLC=_v()
_(tKC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_mz(z,'view',['bindtap',75,'class',1,'data-movieid',2],[],xOC,oNC,gg)
var hSC=_mz(z,'image',['class',78,'src',1],[],xOC,oNC,gg)
_(cRC,hSC)
var oTC=_n('text')
_rz(z,oTC,'class',80,xOC,oNC,gg)
var cUC=_oz(z,81,xOC,oNC,gg)
_(oTC,cUC)
_(cRC,oTC)
_(oPC,cRC)
return oPC
}
eLC.wxXCkey=2
_2z(z,74,bMC,e,s,gg,eLC,'item','index','')
_(aJC,tKC)
var oVC=_mz(z,'text',['bindtap',82,'class',1],[],e,s,gg)
var lWC=_oz(z,84,e,s,gg)
_(oVC,lWC)
_(aJC,oVC)
_(cDC,aJC)
_(o0B,cDC)
_(cT,o0B)
}
var hU=_v()
_(fS,hU)
if(_oz(z,85,e,s,gg)){hU.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',86,e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',87,e,s,gg)
var eZC=_n('text')
_rz(z,eZC,'class',88,e,s,gg)
var b1C=_oz(z,89,e,s,gg)
_(eZC,b1C)
_(tYC,eZC)
var o2C=_n('text')
_rz(z,o2C,'class',90,e,s,gg)
var x3C=_oz(z,91,e,s,gg)
_(o2C,x3C)
_(tYC,o2C)
_(aXC,tYC)
var o4C=_n('view')
_rz(z,o4C,'class',92,e,s,gg)
var f5C=_mz(z,'text',['class',93,'style',1],[],e,s,gg)
_(o4C,f5C)
_(aXC,o4C)
_(hU,aXC)
}
var oV=_v()
_(fS,oV)
if(_oz(z,95,e,s,gg)){oV.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',96,e,s,gg)
var h7C=_n('view')
_rz(z,h7C,'class',97,e,s,gg)
var o8C=_mz(z,'view',['class',98,'style',1],[],e,s,gg)
_(h7C,o8C)
var c9C=_mz(z,'view',['class',100,'style',1],[],e,s,gg)
var o0C=_oz(z,102,e,s,gg)
_(c9C,o0C)
_(h7C,c9C)
var lAD=_mz(z,'view',['class',103,'style',1],[],e,s,gg)
_(h7C,lAD)
_(c6C,h7C)
var aBD=_n('view')
_rz(z,aBD,'class',105,e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_n('view')
_rz(z,fID,'class',108,oFD,bED,gg)
var cJD=_mz(z,'image',['class',109,'src',1],[],oFD,bED,gg)
_(fID,cJD)
var hKD=_n('view')
_rz(z,hKD,'class',111,oFD,bED,gg)
var oLD=_n('text')
_rz(z,oLD,'class',112,oFD,bED,gg)
var cMD=_oz(z,113,oFD,bED,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('text')
_rz(z,oND,'class',114,oFD,bED,gg)
var lOD=_oz(z,115,oFD,bED,gg)
_(oND,lOD)
_(hKD,oND)
_(fID,hKD)
var aPD=_n('view')
_rz(z,aPD,'class',116,oFD,bED,gg)
var eRD=_n('text')
_rz(z,eRD,'class',117,oFD,bED,gg)
var bSD=_oz(z,118,oFD,bED,gg)
_(eRD,bSD)
_(aPD,eRD)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,119,oFD,bED,gg)){tQD.wxVkey=1
var oTD=_n('view')
_rz(z,oTD,'class',120,oFD,bED,gg)
var xUD=_mz(z,'image',['class',121,'src',1],[],oFD,bED,gg)
_(oTD,xUD)
var oVD=_n('text')
var fWD=_oz(z,123,oFD,bED,gg)
_(oVD,fWD)
_(oTD,oVD)
_(tQD,oTD)
}
tQD.wxXCkey=1
_(fID,aPD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=2
_2z(z,106,eDD,e,s,gg,tCD,'item','index','avatarUrl')
_(c6C,aBD)
_(oV,c6C)
}
var cXD=_n('view')
_rz(z,cXD,'class',124,e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',125,e,s,gg)
var oZD=_mz(z,'view',['class',126,'style',1],[],e,s,gg)
_(hYD,oZD)
var c1D=_mz(z,'view',['class',128,'style',1],[],e,s,gg)
var o2D=_oz(z,130,e,s,gg)
_(c1D,o2D)
_(hYD,c1D)
var l3D=_mz(z,'view',['class',131,'style',1],[],e,s,gg)
_(hYD,l3D)
_(cXD,hYD)
var a4D=_n('view')
_rz(z,a4D,'class',133,e,s,gg)
var t5D=_n('text')
_rz(z,t5D,'class',134,e,s,gg)
var e6D=_oz(z,135,e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_n('text')
_rz(z,b7D,'class',136,e,s,gg)
var o8D=_oz(z,137,e,s,gg)
_(b7D,o8D)
_(a4D,b7D)
var x9D=_n('text')
_rz(z,x9D,'class',138,e,s,gg)
var o0D=_oz(z,139,e,s,gg)
_(x9D,o0D)
_(a4D,x9D)
var fAE=_n('text')
_rz(z,fAE,'class',140,e,s,gg)
var cBE=_oz(z,141,e,s,gg)
_(fAE,cBE)
_(a4D,fAE)
var hCE=_n('text')
_rz(z,hCE,'class',142,e,s,gg)
var oDE=_oz(z,143,e,s,gg)
_(hCE,oDE)
_(a4D,hCE)
var cEE=_n('text')
_rz(z,cEE,'class',144,e,s,gg)
var oFE=_oz(z,145,e,s,gg)
_(cEE,oFE)
_(a4D,cEE)
var lGE=_n('text')
_rz(z,lGE,'class',146,e,s,gg)
var aHE=_oz(z,147,e,s,gg)
_(lGE,aHE)
_(a4D,lGE)
_(cXD,a4D)
_(fS,cXD)
var cW=_v()
_(fS,cW)
if(_oz(z,148,e,s,gg)){cW.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',149,e,s,gg)
var eJE=_mz(z,'button',['bindtap',150,'class',1,'data-val_bid',2],[],e,s,gg)
var bKE=_oz(z,153,e,s,gg)
_(eJE,bKE)
_(tIE,eJE)
var oLE=_mz(z,'button',['class',154,'openType',1],[],e,s,gg)
var xME=_oz(z,156,e,s,gg)
_(oLE,xME)
_(tIE,oLE)
_(cW,tIE)
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(oR,fS)
_(xQ,oR)
}
xQ.wxXCkey=1
_(xC,oP)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bonus/result.wxml'] = [$gwx2_XC_0, './pages/bonus/result.wxml'];else __wxAppCode__['pages/bonus/result.wxml'] = $gwx2_XC_0( './pages/bonus/result.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/bonus/result.wxss'] = setCssToHead(["wx-body,wx-html,body{background-color:#f1f1f1;height:100%}\n.",[1],"show-result{min-height:100%}\n.",[1],"detail-page,.",[1],"result-page{background-image:url(https://p1.meituan.net/movie/d36b6806c32c06bbad58d010b4044f9b388337.png);background-position:bottom;background-size:contain}\n.",[1],"detail-page,.",[1],"result-page{background-repeat:no-repeat;height:100%;overflow:hidden}\n.",[1],"result-page{background-position:top;background-size:100% auto}\n.",[1],"bonus{background-image:url(https://p1.meituan.net/movie/052511fa082b9ed41184b0c0253875fe21820.png);background-repeat:no-repeat;background-size:contain;height:0;margin:",[0,156]," ",[0,50]," 0;overflow:hidden;padding-bottom:102%;position:relative}\n.",[1],"bonus .",[1],"red-desc{color:#ffe2b1;font-size:",[0,35],";margin-top:",[0,245],";padding:",[0,30],";text-align:center}\n.",[1],"bonus .",[1],"flower{background-image:url(https://s0.pipi.cn/wxapp/images/redpacket/red-icon.png);background-size:",[0,113]," ",[0,35],";bottom:",[0,45],";height:",[0,35],";margin-left:",[0,-56],";width:",[0,112],"}\n.",[1],"bonus .",[1],"flower,.",[1],"bonus .",[1],"statusIcon{background-position:contain;background-repeat:no-repeat;left:50%;position:absolute}\n.",[1],"bonus .",[1],"statusIcon{background-color:initial!important;background-image:url(https://p1.meituan.net/movie/95e4a330e3e35b7b5840aa48987df03b7485.png);background-size:",[0,160]," ",[0,160],";height:",[0,160],";margin-left:",[0,-80],";top:",[0,467],";width:",[0,160],"}\n.",[1],"bonus .",[1],"statusIcon:after{display:none}\n.",[1],"city-bonus{margin-bottom:",[0,30],";margin-top:",[0,38],"}\n.",[1],"city-bonus .",[1],"city-title{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;height:",[0,33],";margin:0 auto ",[0,38],";width:",[0,640],"}\n.",[1],"city-bonus .",[1],"city-title-left-line,.",[1],"city-bonus .",[1],"city-title-right-line{box-sizing:border-box;-webkit-flex:auto;flex:auto;height:50%;position:relative}\n.",[1],"city-bonus .",[1],"city-title-text{-webkit-flex:0 0 auto;flex:0 0 auto;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin:0 ",[0,12],";text-align:center;width:auto}\n.",[1],"draw-content{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin:auto;min-height:100%;padding-top:",[0,460],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item{background-image:url(https://p1.meituan.net/mmdb/8dae7aaa01fba5f026a0278b22f485501404.png);background-repeat:no-repeat;background-size:",[0,640]," ",[0,220],";display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;height:",[0,220],";margin:",[0,19]," auto;width:",[0,640],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left{-webkit-align-items:baseline;align-items:baseline;box-sizing:border-box;color:#f03d37;display:-webkit-flex;display:flex;height:",[0,220],";-webkit-justify-content:center;justify-content:center;padding:",[0,49]," 0 ",[0,48],";width:",[0,183],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left .",[1],"price .",[1],"unit{color:#f03d37;text-align:left}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left .",[1],"price{font-size:",[0,88],";height:",[0,123],";line-height:",[0,123],";margin-right:",[0,3],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left .",[1],"price-middle{font-size:",[0,64],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left .",[1],"price-small{font-size:",[0,48],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-left .",[1],"unit{font-size:",[0,32],";height:",[0,45],";line-height:",[0,45],";width:",[0,32],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-right{box-sizing:border-box;height:",[0,220],";margin-left:",[0,21],";padding:",[0,25]," 0 ",[0,22],";position:relative;width:",[0,457],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-right .",[1],"bonus-title{color:#333;font-size:",[0,32],";height:",[0,90],";line-height:",[0,45],";text-align:left;width:",[0,377],"}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-right .",[1],"bonus-desc{color:#666;display:block;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,33],";line-height:",[0,33],";margin-top:",[0,10],";text-align:left}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-right .",[1],"bonus-time{bottom:",[0,22],";color:#999;display:block;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,33],";position:absolute;text-align:left}\n.",[1],"draw-content .",[1],"bonus-list .",[1],"bonus-item .",[1],"bonus-right .",[1],"bonus-flag{height:",[0,78],";position:absolute;right:0;top:0;width:",[0,78],";z-index:100}\n.",[1],"draw-content .",[1],"frinds-bonus{-webkit-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;margin:",[0,49]," 0 ",[0,17],";text-align:center}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list{background:#fff;border-radius:",[0,18],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-family:PingFangSC-Regular;margin:",[0,28]," ",[0,30]," 0;padding:0 ",[0,30],";text-align:left;width:",[0,690],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item{display:-webkit-flex;display:flex;height:",[0,78],";padding:",[0,30]," 0 ",[0,26],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"line-text{color:#333;display:block;font-size:",[0,28],";letter-spacing:0;line-height:",[0,40],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-avatar{border-radius:",[0,36],";height:",[0,72],";width:",[0,72],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-info{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:",[0,77],";padding-left:",[0,24],";width:",[0,50],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-info .",[1],"time{color:#999;display:block;font-size:",[0,26],";line-height:",[0,37],";margin-top:",[0,1],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item:after{border-color:#d8d8d8!important}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-num{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;text-align:right}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-num .",[1],"best{color:#f90;display:block;font-size:",[0,24],";line-height:",[0,33],";margin-top:",[0,1],"}\n.",[1],"draw-content .",[1],"frinds-bonus .",[1],"friends-list .",[1],"friends-item .",[1],"friends-item-num .",[1],"best .",[1],"crown{height:",[0,23.3],";margin-right:",[0,10],";width:",[0,24.9],"}\n.",[1],"draw-content .",[1],"activity-desc{-webkit-flex:1;flex:1;margin:",[0,30]," 0 ",[0,180],";text-align:center}\n.",[1],"draw-content .",[1],"activity-desc .",[1],"desc-cpntent{font-size:",[0,28],";margin:",[0,28],";text-align:left}\n.",[1],"draw-content .",[1],"activity-desc .",[1],"desc-cpntent .",[1],"line{display:block;line-height:",[0,40],";margin-bottom:",[0,15],"}\n.",[1],"draw-content .",[1],"desc-success{-webkit-flex:1;flex:1;margin-top:",[0,10],";text-align:center}\n.",[1],"draw-content .",[1],"desc-success .",[1],"explain{font-family:PingFangSC-Regular;font-size:",[0,24],"}\n.",[1],"draw-content .",[1],"desc-success .",[1],"explain .",[1],"line{display:block;line-height:",[0,38],"}\n.",[1],"draw-content .",[1],"split{margin:",[0,32]," ",[0,55]," ",[0,54],";position:relative}\n.",[1],"draw-content .",[1],"split-after{border-bottom:1px solid #dcdcdc;bottom:0;color:#dcdcdc;display:inline;height:1px;left:0;position:absolute;right:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n.",[1],"draw-content .",[1],"title{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"draw-content .",[1],"title-text{font-size:",[0,35],";line-height:",[0,50],"}\n.",[1],"draw-content .",[1],"title-left{margin-right:",[0,6],"}\n.",[1],"draw-content .",[1],"title-left,.",[1],"draw-content .",[1],"title-right{background-repeat:no-repeat;background-size:",[0,36]," ",[0,40],";height:",[0,40],";margin-bottom:",[0,-6],";width:",[0,36],"}\n.",[1],"draw-content .",[1],"title-right{margin-left:",[0,6],"}\n.",[1],"draw-content .",[1],"to-use-btn{background-color:#fff;bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,148],";-webkit-justify-content:space-between;justify-content:space-between;left:0;padding:",[0,30]," 0;position:fixed;right:0;z-index:200}\n.",[1],"draw-content .",[1],"to-use-btn .",[1],"red-btn{background-color:#f03d37!important;border-radius:",[0,8],";font-size:",[0,34],";height:",[0,88],";line-height:",[0,88],";width:",[0,335],"}\n.",[1],"draw-content .",[1],"fail-status{background-image:url(https://p0.meituan.net/movie/aae400432f44196066cd33248817550e3316.png);background-position:center ",[0,26],";background-repeat:no-repeat;background-size:",[0,84]," ",[0,84],";overflow:hidden;padding-top:",[0,126],";text-align:center}\n.",[1],"draw-content .",[1],"fail-status wx-text{font-size:",[0,38],";line-height:",[0,53],"}\n.",[1],"draw-content .",[1],"hot-movie-recommend{margin-bottom:",[0,18],";margin-top:",[0,90],";text-align:center}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"movie-content{background-color:#fff;border-radius:",[0,10],";margin:",[0,30]," ",[0,30]," 0}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"hot-movie{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,38]," ",[0,36]," ",[0,42],"}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"hot-movie .",[1],"movie-item{-webkit-flex:0 0 auto;flex:0 0 auto;width:",[0,193],"}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"hot-movie .",[1],"movie-item .",[1],"movie-img{display:block;height:",[0,270],";width:",[0,193],"}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"hot-movie .",[1],"movie-item .",[1],"movie-name{color:#333;display:block;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,14],";overflow:hidden;text-align:left;text-overflow:left;text-overflow:ellipsis;white-space:nowrap;width:",[0,193],"}\n.",[1],"draw-content .",[1],"hot-movie-recommend .",[1],"more-btn{border-top:1px solid #d3d3d3;color:#333;display:block;font-size:",[0,34],";height:",[0,86],";line-height:",[0,86],"}\n.",[1],"ellipsis{white-space:nowrap}\n.",[1],"ellipsis,.",[1],"ellipsis-wrap{overflow:hidden;text-overflow:ellipsis}\n.",[1],"ellipsis-wrap{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;word-break:break-all}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/bonus/result.wxss:1:7625)",{path:"./pages/bonus/result.wxss"});
}