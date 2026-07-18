var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/visual/components/couponmodal/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/visual/core/_coreindex.json'] = {"component":true,"usingComponents":{"core":"./_coreindex","loading":"../../../components/visualComponentLoading/index","countdown":"../wxapp-module/wxapp-module-wx-custom-display/Countdown/index","customvideo":"../wxapp-module/wxapp-module-wx-custom-display/Video/index","showdealListh":"../wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index","showdealListv":"../wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index","showdealTag":"../wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index","showdealTab":"../wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index","showdealListf":"../wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index","listfhandcoupon":"../wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index","scratchcard":"../wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index","couponListh":"../wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index"},"componentPlaceholder":{"countdown":"loading","customvideo":"loading","showdealListh":"loading","showdealListv":"loading","showdealTag":"loading","showdealListf":"loading","listfhandcoupon":"loading","scratchcard":"loading","couponListh":"loading"}};
		__wxAppCode__['pages/visual/core/_index.json'] = {"component":true,"usingComponents":{"core":"./_coreindex"}};
		__wxAppCode__['pages/visual/index.json'] = {"navigationBarTitleText":"猫眼电影","navigationBarTextStyle":"white","navigationStyle":"custom","onReachBottomDistance":50,"enablePullDownRefresh":false,"usingComponents":{"dynamic":"./core/_index","customnavigation":"../../components/navigation/index","exception":"../../components/exception/index","ocr":"./sub-package/components/ocr/index","couponmodal":"./components/couponmodal/_index"}};
		__wxAppCode__['pages/visual/sub-package/components/ocr/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
		__wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.json'] = {"component":true,"convert":false,"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/visual/core/_core.wxml"]=["./pages/visual/core/_custom.wxml",];__WXML_DEP__["./pages/visual/core/_coreindex.wxml"]=["./pages/visual/core/_core.wxml",];__WXML_DEP__["./pages/visual/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36 || [];
function gz$gwx36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_1)return __WXML_GLOBAL__.ops_cached.$gwx36_1
__WXML_GLOBAL__.ops_cached.$gwx36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderCore'])
Z([[6],[[7],[3,'a']],[3,'animation']])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'animationend']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'animationiteration']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'animationstart']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'longpress']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'longtap']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'tap']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'touchcancel']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'touchend']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'touchmove']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'touchstart']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'transitionend']]])
Z([3,'onBind'])
Z([3,'onLifeCycle'])
Z([[12],[[6],[[7],[3,'h']],[3,'getClass']],[[5],[[7],[3,'a']]]])
Z([[7],[3,'c']])
Z([[7],[3,'a']])
Z([[6],[[7],[3,'c']],[3,'selector']])
Z([[6],[[7],[3,'a']],[3,'id']])
Z([[7],[3,'idBox']])
Z([[7],[3,'isFix']])
Z([[7],[3,'mode']])
Z([[6],[[7],[3,'a']],[3,'style']])
Z([[7],[3,'visualListenActive']])
Z([3,'renderOther'])
Z([3,'renderStr'])
Z([3,'renderSlot'])
Z([[6],[[7],[3,'a']],[3,'name']])
Z(z[28])
Z([3,'renderCaster'])
Z(z[1])
Z([3,'casterEvent'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'error']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[6],[[6],[[7],[3,'c']],[3,'attr']],[3,'case']])
Z([[6],[[6],[[7],[3,'c']],[3,'attr']],[3,'caseData']])
Z(z[15])
Z([[6],[[6],[[7],[3,'c']],[3,'attr']],[3,'context']])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[6],[[6],[[7],[3,'c']],[3,'attr']],[3,'snapshot']])
Z(z[23])
Z(z[24])
Z([[6],[[6],[[7],[3,'c']],[3,'children']],[3,'length']])
Z([[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[0])
Z([3,'rwmc'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[6],[[7],[3,'c']],[3,'attr']]]],[[8],'t',[[6],[[7],[3,'c']],[3,'tag']]]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z([[6],[[6],[[7],[3,'c']],[3,'attr']],[3,'type']])
Z([3,'r0'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'change']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'scale']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'damping']]],[1,20]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'direction']]],[1,'none']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'disabled']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'friction']]],[1,2]]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'chmove']]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'inertia']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'outOfBounds']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scale']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scaleMax']]],[1,10]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scaleMin']]],[1,0.5]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scaleValue']]],[1,1]]])
Z(z[23])
Z(z[85])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'x']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'y']]],[1,0]]])
Z([[6],[[7],[3,'c']],[3,'children']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'item']]],[[8],'a',[[6],[[7],[3,'item']],[3,'attr']]]],[[8],'t',[[6],[[7],[3,'item']],[3,'tag']]]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z([[7],[3,'l']])
Z([3,'r1'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[36])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'load']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'src']]],[1,'']]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r2'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollTop']]],[1,0]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r3'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scaleArea']]],[1,false]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r4'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'scroll']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'scrolltolower']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'scrolltoupper']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableBackToTop']]],[1,false]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'lowerThreshold']]],[1,50]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollIntoView']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollLeft']]],[1,0]]])
Z(z[143])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollWithAnimation']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollX']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scrollY']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'upperThreshold']]],[1,50]]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r5'])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'autoplay']]],[1,false]]])
Z(z[2])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'animationfinish']]])
Z(z[3])
Z(z[4])
Z(z[68])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'transition']]])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'circular']]],[1,false]]])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'current']]],[1,0]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'displayMultipleItems']]],[1,1]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'duration']]],[1,500]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'easingFunction']]],[1,'default']]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'indicatorActiveColor']]],[1,'#000000']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'indicatorColor']]],[1,'rgba(0, 0, 0, .3)']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'indicatorDots']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'interval']]],[1,5000]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'nextMargin']]],[1,'0px']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'previousMargin']]],[1,'0px']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'skipHiddenItemLayout']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'vertical']]],[1,false]]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r6'])
Z([[6],[[7],[3,'a']],[3,'catchtouchmove']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[11])
Z(z[12])
Z([3,'coreBind'])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'itemId']]],[1,'']]])
Z([a,[3,'position:absolute;width:100%;height:100%;'],z[23]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[263])
Z([a,z[264][1],z[23]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r8'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'color']]],[1,'']]])
Z(z[17])
Z(z[18])
Z([[6],[[7],[3,'a']],[3,'dataViewBid']])
Z([[6],[[6],[[7],[3,'a']],[3,'dataViewLab']],[3,'viewKey']])
Z([[6],[[7],[3,'a']],[3,'dataViewLab']])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'size']]],[1,23]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'type']]],[1,'']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r9'])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'active']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'activeMode']]],[1,'backwards']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'activeColor']]],[1,'#09BB07']]])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'backgroundColor']]],[1,'#EBEBEB']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'activeend']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'borderRadius']]],[1,0]]])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'color']]],[1,'#09BB07']]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'fontSize']]],[1,16]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'percent']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showInfo']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'strokeWidth']]],[1,6]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r10'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'nodes']]],[[4],[[5]]]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'space']]],[1,'']]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r11'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[308])
Z(z[309])
Z(z[310])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'decode']]],[1,false]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'selectable']]],[1,false]]])
Z(z[370])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r12'])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'appParameter']]],[1,'']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'contact']]])
Z(z[36])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'getphonenumber']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'launchapp']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'opensetting']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[308])
Z(z[309])
Z(z[310])
Z(z[83])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'formType']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverClass']]],[1,'button-hover']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverStartTime']]],[1,20]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverStayTime']]],[1,70]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverStopPropagation']]],[1,false]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'lang']]],[1,'en']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'loading']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'openType']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'plain']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'sendMessageImg']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'sendMessagePath']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'sendMessageTitle']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'sessionFrom']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showMessageCard']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'size']]],[1,'default']]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'type']]],[1,'default']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r13'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'checked']]],[1,false]]])
Z(z[15])
Z(z[339])
Z(z[17])
Z(z[18])
Z(z[83])
Z(z[19])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'value']]],[1,'']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r14'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[68])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r15'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'blur']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'focus']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'input']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'ready']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'statuschange']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'placeholder']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'readOnly']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showImgResize']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showImgSize']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showImgToolbar']]],[1,false]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r16'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'reset']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'submit']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'reportSubmit']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'reportSubmitTimeout']]],[1,0]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r17'])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r18'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'for']]],[1,'']]])
Z(z[19])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r19'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'cancel']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[83])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'mode']]],[1,'selector']]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r20'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[68])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'pickend']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'pickstart']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'indicatorClass']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'indicatorStyle']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'maskClass']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'maskStyle']]],[1,'']]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'value']]]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r21'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r22'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[465])
Z(z[15])
Z(z[339])
Z(z[17])
Z(z[18])
Z(z[83])
Z(z[19])
Z(z[23])
Z(z[473])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r23'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[68])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r24'])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'activeColor']]],[1,'#1aad19']]])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'backgroundColor']]],[1,'#e9e9e9']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[68])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'changing']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'blockColor']]],[1,'#ffffff']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'blockSize']]],[1,28]]])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'color']]],[1,'#e9e9e9']]])
Z(z[17])
Z(z[18])
Z(z[83])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'max']]],[1,100]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'min']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'selectedColor']]],[1,'#1aad19']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showValue']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'step']]],[1,1]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'value']]],[1,0]]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r25'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[68])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[465])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'color']]],[1,'#04BE02']]])
Z(z[17])
Z(z[18])
Z(z[83])
Z(z[19])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'type']]],[1,'switch']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r26'])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'adjustPosition']]],[1,true]]])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'autoFocus']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'autoHeight']]],[1,false]]])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[506])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'confirm']]])
Z(z[507])
Z(z[508])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'linechange']]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'cursor']]],[[2,'-'],[1,1]]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'cursorSpacing']]],[1,0]]])
Z(z[17])
Z(z[18])
Z(z[83])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'fixed']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'focus']]],[1,false]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'maxlength']]],[1,140]]])
Z(z[523])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'placeholderClass']]],[1,'textarea-placeholder']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'placeholderStyle']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'selectionEnd']]],[[2,'-'],[1,1]]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'selectionStart']]],[[2,'-'],[1,1]]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showConfirmBar']]],[1,true]]])
Z(z[23])
Z(z[473])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r28'])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'appId']]],[1,'']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'bindcomplete']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'bindfail']]],[1,'']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'bindsuccess']]],[1,'']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'delta']]],[1,1]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'extraData']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverClass']]],[1,'navigator-hover']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverStartTime']]],[1,50]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'hoverStayTime']]],[1,600]]])
Z(z[434])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'openType']]],[1,'navigate']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'path']]],[1,'']]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'target']]],[1,'self']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'url']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'version']]],[1,'release']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r29'])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'author']]],[1,'']]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'ended']]])
Z(z[36])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'pause']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'play']]])
Z(z[7])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'timeupdate']]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'controls']]],[1,false]]])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'loop']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'name']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'poster']]],[1,'']]])
Z(z[120])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r30'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[36])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'initdone']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'scancode']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'stop']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'devicePosition']]],[1,'back']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'flash']]],[1,'auto']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'frameSize']]],[1,'medium']]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'mode']]],[1,'normal']]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r31'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[36])
Z(z[107])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[308])
Z(z[309])
Z(z[310])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'lazyLoad']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'mode']]],[1,'scaleToFill']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showMenuByLongpress']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'imgSrcPrefix']],[[5],[[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'src']]],[1,'']]]]])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r34'])
Z(z[1])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'autoPauseIfNavigate']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'autoPauseIfOpenNative']]],[1,true]]])
Z(z[208])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[862])
Z(z[36])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'fullscreenchange']]])
Z(z[5])
Z(z[6])
Z(z[866])
Z(z[867])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'progress']]])
Z(z[7])
Z(z[869])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'waiting']]])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'controls']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'danmuBtn']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'danmuList']]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'direction']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'duration']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableDanmu']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enablePlayGesture']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableProgressGesture']]],[1,true]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'initialTime']]],[1,0]]])
Z(z[880])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'muted']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'objectFit']]],[1,'contain']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'pageGesture']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'playBtnPosition']]],[1,'bottom']]])
Z(z[882])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showCenterPlayBtn']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showFullscreenBtn']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showMuteBtn']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showPlayBtn']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showProgress']]],[1,true]]])
Z(z[120])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'title']]],[1,'']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'vslideGesture']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'vslideGestureInFullscreen']]],[1,true]]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r35'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'callouttap']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'controltap']]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'markertap']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'poitap']]])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'regionchange']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'updated']]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'circles']]]])
Z(z[15])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'controls']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'covers']]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enable3D']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableOverlooking']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableRotate']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableSatellite']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableScroll']]],[1,true]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableTraffic']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'enableZoom']]],[1,true]]])
Z(z[19])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'includePoints']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'latitude']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'layerStyle']]],[1,1]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'longitude']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'markers']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'polygons']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'polyline']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'rotate']]],[1,0]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'scale']]],[1,16]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showCompass']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'showLocation']]],[1,false]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'skew']]],[1,0]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'subkey']]],[1,'']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r36'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[36])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'canvasId']]],[1,'']]])
Z(z[15])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'disableScroll']]],[1,false]]])
Z(z[19])
Z(z[23])
Z(z[314])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r37'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'binderror']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'bindload']]]])
Z(z[5])
Z(z[6])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[6],[[7],[3,'a']],[3,'bindmessage']]]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[120])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r38'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[12],[[6],[[7],[3,'h']],[3,'getBind']],[[5],[[5],[[7],[3,'a']]],[1,'close']]])
Z(z[36])
Z(z[107])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[23])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'unitId']]],[1,'']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r39'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[23])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'r40'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[436])
Z([[12],[[6],[[7],[3,'h']],[3,'tri']],[[5],[[5],[[6],[[7],[3,'a']],[3,'openGid']]],[1,'']]])
Z(z[23])
Z(z[314])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z([3,'rc0'])
Z(z[20])
Z(z[21])
Z(z[24])
Z([[2,'&&'],[[2,'!='],[[12],[[6],[[7],[3,'h']],[3,'typeOf']],[[5],[[7],[3,'c']]]],[1,'string']],[[2,'!='],[[7],[3,'mode']],[1,'self']]])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri1'])
Z(z[61])
Z([3,'ri0'])
Z(z[1193])
Z([[2,'&&'],[[2,'==='],[[7],[3,'t']],[1,'wx-view']],[[2,'==='],[[6],[[7],[3,'a']],[3,'core']],[1,false]]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1191])
Z([[2,'==='],[[7],[3,'t']],[1,'wx-cover-view']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1191])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri1']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z([[12],[[6],[[7],[3,'h']],[3,'getTpl']],[[5],[[7],[3,'t']]]])
Z(z[1191])
Z(z[1195])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri2'])
Z(z[1220])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1272])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri2']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[1246])
Z(z[1272])
Z(z[1195])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri3'])
Z(z[1220])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1325])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri3']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[1246])
Z(z[1325])
Z(z[1195])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri4'])
Z(z[1220])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1378])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri4']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[1246])
Z(z[1378])
Z(z[1195])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri5'])
Z(z[1220])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1431])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri5']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[1246])
Z(z[1431])
Z(z[1195])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z([3,'ri6'])
Z(z[1220])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[15])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z(z[24])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[1484])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'l',[1,'ri6']]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[1246])
Z(z[1484])
Z([[2,'!'],[[7],[3,'t']]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'c']]],[[8],'a',[[7],[3,'a']]]],[[8],'mode',[[7],[3,'mode']]]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx36_1);return __WXML_GLOBAL__.ops_cached.$gwx36_1
}
function gz$gwx36_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_2)return __WXML_GLOBAL__.ops_cached.$gwx36_2
__WXML_GLOBAL__.ops_cached.$gwx36_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-display/Countdown'])
Z([[7],[3,'a']])
Z([3,'onBind'])
Z([3,'onLifeCycle'])
Z([[6],[[7],[3,'a']],[3,'compData']])
Z([[6],[[7],[3,'a']],[3,'compId']])
Z([[6],[[7],[3,'a']],[3,'compProps']])
Z([[6],[[7],[3,'a']],[3,'style']])
Z([[6],[[7],[3,'a']],[3,'dataForobj']])
Z([3,'custom-display/Video'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'a']],[3,'compStyle']])
Z(z[8])
Z([3,'width:100%'])
Z([3,'custom-showdeal/Listh'])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[12],[[6],[[7],[3,'h']],[3,'getClass']],[[5],[[7],[3,'a']]]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'custom-showdeal/Listv'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[23])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'visualListenActive']])
Z([3,'custom-showdeal/Tag'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[23])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'a']],[3,'dataViewBid']])
Z([[6],[[7],[3,'a']],[3,'dataViewLab']])
Z([[7],[3,'isFix']])
Z([3,'custom-showdeal/Tab'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[23])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[50])
Z(z[51])
Z(z[52])
Z([3,'custom-showdeal/Listf'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[23])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[39])
Z([3,'custom-showdeal/Listfhandcoupon'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[23])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'idBox']])
Z(z[39])
Z([3,'custom-lottery/Scratchcard'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[16])
Z([3,'custom-lottery/CouponListh'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx36_2);return __WXML_GLOBAL__.ops_cached.$gwx36_2
}
__WXML_GLOBAL__.ops_set.$gwx36=z;
__WXML_GLOBAL__.ops_init.$gwx36=true;
var nv_require=function(){var nnm={"p_./pages/visual/core/_helper.wxs":np_0,"p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/helper.wxs":np_1,"p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/helper.wxs":np_2,"p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/helper.wxs":np_3,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/visual/core/_core.wxml']={};
f_['./pages/visual/core/_core.wxml']['h'] =f_['./pages/visual/core/_helper.wxs'] || nv_require("p_./pages/visual/core/_helper.wxs");
f_['./pages/visual/core/_core.wxml']['h']();

f_['./pages/visual/core/_coreindex.wxml']={};
f_['./pages/visual/core/_coreindex.wxml']['h'] =f_['./pages/visual/core/_helper.wxs'] || nv_require("p_./pages/visual/core/_helper.wxs");
f_['./pages/visual/core/_coreindex.wxml']['h']();

f_['./pages/visual/core/_custom.wxml']={};
f_['./pages/visual/core/_custom.wxml']['h'] =f_['./pages/visual/core/_helper.wxs'] || nv_require("p_./pages/visual/core/_helper.wxs");
f_['./pages/visual/core/_custom.wxml']['h']();

f_['./pages/visual/core/_helper.wxs'] = nv_require("p_./pages/visual/core/_helper.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_tagMap = ({"nv_wx-dynamic":"renderCaster","nv_wx-view":"renderCore","nv_wx-slot":"renderSlot","nv_wx-movable-view":"r0","nv_wx-cover-image":"r1","nv_wx-cover-view":"r2","nv_wx-movable-area":"r3","nv_wx-scroll-view":"r4","nv_wx-swiper":"r5","nv_wx-swiper-item":"r6","nv_wx-icon":"r8","nv_wx-progress":"r9","nv_wx-rich-text":"r10","nv_wx-text":"r11","nv_wx-button":"r12","nv_wx-checkbox":"r13","nv_wx-checkbox-group":"r14","nv_wx-editor":"r15","nv_wx-form":"r16","nv_wx-input":"r17","nv_wx-label":"r18","nv_wx-picker":"r19","nv_wx-picker-view":"r20","nv_wx-picker-view-column":"r21","nv_wx-radio":"r22","nv_wx-radio-group":"r23","nv_wx-slider":"r24","nv_wx-switch":"r25","nv_wx-textarea":"r26","nv_wx-navigator":"r28","nv_wx-audio":"r29","nv_wx-camera":"r30","nv_wx-image":"r31","nv_wx-video":"r34","nv_wx-map":"r35","nv_wx-canvas":"r36","nv_wx-web-view":"r37","nv_wx-ad":"r38","nv_wx-official-account":"r39","nv_wx-open-data":"r40","nv_wx-custom":"rwmc",});nv_tagMap[((nt_0=(undefined),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] = 'renderStr';nv_module.nv_exports.nv_getTpl = (function (nv_tag){return(nv_tagMap[((nt_1=(nv_tag),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] || 'renderOther')});nv_module.nv_exports.nv_getBind = (function (nv_a,nv_name){return('coreBind')});nv_module.nv_exports.nv_log = (function (nv_obj,nv_msg){nv_msg = nv_msg || 'wxs log: '});nv_module.nv_exports.nv_typeOf = (function (nv_variable){return(typeof nv_variable)});nv_module.nv_exports.nv_tri = (function (nv_val,nv_dval){var nv_res = nv_val == null ? nv_dval:nv_val;return(nv_res)});nv_module.nv_exports.nv_imgSrcPrefix = (function (nv_src){var nv_pathPrefix = 'https://s0.pipi.cn/wxapp';var nv_imagesReg = nv_getRegExp('[../]*\x5c/images\x5c/','g');if (nv_imagesReg.nv_test(nv_src)){return(nv_src.nv_replace(nv_imagesReg,nv_pathPrefix + '/images/'))} else {return(nv_src)}});nv_module.nv_exports.nv_getClass = (function (nv_a){var nv_class = 'scrollToTarget scroll-view-stats ' + nv_a.nv_class || '';return(nv_class)});return nv_module.nv_exports;}

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/helper.wxs'] = nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/helper.wxs");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_toNumber = (function (nv_string){return(nv_parseFloat(nv_string))});return nv_module.nv_exports;}

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml']={};
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml']['h'] =f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/helper.wxs'] || nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/helper.wxs");
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml']['h']();

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/helper.wxs'] = nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/helper.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_toNumber = (function (nv_string){return(nv_parseFloat(nv_string))});return nv_module.nv_exports;}

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml']={};
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml']['h'] =f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/helper.wxs'] || nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/helper.wxs");
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml']['h']();

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/helper.wxs'] = nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/helper.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_toNumber = (function (nv_string){return(nv_parseFloat(nv_string))});return nv_module.nv_exports;}

f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml']={};
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml']['h'] =f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/helper.wxs'] || nv_require("p_./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/helper.wxs");
f_['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml']['h']();

var x=['./pages/visual/core/_core.wxml','./_custom.wxml','./pages/visual/core/_custom.wxml'];d_[x[0]]={}
d_[x[0]]["renderCore"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':renderCore'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'core',['animation',1,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'catch:bind',12,'catch:life',13,'class',14,'config',15,'data-attr',16,'data-selector',17,'id',18,'idBox',19,'isFix',20,'mode',21,'style',22,'visualListenActive',23],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderOther"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':renderOther'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderStr"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':renderStr'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderSlot"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':renderSlot'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,28,e,s,gg)){oB.wxVkey=1
var xC=_n('slot')
_rz(z,xC,'name',29,e,s,gg)
_(oB,xC)
}
else{oB.wxVkey=2
var oD=_n('slot')
_(oB,oD)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderCaster"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':renderCaster'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'core',['animation',31,'bind:casterevproxy',1,'bindanimationend',2,'bindanimationiteration',3,'bindanimationstart',4,'binderror',5,'bindlongpress',6,'bindlongtap',7,'bindtap',8,'bindtouchcancel',9,'bindtouchend',10,'bindtouchmove',11,'bindtouchstart',12,'bindtransitionend',13,'case',14,'caseData',15,'class',16,'context',17,'data-attr',18,'data-selector',19,'id',20,'idBox',21,'isFix',22,'snapshot',23,'style',24,'visualListenActive',25],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,57,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=_oz(z,59,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG=_1z(z,58,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],1,2181)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["rwmc"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':rwmc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,62,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,61,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],1,2292)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r0"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'movable-view',['animation',64,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindchange',4,'bindlongpress',5,'bindlongtap',6,'bindscale',7,'bindtap',8,'bindtouchcancel',9,'bindtouchend',10,'bindtouchmove',11,'bindtouchstart',12,'bindtransitionend',13,'class',14,'damping',15,'data-attr',16,'data-selector',17,'direction',18,'disabled',19,'friction',20,'htouchmove',21,'id',22,'inertia',23,'outOfBounds',24,'scale',25,'scaleMax',26,'scaleMin',27,'scaleValue',28,'style',29,'vtouchmove',30,'x',31,'y',32],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,100,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,99,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,3763)
return hG
}
xC.wxXCkey=2
_2z(z,97,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r1"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cover-image',['animation',102,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binderror',4,'bindload',5,'bindlongpress',6,'bindlongtap',7,'bindtap',8,'bindtouchcancel',9,'bindtouchend',10,'bindtouchmove',11,'bindtouchstart',12,'bindtransitionend',13,'class',14,'data-attr',15,'data-selector',16,'id',17,'src',18,'style',19],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,125,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,124,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,4719)
return hG
}
xC.wxXCkey=2
_2z(z,122,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r2"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cover-view',['animation',127,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'scrollTop',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,148,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,147,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,5613)
return hG
}
xC.wxXCkey=2
_2z(z,145,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r3"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r3'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'movable-area',['animation',150,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'scaleArea',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,171,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,170,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,6512)
return hG
}
xC.wxXCkey=2
_2z(z,168,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r4"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',173,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindscroll',6,'bindscrolltolower',7,'bindscrolltoupper',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'bindtransitionend',14,'class',15,'data-attr',16,'data-selector',17,'enableBackToTop',18,'id',19,'lowerThreshold',20,'scrollIntoView',21,'scrollLeft',22,'scrollTop',23,'scrollWithAnimation',24,'scrollX',25,'scrollY',26,'style',27,'upperThreshold',28],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,205,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,204,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,7936)
return hG
}
xC.wxXCkey=2
_2z(z,202,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r5"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r5'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['animation',207,'autoplay',1,'bindanimationend',2,'bindanimationfinish',3,'bindanimationiteration',4,'bindanimationstart',5,'bindchange',6,'bindlongpress',7,'bindlongtap',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'bindtransition',14,'bindtransitionend',15,'circular',16,'class',17,'current',18,'data-attr',19,'data-selector',20,'displayMultipleItems',21,'duration',22,'easingFunction',23,'id',24,'indicatorActiveColor',25,'indicatorColor',26,'indicatorDots',27,'interval',28,'nextMargin',29,'previousMargin',30,'skipHiddenItemLayout',31,'style',32,'vertical',33],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,244,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,243,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,9620)
return hG
}
xC.wxXCkey=2
_2z(z,241,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r6"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,246,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'swiper-item',['animation',247,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchstart',9,'bindtransitionend',10,'catchtouchmove',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'itemId',16,'style',17],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,268,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,267,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,10556)
return oH
}
oD.wxXCkey=2
_2z(z,265,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else{oB.wxVkey=2
var eN=_mz(z,'swiper-item',['animation',269,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'itemId',16,'style',17],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,290,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,289,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,11464)
return fS
}
bO.wxXCkey=2
_2z(z,287,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r8"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r8'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'icon',['animation',292,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'color',13,'data-attr',14,'data-selector',15,'data-view_bid',16,'data-view_key',17,'data-view_lab',18,'id',19,'size',20,'style',21,'type',22],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,318,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,317,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,12510)
return hG
}
xC.wxXCkey=2
_2z(z,315,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r9"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r9'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'progress',['active',320,'activeMode',1,'activeColor',2,'animation',3,'backgroundColor',4,'bindactiveend',5,'bindanimationend',6,'bindanimationiteration',7,'bindanimationstart',8,'bindlongpress',9,'bindlongtap',10,'bindtap',11,'bindtouchcancel',12,'bindtouchend',13,'bindtouchmove',14,'bindtouchstart',15,'bindtransitionend',16,'borderRadius',17,'class',18,'color',19,'data-attr',20,'data-selector',21,'fontSize',22,'id',23,'percent',24,'showInfo',25,'strokeWidth',26,'style',27],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,351,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,350,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,13826)
return hG
}
xC.wxXCkey=2
_2z(z,348,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r10"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r10'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'rich-text',['animation',353,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'nodes',16,'space',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,375,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,374,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,14739)
return hG
}
xC.wxXCkey=2
_2z(z,372,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r11"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r11'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['animation',377,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'data-view_bid',15,'data-view_key',16,'data-view_lab',17,'decode',18,'id',19,'selectable',20,'space',21,'style',22],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,403,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,402,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,15806)
return hG
}
xC.wxXCkey=2
_2z(z,400,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r12"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r12'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'button',['animation',405,'appParameter',1,'bindanimationend',2,'bindanimationiteration',3,'bindanimationstart',4,'bindcontact',5,'binderror',6,'bindgetphonenumber',7,'bindlaunchapp',8,'bindlongpress',9,'bindlongtap',10,'bindopensetting',11,'bindtap',12,'bindtouchcancel',13,'bindtouchend',14,'bindtouchmove',15,'bindtouchstart',16,'bindtransitionend',17,'class',18,'data-attr',19,'data-selector',20,'data-view_bid',21,'data-view_key',22,'data-view_lab',23,'disabled',24,'formType',25,'hoverClass',26,'hoverStartTime',27,'hoverStayTime',28,'hoverStopPropagation',29,'id',30,'lang',31,'loading',32,'openType',33,'plain',34,'sendMessageImg',35,'sendMessagePath',36,'sendMessageTitle',37,'sessionFrom',38,'showMessageCard',39,'size',40,'style',41,'type',42],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,451,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,450,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,17787)
return hG
}
xC.wxXCkey=2
_2z(z,448,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r13"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r13'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'checkbox',['animation',453,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'checked',12,'class',13,'color',14,'data-attr',15,'data-selector',16,'disabled',17,'id',18,'style',19,'value',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,477,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,476,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,18780)
return hG
}
xC.wxXCkey=2
_2z(z,474,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r14"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r14'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'checkbox-group',['animation',479,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindchange',4,'bindlongpress',5,'bindlongtap',6,'bindtap',7,'bindtouchcancel',8,'bindtouchend',9,'bindtouchmove',10,'bindtouchstart',11,'bindtransitionend',12,'class',13,'data-attr',14,'data-selector',15,'id',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,500,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,499,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,19677)
return hG
}
xC.wxXCkey=2
_2z(z,497,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r15"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r15'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'editor',['animation',502,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindblur',4,'bindfocus',5,'bindinput',6,'bindlongpress',7,'bindlongtap',8,'bindready',9,'bindstatuschange',10,'bindtap',11,'bindtouchcancel',12,'bindtouchend',13,'bindtouchmove',14,'bindtouchstart',15,'bindtransitionend',16,'class',17,'data-attr',18,'data-selector',19,'id',20,'placeholder',21,'readOnly',22,'showImgResize',23,'showImgSize',24,'showImgToolbar',25,'style',26],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,532,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,531,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,20963)
return hG
}
xC.wxXCkey=2
_2z(z,529,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r16"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r16'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'form',['animation',534,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindreset',6,'bindsubmit',7,'bindtap',8,'bindtouchcancel',9,'bindtouchend',10,'bindtouchmove',11,'bindtouchstart',12,'bindtransitionend',13,'class',14,'data-attr',15,'data-selector',16,'id',17,'reportSubmit',18,'reportSubmitTimeout',19,'style',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,558,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,557,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,21992)
return hG
}
xC.wxXCkey=2
_2z(z,555,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r17"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r17'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,563,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,562,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,23722)
return cF
}
oB.wxXCkey=2
_2z(z,560,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r18"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r18'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'label',['animation',565,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'for',15,'id',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,586,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,585,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,24586)
return hG
}
xC.wxXCkey=2
_2z(z,583,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r19"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r19'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'picker',['animation',588,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindcancel',4,'bindlongpress',5,'bindlongtap',6,'bindtap',7,'bindtouchcancel',8,'bindtouchend',9,'bindtouchmove',10,'bindtouchstart',11,'bindtransitionend',12,'class',13,'data-attr',14,'data-selector',15,'disabled',16,'id',17,'mode',18,'style',19],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,611,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,610,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,25547)
return hG
}
xC.wxXCkey=2
_2z(z,608,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r20"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r20'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'picker-view',['animation',613,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindchange',4,'bindlongpress',5,'bindlongtap',6,'bindpickend',7,'bindpickstart',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'bindtransitionend',14,'class',15,'data-attr',16,'data-selector',17,'id',18,'indicatorClass',19,'indicatorStyle',20,'maskClass',21,'maskStyle',22,'style',23,'value',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,641,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,640,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,26728)
return hG
}
xC.wxXCkey=2
_2z(z,638,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r21"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r21'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'picker-view-column',['animation',643,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'style',16],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,663,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,662,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,27593)
return hG
}
xC.wxXCkey=2
_2z(z,660,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r22"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r22'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'radio',['animation',665,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'checked',12,'class',13,'color',14,'data-attr',15,'data-selector',16,'disabled',17,'id',18,'style',19,'value',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,689,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,688,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,28595)
return hG
}
xC.wxXCkey=2
_2z(z,686,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r23"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r23'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'radio-group',['animation',691,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindchange',4,'bindlongpress',5,'bindlongtap',6,'bindtap',7,'bindtouchcancel',8,'bindtouchend',9,'bindtouchmove',10,'bindtouchstart',11,'bindtransitionend',12,'class',13,'data-attr',14,'data-selector',15,'id',16,'style',17],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,712,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,711,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,29486)
return hG
}
xC.wxXCkey=2
_2z(z,709,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r24"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r24'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'slider',['activeColor',714,'animation',1,'backgroundColor',2,'bindanimationend',3,'bindanimationiteration',4,'bindanimationstart',5,'bindchange',6,'bindchanging',7,'bindlongpress',8,'bindlongtap',9,'bindtap',10,'bindtouchcancel',11,'bindtouchend',12,'bindtouchmove',13,'bindtouchstart',14,'bindtransitionend',15,'blockColor',16,'blockSize',17,'class',18,'color',19,'data-attr',20,'data-selector',21,'disabled',22,'id',23,'max',24,'min',25,'selectedColor',26,'showValue',27,'step',28,'style',29,'value',30],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,748,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,747,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,30894)
return hG
}
xC.wxXCkey=2
_2z(z,745,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r25"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r25'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'switch',['animation',750,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindchange',4,'bindlongpress',5,'bindlongtap',6,'bindtap',7,'bindtouchcancel',8,'bindtouchend',9,'bindtouchmove',10,'bindtouchstart',11,'bindtransitionend',12,'checked',13,'class',14,'color',15,'data-attr',16,'data-selector',17,'disabled',18,'id',19,'style',20,'type',21],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,775,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,774,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,31928)
return hG
}
xC.wxXCkey=2
_2z(z,772,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r26"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r26'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'textarea',['adjustPosition',777,'animation',1,'autoFocus',2,'autoHeight',3,'bindanimationend',4,'bindanimationiteration',5,'bindanimationstart',6,'bindblur',7,'bindconfirm',8,'bindfocus',9,'bindinput',10,'bindlinechange',11,'bindlongpress',12,'bindlongtap',13,'bindtap',14,'bindtouchcancel',15,'bindtouchend',16,'bindtouchmove',17,'bindtouchstart',18,'bindtransitionend',19,'class',20,'cursor',21,'cursorSpacing',22,'data-attr',23,'data-selector',24,'disabled',25,'fixed',26,'focus',27,'id',28,'maxlength',29,'placeholder',30,'placeholderClass',31,'placeholderStyle',32,'selectionEnd',33,'selectionStart',34,'showConfirmBar',35,'style',36,'value',37],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,818,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,817,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,33678)
return hG
}
xC.wxXCkey=2
_2z(z,815,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r28"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r28'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['animation',820,'appId',1,'bindanimationend',2,'bindanimationiteration',3,'bindanimationstart',4,'bindcomplete',5,'bindfail',6,'bindlongpress',7,'bindlongtap',8,'bindsuccess',9,'bindtap',10,'bindtouchcancel',11,'bindtouchend',12,'bindtouchmove',13,'bindtouchstart',14,'bindtransitionend',15,'class',16,'data-attr',17,'data-selector',18,'delta',19,'extraData',20,'hoverClass',21,'hoverStartTime',22,'hoverStayTime',23,'hoverStopPropagation',24,'id',25,'openType',26,'path',27,'style',28,'target',29,'url',30,'version',31],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,855,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,854,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,35145)
return hG
}
xC.wxXCkey=2
_2z(z,852,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r29"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r29'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'audio',['animation',857,'author',1,'bindanimationend',2,'bindanimationiteration',3,'bindanimationstart',4,'bindended',5,'binderror',6,'bindlongpress',7,'bindlongtap',8,'bindpause',9,'bindplay',10,'bindtap',11,'bindtimeupdate',12,'bindtouchcancel',13,'bindtouchend',14,'bindtouchmove',15,'bindtouchstart',16,'bindtransitionend',17,'class',18,'controls',19,'data-attr',20,'data-selector',21,'id',22,'loop',23,'name',24,'poster',25,'src',26,'style',27],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,888,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,887,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,36400)
return hG
}
xC.wxXCkey=2
_2z(z,885,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r30"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r30'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'camera',['animation',890,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binderror',4,'bindinitdone',5,'bindlongpress',6,'bindlongtap',7,'bindscancode',8,'bindstop',9,'bindtap',10,'bindtouchcancel',11,'bindtouchend',12,'bindtouchmove',13,'bindtouchstart',14,'bindtransitionend',15,'class',16,'data-attr',17,'data-selector',18,'devicePosition',19,'flash',20,'frameSize',21,'id',22,'mode',23,'style',24],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,918,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,917,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,37571)
return hG
}
xC.wxXCkey=2
_2z(z,915,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r31"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r31'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['animation',920,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binderror',4,'bindload',5,'bindlongpress',6,'bindlongtap',7,'bindtap',8,'bindtouchcancel',9,'bindtouchend',10,'bindtouchmove',11,'bindtouchstart',12,'bindtransitionend',13,'class',14,'data-attr',15,'data-selector',16,'data-view_bid',17,'data-view_key',18,'data-view_lab',19,'id',20,'lazyLoad',21,'mode',22,'showMenuByLongpress',23,'src',24,'style',25],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,949,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,948,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,38785)
return hG
}
xC.wxXCkey=2
_2z(z,946,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r34"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r34'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'video',['animation',951,'autoPauseIfNavigate',1,'autoPauseIfOpenNative',2,'autoplay',3,'bindanimationend',4,'bindanimationiteration',5,'bindanimationstart',6,'bindended',7,'binderror',8,'bindfullscreenchange',9,'bindlongpress',10,'bindlongtap',11,'bindpause',12,'bindplay',13,'bindprogress',14,'bindtap',15,'bindtimeupdate',16,'bindtouchcancel',17,'bindtouchend',18,'bindtouchmove',19,'bindtouchstart',20,'bindtransitionend',21,'bindwaiting',22,'class',23,'controls',24,'danmuBtn',25,'danmuList',26,'data-attr',27,'data-selector',28,'direction',29,'duration',30,'enableDanmu',31,'enablePlayGesture',32,'enableProgressGesture',33,'id',34,'initialTime',35,'loop',36,'muted',37,'objectFit',38,'pageGesture',39,'playBtnPosition',40,'poster',41,'showCenterPlayBtn',42,'showFullscreenBtn',43,'showMuteBtn',44,'showPlayBtn',45,'showProgress',46,'src',47,'style',48,'title',49,'vslideGesture',50,'vslideGestureInFullscreen',51],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1006,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1005,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,41220)
return hG
}
xC.wxXCkey=2
_2z(z,1003,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r35"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r35'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'map',['animation',1008,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindcallouttap',4,'bindcontroltap',5,'bindlongpress',6,'bindlongtap',7,'bindmarkertap',8,'bindpoitap',9,'bindregionchange',10,'bindtap',11,'bindtouchcancel',12,'bindtouchend',13,'bindtouchmove',14,'bindtouchstart',15,'bindtransitionend',16,'bindupdated',17,'circles',18,'class',19,'controls',20,'covers',21,'data-attr',22,'data-selector',23,'enable3D',24,'enableOverlooking',25,'enableRotate',26,'enableSatellite',27,'enableScroll',28,'enableTraffic',29,'enableZoom',30,'id',31,'includePoints',32,'latitude',33,'layerStyle',34,'longitude',35,'markers',36,'polygons',37,'polyline',38,'rotate',39,'scale',40,'showCompass',41,'showLocation',42,'skew',43,'style',44,'subkey',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1057,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1056,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,43267)
return hG
}
xC.wxXCkey=2
_2z(z,1054,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r36"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r36'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'canvas',['animation',1059,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binderror',4,'bindlongpress',5,'bindlongtap',6,'bindtap',7,'bindtouchcancel',8,'bindtouchend',9,'bindtouchmove',10,'bindtouchstart',11,'bindtransitionend',12,'canvasId',13,'class',14,'data-attr',15,'data-selector',16,'disableScroll',17,'id',18,'style',19,'type',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1083,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1082,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,44489)
return hG
}
xC.wxXCkey=2
_2z(z,1080,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r37"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r37'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'web-view',['animation',1085,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binderror',4,'bindload',5,'bindlongpress',6,'bindlongtap',7,'bindmessage',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'bindtransitionend',14,'class',15,'data-attr',16,'data-selector',17,'id',18,'src',19,'style',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1109,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1108,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,45472)
return hG
}
xC.wxXCkey=2
_2z(z,1106,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r38"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r38'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'ad',['animation',1111,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindclose',4,'binderror',5,'bindload',6,'bindlongpress',7,'bindlongtap',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'bindtransitionend',14,'class',15,'data-attr',16,'data-selector',17,'id',18,'style',19,'unitId',20],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1135,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1134,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,46460)
return hG
}
xC.wxXCkey=2
_2z(z,1132,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r39"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r39'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'official-account',['animation',1137,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'style',16],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1157,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1156,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,47314)
return hG
}
xC.wxXCkey=2
_2z(z,1154,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["r40"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':r40'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'open-data',['animation',1159,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'lang',16,'openGid',17,'style',18,'type',19],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1182,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1181,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,48268)
return hG
}
xC.wxXCkey=2
_2z(z,1179,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["rc0"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':rc0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1187,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1191,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1190,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,48586)
return hG
}
xC.wxXCkey=2
_2z(z,1188,oD,e,s,gg,xC,'item','index','index')
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,1193,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,1192,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],1,48694)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri0"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1195,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1196,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1219,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1218,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,49650)
return oH
}
oD.wxXCkey=2
_2z(z,1216,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1220,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1221,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1244,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1243,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,50584)
return fS
}
bO.wxXCkey=2
_2z(z,1241,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1246,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1245,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,50697)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri1"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1248,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1249,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1272,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1271,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,51658)
return oH
}
oD.wxXCkey=2
_2z(z,1269,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1273,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1274,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1297,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1296,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,52592)
return fS
}
bO.wxXCkey=2
_2z(z,1294,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1299,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1298,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,52705)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri2"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1301,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1302,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1325,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1324,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,53666)
return oH
}
oD.wxXCkey=2
_2z(z,1322,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1326,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1327,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1350,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1349,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,54600)
return fS
}
bO.wxXCkey=2
_2z(z,1347,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1352,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1351,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,54713)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri3"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri3'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1354,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1355,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1378,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1377,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,55674)
return oH
}
oD.wxXCkey=2
_2z(z,1375,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1379,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1380,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1403,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1402,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,56608)
return fS
}
bO.wxXCkey=2
_2z(z,1400,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1405,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1404,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,56721)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri4"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1407,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1408,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1431,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1430,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,57682)
return oH
}
oD.wxXCkey=2
_2z(z,1428,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1432,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1433,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1456,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1455,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,58616)
return fS
}
bO.wxXCkey=2
_2z(z,1453,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1458,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1457,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,58729)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri5"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri5'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1460,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['animation',1461,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,1484,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,1483,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,59690)
return oH
}
oD.wxXCkey=2
_2z(z,1481,fE,e,s,gg,oD,'item','index','index')
_(oB,xC)
}
else if(_oz(z,1485,e,s,gg)){oB.wxVkey=2
var eN=_mz(z,'cover-view',['animation',1486,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindlongtap',5,'bindtap',6,'bindtouchcancel',7,'bindtouchend',8,'bindtouchmove',9,'bindtouchstart',10,'bindtransitionend',11,'class',12,'data-attr',13,'data-selector',14,'id',15,'idBox',16,'isFix',17,'style',18,'visualListenActive',19],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,1509,oR,xQ,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,1508,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],1,60624)
return fS
}
bO.wxXCkey=2
_2z(z,1506,oP,e,s,gg,bO,'item','index','index')
_(oB,eN)
}
else{oB.wxVkey=3
var lY=_v()
_(oB,lY)
var aZ=_oz(z,1511,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,1510,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,60737)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ri6"]=function(e,s,r,gg){
var z=gz$gwx36_1()
var b=x[0]+':ri6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_core.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1513,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_v()
_(oB,xC)
var oD=_oz(z,1515,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,1514,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],1,60898)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx36_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,43)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
d_[x[2]]["custom-display/Countdown"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-display/Countdown'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'countdown',['attr',1,'catch:bind',1,'catch:life',2,'compData',3,'compId',4,'compProps',5,'compStyle',6,'data-forobj',7],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-display/Video"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-display/Video'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'customvideo',['attr',10,'catch:bind',1,'catch:life',2,'compData',3,'compId',4,'compProps',5,'compStyle',6,'data-forobj',7,'style',8],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Listh"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Listh'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'showdealListh',['attr',20,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Listv"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Listv'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'showdealListv',['attr',30,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8,'visualListenActive',9],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Tag"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Tag'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'showdealTag',['attr',41,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8,'data-view_bid',9,'data-view_lab',10,'isFix',11],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Tab"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Tab'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'showdealTab',['attr',54,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8,'data-view_bid',9,'data-view_lab',10,'isFix',11],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Listf"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Listf'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'showdealListf',['attr',67,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8,'visualListenActive',9],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-showdeal/Listfhandcoupon"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-showdeal/Listfhandcoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'listfhandcoupon',['attr',78,'catch:bind',1,'catch:life',2,'class',3,'compData',4,'compId',5,'compProps',6,'compStyle',7,'data-forobj',8,'idBox',9,'visualListenActive',10],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-lottery/Scratchcard"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-lottery/Scratchcard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'scratchcard',['attr',90,'catch:bind',1,'catch:life',2,'compData',3,'compId',4,'compProps',5,'compStyle',6],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["custom-lottery/CouponListh"]=function(e,s,r,gg){
var z=gz$gwx36_2()
var b=x[2]+':custom-lottery/CouponListh'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/core/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'couponListh',['attr',98,'catch:bind',1,'catch:life',2,'compData',3,'compId',4,'compProps',5,'compStyle',6],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx36_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_core.wxml'] = [$gwx36, './pages/visual/core/_core.wxml'];else __wxAppCode__['pages/visual/core/_core.wxml'] = $gwx36( './pages/visual/core/_core.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_custom.wxml'] = [$gwx36, './pages/visual/core/_custom.wxml'];else __wxAppCode__['pages/visual/core/_custom.wxml'] = $gwx36( './pages/visual/core/_custom.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/components/couponmodal/_constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.MESSAGE_MAP={3e4:["优惠券已抢光~","参数错误"],30001:["优惠券已抢光~","请求频繁,请稍后重试"],1:["优惠券已抢光~","发券方案不存在"],5e4:["优惠券已抢光~","领券失败,全部风控"],4:["优惠券已抢光~","领券失败"],5:["领取成功~","领取成功"],9:['你已经领过券啦\n可至"我的"-"优惠券"中查看',"已超量"],3:['你已经领过券啦\n可至"我的"-"优惠券"中查看',"用户已领取"],6:["优惠券已抢光~","内部错误"],7:["优惠券已抢光~","方案中券已无余量"],4e3:["优惠券已抢光~","发券流控"],99:["哎呀，网络开小差啦~","网络开小差了，请稍后重试"]},exports.TWO_LINE_MESSAGE=[9,3],exports.SUCCESS_COUPON_CODE=[5],exports.COUPON_TYPE={1:"代金券",2:"兑换券",3:"虚拟礼品",4:"折扣券",5:"一口价"}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/components/couponmodal/_constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/core/_diff.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,c){e[t]=c}function t(e){return Object.prototype.toString.call(e)}Object.defineProperty(exports,"__esModule",{value:!0});var c="tag",n="children",r="selector",o="attr",a="key",f="[object Array]",i="[object Object]",u=[];exports.diff=function(s,l,b){var h={};return function s(l,b,h,d){t(l)===i&&t(b)===i?Object.keys(l).forEach((function(j){switch(j){case c:case a:case r:l[j]!==b[j]&&e(d,h+"."+j,l[j]);break;case o:l[o]&&(t(b[o])!==i?e(d,h+"."+o,l[o]):(Object.keys(b[o]).forEach((function(e){void 0===l[o][e]&&(l[o][e]=null)})),Object.keys(l[o]).forEach((function(t){(u.indexOf(t)>-1||l[o][t]!==b[o][t])&&e(d,h+"."+o+"."+t,l[o][t])}))));break;case n:t(l[n])!==f||t(b[n])!==f||l[n].length<b[n].length?e(d,h+"."+n,l[n]):l[n].forEach((function(e,t){s(e,b.children[t],h+"."+n+"["+t+"]",d)}));break;default:e(d,h+"."+j,l[j])}})):l!==b&&e(d,h,l)}(s,l,b,h),h}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/core/_diff.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/core/_inline-data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.VDOM=void 0;var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),r=require("../scripts/jsvm/index"),i=require("../utils/_tool"),o=require("../scripts/jsvm/wxss-inline/index"),a=function(e){return"wx-template"===e.tag&&e.attr.is},c=/^(snapshot|case|caseData|context|class|style|id|captureCatch|captureBind|bind|catch|data)/i;exports.VDOM=function(){function l(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,l),this.ctxPool={},this.evMap={}}return n(l,[{key:"setMeta",value:function(e){this.meta=e}},{key:"calc",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.wxTpl,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.scope,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:this.style;if(this.wxTpl=e,this.scope=n,e){var i=e.tag,a=e.attr,c=e.template,l=void 0===c?{}:c;this.wxTpl=l,this.vnodes={tag:i,attr:a,selector:i,children:this.inlineChildren(i,e.children,n)},r&&r.length>0&&(0,o.inlineWxss)(r,this.vnodes.children),function e(n){"object"===(void 0===n?"undefined":t(n))&&(delete n.parent,n.children&&n.children.length>0&&n.children.map((function(t){return e(t),null})))}(this.vnodes)}}},{key:"inlineChildren",value:function(n,o,l,s,u){var f=this,h=function(e,n){var o=n||{},a=o.scope,c=o.key;if(e&&"exp"===e.type){var s=e.value.map((function(e){if("ast"===e.type)try{var n=(0,r.getVm)().runInScope(a||l,e.value);return"style"==c&&"object"==(void 0===n?"undefined":t(n))&&(n=(0,i.styleObjToString)(n)),n}catch(e){return null}return e.value}));return s.length>1?s.join(""):s[0]}return e},p=[];if(o&&o.length){var d=!1;o.forEach((function(i,o){if(i.tag){var v=i.attr,y=i.tag,x=e({},s),m={},w=v.wxIf,b=v.wxElif,g=v.wxElse,j=v.wxFor,O=v.wxKey,k=function(e,t){var n={};for(var r in e)t.indexOf(r)>=0||Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r]);return n}(v,["wxIf","wxElif","wxElse","wxFor","wxKey"]),C=h(j);if(j&&!C)return;var T=Object.keys(k),S=function(e,t){if(T.forEach((function(n){e[n]=h(v[n],{scope:t,key:n}),0===n.indexOf("data")&&(x[n]=m[n])})),"wx-dynamic"===y){if(e.case&&f.cross){var n=e.case.split("|");1===n.length&&(n[1]=f.meta.project,n[2]=f.meta.env,e.case=n.join("|"))}T.forEach((function(t){var n;n=t.match(/(bind|catch):?(.+)/),c.test(t)?n&&(f.evMap[n[2]]=v[t]):Object.assign(e.context=e.context||{},function(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}({},t,e[t]))}))}};if(void 0===j){if(w){if(!(d=h(w)))return}else{var E=b||g;if(d){if(E)return}else if(E&&!(d=h(E)))return}S(m);var I=n+">"+y+"["+o+"]";if(f.ctxPool[I]=x,a(i))p=p.concat(f.injectTemplateChild(i,I,m,x,u));else if("wx-import"===y)f.getImportTemplate(i.attr.src);else if("wx-block"===y)p=p.concat(f.inlineChildren(I,i.children,l,x,u));else{var P={tag:y,key:O||"",selector:I,attr:m,parent:u,children:[]};P.children=f.inlineChildren(I,i.children,l,x,P),p.push(P)}}else if(Array.isArray(C)){var M=k.wxForItem,_=k.wxForIndex;C.forEach((function(e,c){if(null!=e){var s={},d=new r.Scope("function",l);if(d.var(M||"item",e),d.var(_||"index",c),!w||h(w,{scope:d})){S(s,d),"object"===(void 0===e?"undefined":t(e))&&(e._wxfor_index_=c);var v=n+">"+y+"["+o+"-"+c+"]";if(f.ctxPool[v]=e,a(i))p=p.concat(f.injectTemplateChild(i,v,s,x,u));else if("wx-import"===y)f.getImportTemplate(i.attr.src);else if("wx-block"===y)p=p.concat(f.inlineChildren(v,i.children,d,e,u));else{var m={tag:y,key:e[O]||"",selector:v,attr:s,parent:u,children:[]};m.children=f.inlineChildren(v,i.children,d,e,m),p.push(m)}}}}))}}else{var F=h(i);null!=F&&p.push(F)}}))}return p}},{key:"injectTemplateChild",value:function(e,t,n,i,o){var a=this.wxTpl[e.attr.is].children,c=new r.Scope("function",this.scope);return n.data&&(0,r.injectIntoScope)(c,n.data),this.inlineChildren(t,a,c,i,o)}}]),l}()}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/core/_inline-data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/reserved/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.reservedFuncNeedLoginList=void 0;var r=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},t=require("./_wish"),o=e(t),n=e(require("./_requestproxy"));exports.reservedFuncNeedLoginList=[].concat(t.needLogin);exports.default=r({},o.default,n.default)}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/reserved/_index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/reserved/_requestproxy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.requestProxy=void 0;var e,t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},n=require("../../../scripts/utils"),o=(e=n)&&e.__esModule?e:{default:e},u=getApp(),i=exports.requestProxy=function(){var e=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,u){try{var i=t[o](u),c=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function e(n){var i,c,s,a,l,d,f,y,p,v,b,h,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=n.data,s=(c=void 0===i?{}:i).url,a=c.method,l=c.query,d=void 0===l?{}:l,f=c.header,y=void 0===f?{}:f,p=c.data,v=void 0===p?{}:p,a=a&&a.toLowerCase(),b=u.$user,h=u.$location,m=h.city?h.city.id:1,!a||!s){e.next=7;break}return e.abrupt("return",u.request(a,s).query(d).header(r({},y,{token:b.token,ci:m,cityId:m,lat:h.latitude||0,lng:h.longitude||0,channelId:u.channelId||70001,clientType:u.clientType||""})).send(v).end().then((function(e){var r=o.default.safeGet(e,"body");return"object"!=(void 0===r?"undefined":t(r))||null!=r.success||r.error||r.errMsg||(r.success=!0),r})));case 7:return e.abrupt("return",{success:!1,error:{message:"method与url参数未填写或配置错误，请检查"}});case 8:case"end":return e.stop()}}),e,void 0)})));return function(t){return e.apply(this,arguments)}}();exports.default={requestProxy:i}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/reserved/_requestproxy.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/reserved/_wish.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.needLogin=exports.wishGet=exports.wishPost=void 0;var e,s=Object.assign||function(e){for(var s=1;s<arguments.length;s++){var t=arguments[s];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},t=require("../../../scripts/movie"),o=require("../../../scripts/utils"),i=(e=o)&&e.__esModule?e:{default:e},r=getApp(),d=exports.wishPost=function(e){var o=e.data,r=void 0===o?{}:o,d=e.bid,a=r.movieId,u=r.method,n=void 0===u?"post":u,c=r.postSuccessToast,v=void 0===c?"已标记想看":c,p=r.deleteSuccessToast,h=void 0===p?"已取消想看":p;return"post"===n&&wx.vibrateShort({}),(0,t.movieWish)({method:n,movieId:a,bid:d}).then((function(e){var t=i.default.safeGet(e,"data"),o=s({},t,{success:!1});return t&&t.id&&(o.success=!0,o.needToast=!0,"post"==n?o.message=v:"delete"==n&&(o.message=h)),o}))},a=exports.wishGet=function(e){var t=e.data,o=void 0===t?{}:t,d=e.bid,a=o.movieId;return r.request("get","/mmdb/v1/wish.json").query({movieId:a,bid:d,userid:r.$user.userId}).host("api").end().then((function(e){var t=i.default.safeGet(e,"body.data"),o=s({},t,{success:!1});return t&&t.wish&&(o.success=!0),o}))};exports.needLogin=["wishGet","wishPost"];exports.default={wishGet:a,wishPost:d}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/reserved/_wish.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/event/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),t=exports.Event=function(){function t(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t),this._store=new Map}return e(t,[{key:"on",value:function(e,t){"function"==typeof t&&(this._store.has(e)?this._store.get(e).push(t):this._store.set(e,[t]))}},{key:"emit",value:function(e){for(var t=arguments.length,n=Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];if(this._store.has(e)){var o=this._store.get(e);return Array.isArray(o)?o.map((function(e){return e.apply(null,n)})):void 0}}},{key:"off",value:function(e,t){var n=this._store.get(e);if(n&&n.length){var r=n.indexOf(t);n.splice(r,1)}}}]),t}();exports.default=new t}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/event/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getScope=exports.injectIntoScope=exports.getVm=exports.Scope=void 0;var t=require("./jsvm-with-confusion/jsvm");Object.defineProperty(exports,"Scope",{enumerable:!0,get:function(){return t.Scope}});var r=e(t),o=e(require("./jsvm-with-confusion/event")),n=void 0,u=exports.getVm=function(){return n||(n=new r.default(getApp(),{getApp:getApp,wx:wx,app:getApp(),requirePlugin:"undefined"==typeof requirePlugin,require:require,event:o.default,getCurrentPages:getCurrentPages})),n},p=exports.injectIntoScope=function(e,t){t&&Object.keys(t).forEach((function(r){e.var(r,t[r])}))};exports.getScope=function(e){n||u();var r=new t.Scope("function",n.getRootScope());return p(r,e),r}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/jsvm-with-confusion/event.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),t=exports.Event=function(){function t(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t),this._store=new Map}return e(t,[{key:"on",value:function(e,t){"function"==typeof t&&(this._store.has(e)?this._store.get(e).push(t):this._store.set(e,[t]))}},{key:"emit",value:function(e){for(var t=arguments.length,n=Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];if(this._store.has(e)){var o=this._store.get(e);return Array.isArray(o)?o.map((function(e){return e.apply(null,n)})):void 0}}},{key:"off",value:function(e,t){var n=this._store.get(e);if(n&&n.length){var r=n.indexOf(t);n.splice(r,1)}}}]),t}();exports.default=new t}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/jsvm-with-confusion/event.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/jsvm-with-confusion/jsvm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,n=Array(t.length);e<t.length;e++)n[e]=t[e];return n}return Array.from(t)}function e(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function n(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}function r(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}var i,a,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),u="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};i=global,a=function(){return function(t){function e(r){if(n[r])return n[r].exports;var i=n[r]={i:r,l:!1,exports:{}};return t[r].call(i.exports,i,i.exports,e),i.l=!0,i.exports}var n={};return e.m=t,e.c=n,e.d=function(t,n,r){e.o(t,n)||Object.defineProperty(t,n,{enumerable:!0,get:r})},e.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},e.t=function(t,n){if(1&n&&(t=e(t)),8&n)return t;if(4&n&&"object"===(void 0===t?"undefined":u(t))&&t&&t.__esModule)return t;var r=Object.create(null);if(e.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:t}),2&n&&"string"!=typeof t)for(var i in t)e.d(r,i,function(e){return t[e]}.bind(null,i));return r},e.n=function(t){var n=t&&t.__esModule?function(){return t.default}:function(){return t};return e.d(n,"a",n),n},e.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},e.p="",e(e.s="./src/jsvm.ts")}({"./src/ast_map.ts":function(i,a,l){Object.defineProperty(a,"__esModule",{value:!0});var _=l("./src/constant_table.ts"),c=l("./src/scope.ts"),f=function(i){function a(){e(this,a);var t=n(this,(a.__proto__||Object.getPrototypeOf(a)).call(this));return t.WalkCount=0,t}return r(a,i),o(a,[{key:"walk",value:function(t,e){this.WalkCount++;for(var n=arguments.length,r=Array(n>2?n-2:0),i=2;i<n;i++)r[i-2]=arguments[i];return this[""+t[0]].apply(this,[t,e].concat(r))}},{key:1,value:function(t,e){var n=!0,r=!1,i=void 0;try{for(var a,o=t[2][Symbol.iterator]();!(n=(a=o.next()).done);n=!0){var u=a.value;this.walk(u,e)}}catch(t){r=!0,i=t}finally{try{!n&&o.return&&o.return()}finally{if(r)throw i}}}},{key:2,value:function(t,e){return e.__get__(t[1])}},{key:3,value:function(t,e){return t[3]&&-1!==t[3]?new RegExp(t[3].pattern,t[3].flags):t[1]}},{key:5,value:function(t,e){var n=new c.default("block",e),r=!0,i=!1,a=void 0;try{for(var o,u=t[1][Symbol.iterator]();!(r=(o=u.next()).done);r=!0){var l=o.value,_=this.walk(l,n);if(this.isBreakSignal(_)||this.isContinueSignal(_)||this.isReturnSignal(_))return _}}catch(t){i=!0,a=t}finally{try{!r&&u.return&&u.return()}finally{if(i)throw a}}}},{key:6,value:function(t,e){}},{key:7,value:function(t,e){}},{key:4,value:function(t,e){this.walk(t[1],e)}},{key:9,value:function(t,e){return this.createReturnSignal(t[1]?this.walk(t[1],e):void 0)}},{key:10,value:function(t,e){throw t[0]+" 未实现"}},{key:11,value:function(t,e){return this.createBreakSignal()}},{key:12,value:function(t,e){return this.createContinueSignal()}},{key:13,value:function(t,e){return this.walk(t[1],e)?this.walk(t[2],e):t[3]?this.walk(t[3],e):void 0}},{key:14,value:function(t,e){var n=this.walk(t[1],e),r=new c.default("switch",e),i=!1,a=!0,o=!1,u=void 0;try{for(var l,_=t[2][Symbol.iterator]();!(a=(l=_.next()).done);a=!0){var f=l.value;if(i||f[1]&&n!==this.walk(f[1],r)||(i=!0),i){var s=this.walk(f,r);if(this.isBreakSignal(s))break;if(this.isContinueSignal(s)||this.isReturnSignal(s))return s}}}catch(t){o=!0,u=t}finally{try{!a&&_.return&&_.return()}finally{if(o)throw u}}}},{key:15,value:function(t,e){var n=!0,r=!1,i=void 0;try{for(var a,o=t[2][Symbol.iterator]();!(n=(a=o.next()).done);n=!0){var u=a.value,l=this.walk(u,e);if(this.isBreakSignal(l)||this.isContinueSignal(l)||this.isReturnSignal(l))return l}}catch(t){r=!0,i=t}finally{try{!n&&o.return&&o.return()}finally{if(r)throw i}}}},{key:8,value:function(t,e){throw SyntaxError("Strict mode code may not include a with statement")}},{key:16,value:function(t,e){throw this.walk(t[1],e)}},{key:17,value:function(t,e){try{return this.walk(t[1],new c.default("try",e))}catch(i){if(t[2]&&-1!==t[2]){var n=t[2][1],r=new c.default("catch",e);return r.const(n[1],i),this.walk(t[2],r)}throw i}finally{if(t[3]&&-1!==t[3]){var i=this.walk(t[3],new c.default("finally",e));if(this.isReturnSignal(i))return i}}}},{key:18,value:function(t,e){return this.walk(t[2],e)}},{key:19,value:function(t,e){for(;this.walk(t[1],e);){var n=new c.default("while",e),r=this.walk(t[2],n);if(this.isBreakSignal(r))break;if(!this.isContinueSignal(r)&&this.isReturnSignal(r))return r}}},{key:20,value:function(t,e){do{var n=new c.default("dowhile",e),r=this.walk(t[1],n);if(this.isBreakSignal(r))break;if(!this.isContinueSignal(r)&&this.isReturnSignal(r))return r}while(this.walk(t[2],e))}},{key:21,value:function(t,e){var n=this,r=[];t[1]&&-1!==t[1]&&t[1][0]&&25===t[1][0]&&"let"===t[1][2]&&t[1][1].forEach((function(t){t[1][1]&&r.push(t[1][1])}));var i=new c.default("for",e);t:for(t[1]&&-1!==t[1]&&this.walk(t[1],i);!t[2]||-1===t[2]||this.walk(t[2],i);t[3]&&-1!==t[3]?this.walk(t[3],i):void 0){var a=function(e,i){var a=new c.default("for_body",e),o=n.walk(t[4],a);return r.forEach((function(t){return a.let(t,e.__get__(t))})),n.isBreakSignal(o)?"break":n.isContinueSignal(o)?"continue":n.isReturnSignal(o)?{v:o}:void 0}(i);switch(a){case"break":break t;case"continue":continue;default:if("object"===(void 0===a?"undefined":u(a)))return a.v}}}},{key:22,value:function(t,e){var n="var",r=void 0;for(var i in 2===t[1][0]?r=t[1][1]:(r=t[1][1][0][1][1],n=t[1][2]),this.walk(t[2],e)){var a=new c.default("forin",e);a[n](r,i);var o=this.walk(t[3],a);if(this.isBreakSignal(o))break;if(!this.isContinueSignal(o)&&this.isReturnSignal(o))return o}}},{key:24,value:function(t,e){var n,r=this[32](t,e);if(!(t&&t[1]&&t[1][1]))throw new SyntaxError("Function must have a name as its identifier");n=t[1][1],e.function(n,r)}},{key:32,value:function(t,e){var n=this;return function r(){for(var i=arguments.length,a=Array(i),o=0;o<i;o++)a[o]=arguments[o];for(var u=new c.default("function",e),l=0;l<t[3].length;l++){var _=t[3][l][1];u.var(_,a[l])}u.const("this",this),u.const("arguments",arguments);var f="";t&&t[1]&&-1!==t[1]&&t[1][1]&&(f=t[1][1],u.function(f,r));var s=n.walk(t[2],u);if(n.isReturnSignal(s))return s.data}}},{key:25,value:function(t,e){var n=t[2],r=!0,i=!1,a=void 0;try{for(var o,u=t[1][Symbol.iterator]();!(r=(o=u.next()).done);r=!0){var l=o.value;if("const"===n&&(!l[2]||-1===l[2]))throw new SyntaxError("Missing initializer in const declaration");var c=l[1][1],f=void 0===l[2]||null===l[2]||-1===l[2]?_.default.NON_EXISTENT_INIT:this.walk(l[2],e);e[n](c,f)}}catch(f){i=!0,a=f}finally{try{!r&&u.return&&u.return()}finally{if(i)throw a}}}},{key:26,value:function(t,e){}},{key:27,value:function(t,e){return e.__has_variable_in_chain__("this")?e.__get__("this"):null}},{key:28,value:function(t,e){var n=this,r=[];return t[1].forEach((function(t){r.push(n.walk(t,e,r))})),r}},{key:29,value:function(e,n){var r=this,i={},a={},o={};e[1].forEach((function(t){return r.walk(t,n,i,a,o)}));var u=Object.keys(a),l=Object.keys(o);if(0!==u.length||0!==l.length)for(var _=[].concat(t(new Set(u.concat.apply(u,t(l))))),c=0;c<_.length;c++)Object.defineProperty(i,_[c],{set:o[_[c]],get:a[_[c]]});return i}},{key:31,value:function(t,e,n,r,i){var a=t[3],o=void 0;if(3===t[1][0])o=t[1][1];else{if(2!==t[1][0])throw new Error("Key of object must be Literal or Identifier, please check your code of ObjectExpression");o=t[1][1]}var u=this.walk(t[2],e);if("init"===a)n[o]=u;else if("set"===a)i[o]=u;else{if("get"!==a)throw new Error("声明对象的属性必须为初始化，getter或者setter，请检查你对象声明的表达式");r[o]=u}}},{key:44,value:function(t,e,n){var r=this.walk(t[1],e);if(Array.isArray(n)){if(!r[Symbol.iterator]||"function"!=typeof r[Symbol.iterator])throw TypeError(r+" is not iterable");for(var i=r[Symbol.iterator](),a=void 0;!(a=i.next()).done;)n.push(a.value)}else"object"===(void 0===n?"undefined":u(n))&&Object.assign(n,r)}},{key:33,value:function(t,e){var n=this,r=this,i=function(t){return void 0===t?"undefined":u(t)};return{"-":function(){return-n.walk(t[3],e)},"+":function(){return+n.walk(t[3],e)},"!":function(){return!n.walk(t[3],e)},"~":function(){return~n.walk(t[3],e)},void:function(){n.walk(t[3],e)},typeof:function(){if(2===t[3][0])return e.__has_variable_in_chain__(t[3][1])?i(r.walk(t[3],e)):"undefined";if(38===t[3][0]){var n=t[3][1],a=t[3][2];return i(t[3][3]?r.walk(n,e)[r.walk(a,e)]:r.walk(n,e)[a[1]])}return i(r.walk(t[3],e))},delete:function(){if(38===t[3][0]){var r=t[3][1],i=t[3][2];return t[3][3]?delete n.walk(r,e)[n.walk(i,e)]:delete n.walk(r,e)[i[1]]}if(2===t[3][0])throw new SyntaxError("Uncaught SyntaxError: Delete of an unqualified identifier in strict mode.");return!0}}[t[1]]()}},{key:34,value:function(t,e){var n=t[3],r=t[1];if(2===t[2][0]){var i=t[2][1],a=e.__get__(i);return"++"===r?(e.__set__(i,a+1),n?++a:a++):(e.__set__(i,a-1),n?--a:a--)}if(38===t[2][0]){var o=t[2],u=this.walk(o[1],e),l=o[3]?this.walk(o[2],e):o[2][1];return"++"===r?n?++u[l]:u[l]++:n?--u[l]:u[l]--}var _=this.walk(t[2],e);return"++"===r?n?++_:_++:n?--_:_--}},{key:35,value:function(t,e){return{"==":function(t,e){return t==e},"!=":function(t,e){return t!=e},"===":function(t,e){return t===e},"!==":function(t,e){return t!==e},"<":function(t,e){return t<e},"<=":function(t,e){return t<=e},">":function(t,e){return t>e},">=":function(t,e){return t>=e},"<<":function(t,e){return t<<e},">>":function(t,e){return t>>e},">>>":function(t,e){return t>>>e},"+":function(t,e){return t+e},"-":function(t,e){return t-e},"*":function(t,e){return t*e},"/":function(t,e){return t/e},"%":function(t,e){return t%e},"|":function(t,e){return t|e},"^":function(t,e){return t^e},"&":function(t,e){return t&e},in:function(t,e){return t in e},instanceof:function(t,e){return t instanceof e}}[t[1]](this.walk(t[2],e),this.walk(t[3],e))}},{key:36,value:function(t,e){var n=void 0;if(2===t[2][0]){var r=t[2][1];n={$set:function(t){e.__set__(r,t)},$get:function(){return e.__get__(r)}}}else{if(38!==t[2][0])throw"赋值表达式的左边的类型只能是Identifier或者MemberExpression，此处显然不正确";var i=t[2],a=this.walk(i[1],e),o=i[3]?this.walk(i[2],e):i[2][1];n={$set:function(t){a[o]=t},$get:function(){return a[o]}}}return{"=":function(t){return n.$set(t),t},"+=":function(t){return n.$set(n.$get()+t),n.$get()},"-=":function(t){return n.$set(n.$get()-t),n.$get()},"*=":function(t){return n.$set(n.$get()*t),n.$get()},"/=":function(t){return n.$set(n.$get()/t),n.$get()},"%=":function(t){return n.$set(n.$get()%t),n.$get()},"<<=":function(t){return n.$set(n.$get()<<t),n.$get()},">>=":function(t){return n.$set(n.$get()>>t),n.$get()},">>>=":function(t){return n.$set(n.$get()>>>t),n.$get()},"|=":function(t){return n.$set(n.$get()|t),n.$get()},"^=":function(t){return n.$set(n.$get()^t),n.$get()},"&=":function(t){return n.$set(n.$get()&t),n.$get()}}[t[1]](this.walk(t[3],e))}},{key:37,value:function(t,e){var n=this;return{"||":function(){return n.walk(t[2],e)||n.walk(t[3],e)},"&&":function(){return n.walk(t[2],e)&&n.walk(t[3],e)}}[t[1]]()}},{key:38,value:function(t,e){var n=t[1],r=t[2];return t[3]?this.walk(n,e)[this.walk(r,e)]:this.walk(n,e)[r[1]]}},{key:39,value:function(t,e){return this.walk(t[1],e)?this.walk(t[3],e):this.walk(t[2],e)}},{key:40,value:function(e,n){var r=this,i=e[2].map((function(t){return r.walk(t,n)}));if(38===e[1][0]){var a=this.walk(e[1][1],n);return a[e[1][3]?this.walk(e[1][2],n):e[1][2][1]].apply(a,t(i))}return this.walk(e[1],n).apply(void 0,t(i))}},{key:41,value:function(t,e){var n=this,r=this.walk(t[1],e),i=t[2].map((function(t){return n.walk(t,e)}));return new(r.bind.apply(r,[null].concat(i)))}},{key:42,value:function(t,e){var n=void 0,r=!0,i=!1,a=void 0;try{for(var o,u=t[1][Symbol.iterator]();!(r=(o=u.next()).done);r=!0){var l=o.value;n=this.walk(l,e)}}catch(t){i=!0,a=t}finally{try{!r&&u.return&&u.return()}finally{if(i)throw a}}return n}},{key:55,value:function(t,e){throw t[0]+" 未实现"}},{key:56,value:function(t,e){throw t[0]+" 未实现"}},{key:53,value:function(t,e){throw t[0]+" 未实现"}},{key:43,value:function(t,e){throw t[0]+" 未实现"}},{key:54,value:function(t,e){throw t[0]+" 未实现"}},{key:47,value:function(t,e){throw t[0]+" 未实现"}},{key:49,value:function(t,e){throw t[0]+" 未实现"}},{key:48,value:function(t,e){throw t[0]+" 未实现"}},{key:30,value:function(t,e){throw t[0]+" 未实现"}},{key:52,value:function(t,e){throw t[0]+" 未实现"}},{key:50,value:function(t,e){throw t[0]+" 未实现"}},{key:51,value:function(t,e){throw t[0]+" 未实现"}},{key:57,value:function(t,e){throw t[0]+" 未实现"}},{key:66,value:function(t,e){throw t[0]+" 未实现"}},{key:23,value:function(t,e){throw t[0]+" 未实现"}},{key:46,value:function(t,e){throw t[0]+" 未实现"}},{key:45,value:function(t,e){throw t[0]+" 未实现"}},{key:67,value:function(t,e){throw t[0]+" 未实现"}},{key:58,value:function(t,e){throw t[0]+" 未实现"}},{key:59,value:function(t,e){throw t[0]+" 未实现"}},{key:60,value:function(t,e){throw t[0]+" 未实现"}},{key:61,value:function(t,e){throw t[0]+" 未实现"}},{key:63,value:function(t,e){throw t[0]+" 未实现"}},{key:62,value:function(t,e){throw t[0]+" 未实现"}},{key:64,value:function(t,e){throw t[0]+" 未实现"}},{key:65,value:function(t,e){throw t[0]+" 未实现"}}]),a}(l("./src/break_signal.ts").default);a.default=f},"./src/break_signal.ts":function(t,n){Object.defineProperty(n,"__esModule",{value:!0}),n.default=function(){function t(){e(this,t),this.BREAK_SIGNAL={},this.CONTINUE_SIGNAL={},this.RETURN_SIGNAL={}}return o(t,[{key:"createBreakSignal",value:function(){return this.BREAK_SIGNAL}},{key:"createContinueSignal",value:function(){return this.CONTINUE_SIGNAL}},{key:"createReturnSignal",value:function(t){return{signal:this.RETURN_SIGNAL,data:t}}},{key:"isBreakSignal",value:function(t){return t===this.BREAK_SIGNAL}},{key:"isContinueSignal",value:function(t){return t===this.CONTINUE_SIGNAL}},{key:"isReturnSignal",value:function(t){return!!t&&t.signal===this.RETURN_SIGNAL}}]),t}()},"./src/constant_table.ts":function(t,e){Object.defineProperty(e,"__esModule",{value:!0}),e.default={NON_EXISTENT_INIT:{}}},"./src/jsvm.ts":function(t,i,a){Object.defineProperty(i,"__esModule",{value:!0});var u=a("./src/scope.ts");i.Scope=u.default;var l=function(t){function i(t,r){e(this,i);var a=n(this,(i.__proto__||Object.getPrototypeOf(i)).call(this));return a.__context__=new u.default("root",null,[]),a.__callstack__=[],a.__context__.const("this",t),a.__inject_vars__=r,r&&a.inject(r),a.___inject_global_variable__(),a}return r(i,t),o(i,[{key:"init",value:function(t,e){var n=this;this.__context__=new u.default("root",null,[]),this.__callstack__=[],this.__context__.const("this",t),e&&Object.keys(e).forEach((function(t){return n.__context__.var(t,e[t])})),this.___inject_global_variable__()}},{key:"___inject_global_variable__",value:function(){var t=this,e={console:console,setTimeout:setTimeout,setInterval:setInterval,clearTimeout:clearTimeout,clearInterval:clearInterval,encodeURI:encodeURI,encodeURIComponent:encodeURIComponent,decodeURI:decodeURI,decodeURIComponent:decodeURIComponent,escape:escape,unescape:unescape,Infinity:1/0,NaN:NaN,isFinite:isFinite,isNaN:isNaN,parseFloat:parseFloat,parseInt:parseInt,Object:Object,Function:Function,Boolean:Boolean,Error:Error,EvalError:EvalError,RangeError:RangeError,ReferenceError:ReferenceError,SyntaxError:SyntaxError,TypeError:TypeError,URIError:URIError,Number:Number,Math:Math,undefined:void 0,Date:Date,String:String,RegExp:RegExp,Array:Array,JSON:JSON,Promise:Promise,Symbol:Symbol,Set:Set,Map:Map};Object.keys(e).forEach((function(n){return t.__context__.const(n,e[n])}))}},{key:"execute",value:function(t){return"string"==typeof t&&(t=JSON.parse(t)),this.walk(t,this.__context__)}},{key:"inject",value:function(t){var e=this;t&&Object.keys(t).forEach((function(n){return e.__context__.var(n,t[n])}))}},{key:"getRootScope",value:function(){return this.__context__}},{key:"runInScope",value:function(t,e){if(t instanceof u.default)return"string"==typeof e&&(e=JSON.parse(e)),this.walk(e,t);throw new Error("scope must be instance of Scope")}},{key:"getVariable",value:function(t){return this.__context__.__get__(t)}},{key:"reset",value:function(){var t=this,e=this.__context__.__get__("this");this.__context__=new u.default("root",null,[]),this.__callstack__=[],this.__context__.const("this",e),this.__inject_vars__&&Object.keys(this.__inject_vars__).forEach((function(e){return t.__context__.var(e,t.__inject_vars__&&t.__inject_vars__[e])})),this.___inject_global_variable__()}}]),i}(a("./src/ast_map.ts").default);i.default=l},"./src/scope.ts":function(n,r,i){Object.defineProperty(r,"__esModule",{value:!0});var a=i("./src/constant_table.ts");r.default=function(){function n(t,r,i){return e(this,n),this.__type__="block",this.__variables__=new Map,this.__parent__=null,this.__function_parent__=null,this.__children__=[],"root"===t?(this.__type__=t,this.__variables__=new Map,this.__parent__=r,this):this.__create_child_scope__(t,r,i)}return o(n,[{key:"__create_child_scope__",value:function(t,e,n){var r=Object.create(e||null);return r.__type__=t,r.__variables__=new Map,r.__parent__=e,r.__function_parent__=null,r.__children__=n||[],r}},{key:"__add_children__",value:function(e){var n;e&&(Array.isArray(e)?(n=this.__children__).push.apply(n,t(e)):this.__children__.push(e))}},{key:"__has_variable_in_chain__",value:function(t){return void 0!==this[t]}},{key:"__has_variable__",value:function(t){return this.__variables__.has(t)}},{key:"__get_dec_type__",value:function(t){return this[t].decType}},{key:"__get__",value:function(t){var e=this[t];if(e)return e.value;throw new ReferenceError(t+" is not defined")}},{key:"__set__",value:function(t,e){var n=this[t];if(n){if("const"===n.decType)throw new TypeError("Assignment to constant variable.");return n.value=e,n.value}throw new ReferenceError(t+" is not defined")}},{key:"__remove__",value:function(t){return!!this[t]&&delete this[t]&&this.__variables__.delete(t)}},{key:"var",value:function(t,e,n,r){this.__function_declaration__("var",t,e,n,r)}},{key:"function",value:function(t,e,n,r){this.__function_declaration__("function",t,e,n,r)}},{key:"let",value:function(t,e,n,r){this.__block_declaration__("let",t,e,n,r)}},{key:"const",value:function(t,e,n){this.__block_declaration__("const",t,e,n)}},{key:"__find_parent_function_scope__",value:function(t){if(t){var e=t.__parent__?t.__parent__.__type__:null;return"function"===e||"root"===e?t.__parent__||null:t.__find_parent_function_scope__(t.__parent__)}return null}},{key:"__block_declaration__",value:function(t,e,n,r,i){if(this.__variables__.has(e))throw new SyntaxError("Uncaught SyntaxError: Identifier '"+e+"' has already been declared");var o={decType:t,value:n===a.default.NON_EXISTENT_INIT?void 0:n};this.__variables__.set(e,o);var u=this,l=function(t){var n=u[e];return n.value=t,u.__variables__.set(e,n),i&&"function"==typeof i&&i(),n};return"const"===t&&(l=function(){throw new TypeError("Assignment to constant variable")}),Object.defineProperty(this,e,{configurable:!0,enumerable:!0,get:function(){return r&&"function"==typeof r&&r(),u.__variables__.get(e)},set:l}),o}},{key:"__function_declaration__",value:function(t,e,n,r,i){var o=this.__variables__.get(e);if(o){var u=o.decType;if("let"===u||"const"===u)throw SyntaxError("Uncaught SyntaxError: Identifier '"+e+"' has already been declared");return n!==a.default.NON_EXISTENT_INIT&&(o.decType=t,o.value=n),o}if("function"===this.__type__||"root"===this.__type__){var l={decType:t,value:n===a.default.NON_EXISTENT_INIT?void 0:n};this.__variables__.set(e,l);var _=this;return Object.defineProperty(this,e,{configurable:!0,enumerable:!0,get:function(){return r&&"function"==typeof r&&r(),_.__variables__.get(e)},set:function(t){var n=_[e];return n.value=t,_.__variables__.set(e,n),i&&"function"==typeof i&&i(),n}}),l}if(this.__function_parent__||(this.__function_parent__=this.__find_parent_function_scope__(this)),this.__function_parent__){var c=this.__function_parent__.__function_declaration__(t,e,n,r,i);if(c)return this.__variables__.set(e,c),c;throw new Error("执行器内部错误，上层function作用域返回一个空的变量")}throw new Error("执行器内部错误，无法找到一个合适的作用域声明"+t+"类型的变量")}}]),n}()}})},"object"===("undefined"==typeof exports?"undefined":u(exports))&&"object"===("undefined"==typeof module?"undefined":u(module))?module.exports=a():"function"==typeof define&&define.amd?define([],a):"object"===("undefined"==typeof exports?"undefined":u(exports))?exports.jsvm=a():i.jsvm=a()}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/jsvm-with-confusion/jsvm.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/store/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.Store=exports.ACTIONS=exports.MUTATIONS=exports.storeKey=void 0;var t=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),e=require("../event/index"),n=exports.storeKey="__caster_vuex",r=exports.MUTATIONS="mutations",i=exports.ACTIONS="actions";exports.Store=function(){function o(){var t=this;(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,o),this.state={},this.commit=function(e){for(var n,i=arguments.length,o=Array(i>1?i-1:0),s=1;s<i;s++)o[s-1]=arguments[s];o.unshift(t.state),t[r]&&(n=t[r]).emit.apply(n,[e].concat(o))},this.dispatch=function(e){for(var n,r=arguments.length,o=Array(r>1?r-1:0),s=1;s<r;s++)o[s-1]=arguments[s];return o.unshift(t),Promise.all(t[i]?(n=t[i]).emit.apply(n,[e].concat(o)):[])}}return t(o,[{key:"_reg",value:function(t,r,i){var o=this;if(t){this[r]||(this[r]=new e.Event);var s={};if(i){var a=n+r;i[a]=i[a]||{},s=i[a]}Object.keys(t).forEach((function(e){var n=t[e];s[e]&&o[r].off(e,s[e]),s[e]=n,o[r].on(e,n)}))}}},{key:"_unReg",value:function(t,r){var i=this;this[t]||(this[t]=new e.Event);var o={};if(r){var s=n+t;o=r[s]||{},r[s]=null}Object.keys(o).forEach((function(e){i[t].off(e,o[e])}))}},{key:"register",value:function(t,e){t&&(e&&(e[n]=this),this._reg(t[r],r,e),this._reg(t[i],i,e),Object.assign(this.state,t.state))}},{key:"clean",value:function(t){this._unReg(r,t),this._unReg(i,t)}}]),o}()}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/store/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/utils/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.TPL="$$tpl",exports.SCOPE="$$context",exports.V_DOM="$$vdom",exports.STORE="$store",exports.PAGE="$page",exports.WXSS="$$style",exports.COMP_INDEX="$$comp_idx";var e=exports.CACHE_OPTION=void 0;(e||(exports.CACHE_OPTION=e={})).NEVER="never";var t=exports.ErrorTypes=void 0;!function(e){e.request="request",e.context="context",e.evaldata="evaldata",e.callback="callback",e.unknow="unknow"}(t||(exports.ErrorTypes=t={}))}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/utils/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.evalData=void 0;var e=require("../index"),t=require("./constants");exports.evalData=function(o,r,n){var s=o.jscode,a=o.json,c=o.dom,i=o.style;return(0,e.injectIntoScope)(r,a),c&&n&&(n[t.TPL]=c),s&&(0,e.getVm)().runInScope(r,s),i&&(n[t.WXSS]=i),r}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/wxss-inline/attribute.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.attrCompile=void 0;var t=require("./util"),e=/[-[\]{}()*+?.,\\^$|#\s]/g,n={__proto__:null,equals:function(e,n){var r=n.name,u=n.value;return function(n){return(0,t.getAttributeValue)(n,r)===u&&e(n)}},hyphen:function(e,n){var r=n.name,u=n.value,a=u.length;return function(n){var i=(0,t.getAttributeValue)(n,r);return null!=i&&i.substr(0,a)===u&&(i.length===a||"-"===i.charAt(a))&&e(n)}},element:function(n,r){var u=r.name,a=r.value;if(/\s/.test(a))return t.falseFunc;var i="(?:^|\\s)"+(a=a.replace(e,"\\$&"))+"(?:$|\\s)",l=r.ignoreCase?"i":"",o=new RegExp(i,l);return function(e){var r=(0,t.getAttributeValue)(e,u);return null!=r&&o.test(r)&&n(e)}},exists:function(e,n){var r=n.name;return function(n){return(0,t.hasAttrib)(n,r)&&e(n)}},start:function(e,n){var r=n.name,u=n.value,a=u.length;return 0===a?t.falseFunc:function(n){var i=(0,t.getAttributeValue)(n,r);return null!=i&&i.substr(0,a)===u&&e(n)}},end:function(e,n){var r=n.name,u=n.value,a=-u.length;return 0===a?t.falseFunc:function(n){var i=(0,t.getAttributeValue)(n,r);return null!=i&&i.substr(a)===u&&e(n)}},any:function(e,n){var r=n.name,u=n.value;return""===u?t.falseFunc:function(n){var a=(0,t.getAttributeValue)(n,r);return null!=a&&a.indexOf(u)>=0&&e(n)}},not:function(e,n){var r=n.name,u=n.value;return""===u?function(n){return!!(0,t.getAttributeValue)(n,r)&&e(n)}:function(n){return(0,t.getAttributeValue)(n,r)!==u&&e(n)}}};exports.attrCompile={compile:function(t,e){if(e.ignoreCase||"not"===e.action)throw SyntaxError("Unsupported attribute selector");return n[e.action](t,e)},rules:n}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/wxss-inline/attribute.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/wxss-inline/compile.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.compileRules=function(r){return r.forEach((function(r){r.query=r.query||r.selector.reduce((function(r,t){return r===u.falseFunc?r:e.RuleMatch[t.type]?e.RuleMatch[t.type](r,t):u.falseFunc}),u.trueFunc)})),r};var e=require("./general"),u=require("./util")}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/wxss-inline/compile.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/wxss-inline/general.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.RuleMatch=void 0;var n=require("./util"),t=require("./attribute");exports.RuleMatch={__proto__:null,attribute:t.attrCompile.compile,pseudo:function(){return function(){return!1}},tag:function(t,r){var e=r.name;return function(r){return(0,n.getName)(r)===e&&t(r)}},descendant:function(t){return function(r){for(var e=!1;!e&&(r=(0,n.getParent)(r));)e=t(r);return e}},parent:function(t){function r(r){return(0,n.isTag)(r)&&t(r)}return function(t){return(0,n.getChildren)(t).some(r)}},child:function(t){return function(r){var e=(0,n.getParent)(r);return!!e&&t(e)}},sibling:function(t){return function(r){for(var e=(0,n.getSiblings)(r),u=0;u<e.length;u++)if((0,n.isTag)(e[u])){if(e[u]===r)break;if(t(e[u]))return!0}return!1}},adjacent:function(t){return function(r){for(var e,u=(0,n.getSiblings)(r),i=0;i<u.length;i++)if((0,n.isTag)(u[i])){if(u[i]===r)break;e=u[i]}return!!e&&t(e)}},universal:function(n){return n}}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/wxss-inline/general.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/wxss-inline/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};exports.inlineWxss=function(r,o){return(r=(0,e.compileRules)(r)).forEach((function(e){!function r(o){o.forEach((function(o){if("string"!=typeof o){if(o&&o.attr&&o.attr.style&&"object"==t(o.attr.style)){var n=Object.keys(o.attr.style).map((function(t){return t+":"+o.attr.style[t]}));o.attr.style=n.join(";")}e.query&&e.query(o)&&(o.attr.style=e.cssText+(o.attr.style||"")),o.children&&o.children.length>0&&r(o.children)}}))}(o)})),o};var e=require("./compile")}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/wxss-inline/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/scripts/jsvm/wxss-inline/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getSiblings=function(e){var n=r(e);return n?t(n):[e]},exports.getAttributeValue=function(t,r){return t.attr&&t.attr[r]},exports.hasAttrib=function(t,r){return!!t.attr&&!!t.attr[r]},exports.getName=function(t){return t.tag.replace(/^wx-/,"")},exports.isTag=function(t){return"string"!=typeof t},exports.trueFunc=function(){return!0},exports.falseFunc=function(){return!1};var t=exports.getChildren=function(t){return t.children},r=exports.getParent=function(t){return t.parent}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/scripts/jsvm/wxss-inline/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/sub-package/components/ocr/_behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(){return Behavior({data:{width:1,height:1,fps:0,memory:0,cpu:0},lifetimes:{ready:function(){this.onReady()}},methods:{onReady:function(){var t=this;this.createSelectorQuery().select(".webgl").node().exec((function(e){t.canvas=e[0].node;var i=wx.getSystemInfoSync(),n=i.pixelRatio;!function(e,i){t.canvas.width=e*n/2,t.canvas.height=i*n/2,t.setData({width:e,height:i})}(i.windowWidth,i.windowHeight),t.initVK()}))},onUnload:function(){this._texture&&(this._texture.dispose(),this._texture=null),this.renderer&&(this.renderer.dispose(),this.renderer=null),this.scene&&(this.scene.dispose(),this.scene=null),this.camera&&(this.camera=null),this.model&&(this.model=null),this._insertModel&&(this._insertModel=null),this._insertModels&&(this._insertModels=null),this.planeBox&&(this.planeBox=null),this.mixers&&(this.mixers.forEach((function(t){return t.uncacheRoot(t.getRoot())})),this.mixers=null),this.clock&&(this.clock=null),this.THREE&&(this.THREE=null),this._tempTexture&&this._tempTexture.gl&&(this._tempTexture.gl.deleteTexture(this._tempTexture),this._tempTexture=null),this._fb&&this._fb.gl&&(this._fb.gl.deleteFramebuffer(this._fb),this._fb=null),this._program&&this._program.gl&&(this._program.gl.deleteProgram(this._program),this._program=null),this.canvas&&(this.canvas=null),this.gl&&(this.gl=null),this.session&&(this.session=null),this.textContentList&&(this.textContentList=[])},initVK:function(){var t=this;this.initTHREE(),this.init&&this.init();var e=this.session=wx.createVKSession({track:{plane:{mode:3},OCR:{mode:1}},version:"v1",gl:this.gl});e.start((function(i){if(i)return console.error("VK error: ",i);var n=t.canvas,s=function(e,i,n){t.canvas.width=e*n/2,t.canvas.height=i*n/2,t.setData({width:e,height:i})};e.on("resize",(function(){var t=wx.getSystemInfoSync();s(t.windowWidth,.8*t.windowHeight,t.pixelRatio)})),e.on("updateAnchors",(function(e){t.data.textContentList=[],t.data.textContentList=t.data.textContentList.concat(e.map((function(t){return{text:t.text}}))),t.setData({textContentList:t.data.textContentList})}));e.requestAnimationFrame((function i(s){var r=e.getVKFrame(n.width,n.height);r&&t.render(r),e.requestAnimationFrame(i)}))}))},initTHREE:function(){var i=this.THREE=(0,t.createScopedThreejs)(this.canvas);(0,e.registerGLTFLoader)(i),this.camera=new i.Camera;var n=this.scene=new i.Scene,s=new i.HemisphereLight(16777215,4473924);s.position.set(0,.2,0),n.add(s);var r=new i.DirectionalLight(16777215);r.position.set(0,.2,.1),n.add(r);var a=this.renderer=new i.WebGLRenderer({antialias:!0,alpha:!0});a.gammaOutput=!0,a.gammaFactor=2.2}}})};var t=require("./threejs-miniprogram/index"),e=require("./loaders/_gltf-loader");wx.getSystemInfoSync()}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/sub-package/components/ocr/_behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/sub-package/components/ocr/_yuvBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Behavior({methods:{initShader:function(){var e=this.gl=this.renderer.getContext(),r=e.getParameter(e.CURRENT_PROGRAM),t=e.createShader(e.VERTEX_SHADER);e.shaderSource(t,"\n      attribute vec2 a_position;\n      attribute vec2 a_texCoord;\n      uniform mat3 displayTransform;\n      varying vec2 v_texCoord;\n      void main() {\n        vec3 p = displayTransform * vec3(a_position, 0);\n        gl_Position = vec4(p, 1);\n        v_texCoord = a_texCoord;\n      }\n    "),e.compileShader(t);var a=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(a,"\n      precision highp float;\n\n      uniform sampler2D y_texture;\n      uniform sampler2D uv_texture;\n      varying vec2 v_texCoord;\n      void main() {\n        vec4 y_color = texture2D(y_texture, v_texCoord);\n        vec4 uv_color = texture2D(uv_texture, v_texCoord);\n\n        float Y, U, V;\n        float R ,G, B;\n        Y = y_color.r;\n        U = uv_color.r - 0.5;\n        V = uv_color.a - 0.5;\n        \n        R = Y + 1.402 * V;\n        G = Y - 0.344 * U - 0.714 * V;\n        B = Y + 1.772 * U;\n        \n        gl_FragColor = vec4(R, G, B, 1.0);\n      }\n    "),e.compileShader(a);var i=this._program=e.createProgram();this._program.gl=e,e.attachShader(i,t),e.attachShader(i,a),e.deleteShader(t),e.deleteShader(a),e.linkProgram(i),e.useProgram(i);var o=e.getUniformLocation(i,"y_texture");e.uniform1i(o,5);var n=e.getUniformLocation(i,"uv_texture");e.uniform1i(n,6),this._dt=e.getUniformLocation(i,"displayTransform"),e.useProgram(r)},initVAO:function(){var e=this.renderer.getContext(),r=e.getExtension("OES_vertex_array_object");this.ext=r;var t=e.getParameter(e.VERTEX_ARRAY_BINDING),a=r.createVertexArrayOES();r.bindVertexArrayOES(a);var i=e.getAttribLocation(this._program,"a_position"),o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,-1,1,1,-1,-1,-1]),e.STATIC_DRAW),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(i),a.posBuffer=o;var n=e.getAttribLocation(this._program,"a_texCoord"),_=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,new Float32Array([1,1,0,1,1,0,0,0]),e.STATIC_DRAW),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(n),a.texcoordBuffer=_,r.bindVertexArrayOES(t),this._vao=a},initGL:function(){this.initShader(),this.initVAO()},renderGL:function(e){var r=this.renderer.getContext();r.disable(r.DEPTH_TEST);var t=e.getCameraTexture(r,"yuv"),a=t.yTexture,i=t.uvTexture,o=e.getDisplayTransform();if(a&&i){var n=r.getParameter(r.CURRENT_PROGRAM),_=r.getParameter(r.ACTIVE_TEXTURE),u=r.getParameter(r.VERTEX_ARRAY_BINDING);r.useProgram(this._program),this.ext.bindVertexArrayOES(this._vao),r.uniformMatrix3fv(this._dt,!1,o),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.activeTexture(r.TEXTURE0+5);var v=r.getParameter(r.TEXTURE_BINDING_2D);r.bindTexture(r.TEXTURE_2D,a),r.activeTexture(r.TEXTURE0+6);var T=r.getParameter(r.TEXTURE_BINDING_2D);r.bindTexture(r.TEXTURE_2D,i),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindTexture(r.TEXTURE_2D,T),r.activeTexture(r.TEXTURE0+5),r.bindTexture(r.TEXTURE_2D,v),r.useProgram(n),r.activeTexture(_),this.ext.bindVertexArrayOES(u)}}}});exports.default=e}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/sub-package/components/ocr/_yuvBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/sub-package/components/ocr/loaders/_gltf-clone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e,n){var s={animations:e.animations,scene:e.scene.clone(!0)},r={};e.scene.traverse((function(e){e.isSkinnedMesh&&(r[e.name]=e)}));var o={},t={};for(var a in s.scene.traverse((function(e){e.isBone&&(o[e.name]=e),e.isSkinnedMesh&&(t[e.name]=e)})),r){for(var i=r[a].skeleton,c=t[a],u=[],v=0;v<i.bones.length;++v){var f=o[i.bones[v].name];u.push(f)}c.bind(new n.Skeleton(u,i.boneInverses),c.matrixWorld)}return s}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/sub-package/components/ocr/loaders/_gltf-clone.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/sub-package/components/ocr/loaders/_gltf-loader.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.registerGLTFLoader=function(t){t.GLTFLoader=function(){function r(){this.manager=t.DefaultLoadingManager,this.dracoLoader=null,this.ddsLoader=null}function a(){var e={};return{get:function(t){return e[t]},add:function(t,r){e[t]=r},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function n(e){if(!e)throw new Error("THREE.GLTFLoader: Attempting to load .dds texture without importing THREE.DDSLoader");this.name=y.MSFT_TEXTURE_DDS,this.ddsLoader=e}function s(e){this.name=y.KHR_LIGHTS_PUNCTUAL;var t=e.extensions&&e.extensions[y.KHR_LIGHTS_PUNCTUAL]||{};this.lightDefs=t.lights||[]}function i(){this.name=y.KHR_MATERIALS_UNLIT}function o(e){this.name=y.KHR_BINARY_GLTF,this.content=null,this.body=null;var r=new DataView(e,0,L);if(this.header={magic:t.LoaderUtils.decodeText(new Uint8Array(e.slice(0,4))),version:r.getUint32(4,!0),length:r.getUint32(8,!0)},this.header.magic!==R)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected. Use LegacyGLTFLoader instead.");for(var a=new DataView(e,L),n=0;n<a.byteLength;){var s=a.getUint32(n,!0);n+=4;var i=a.getUint32(n,!0);if(n+=4,i===_.JSON){var o=new Uint8Array(e,L+n,s);this.content=t.LoaderUtils.decodeText(o)}else if(i===_.BIN){var l=L+n;this.body=e.slice(l,l+s)}n+=s}if(null===this.content)throw new Error("THREE.GLTFLoader: JSON content not found.")}function l(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t}function p(){this.name=y.KHR_TEXTURE_TRANSFORM}function u(){return{name:y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS,specularGlossinessParams:["color","map","lightMap","lightMapIntensity","aoMap","aoMapIntensity","emissive","emissiveIntensity","emissiveMap","bumpMap","bumpScale","normalMap","displacementMap","displacementScale","displacementBias","specularMap","specular","glossinessMap","glossiness","alphaMap","envMap","envMapIntensity","refractionRatio"],getMaterialType:function(){return t.ShaderMaterial},extendParams:function(e,r,a){var n=r.extensions[this.name],s=t.ShaderLib.standard,i=t.UniformsUtils.clone(s.uniforms),o=["#ifdef USE_SPECULARMAP","\tuniform sampler2D specularMap;","#endif"].join("\n"),l=["#ifdef USE_GLOSSINESSMAP","\tuniform sampler2D glossinessMap;","#endif"].join("\n"),p=["vec3 specularFactor = specular;","#ifdef USE_SPECULARMAP","\tvec4 texelSpecular = texture2D( specularMap, vUv );","\ttexelSpecular = sRGBToLinear( texelSpecular );","\t// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture","\tspecularFactor *= texelSpecular.rgb;","#endif"].join("\n"),u=["float glossinessFactor = glossiness;","#ifdef USE_GLOSSINESSMAP","\tvec4 texelGlossiness = texture2D( glossinessMap, vUv );","\t// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture","\tglossinessFactor *= texelGlossiness.a;","#endif"].join("\n"),c=["PhysicalMaterial material;","material.diffuseColor = diffuseColor.rgb;","material.specularRoughness = clamp( 1.0 - glossinessFactor, 0.04, 1.0 );","material.specularColor = specularFactor.rgb;"].join("\n"),d=s.fragmentShader.replace("uniform float roughness;","uniform vec3 specular;").replace("uniform float metalness;","uniform float glossiness;").replace("#include <roughnessmap_pars_fragment>",o).replace("#include <metalnessmap_pars_fragment>",l).replace("#include <roughnessmap_fragment>",p).replace("#include <metalnessmap_fragment>",u).replace("#include <lights_physical_fragment>",c);delete i.roughness,delete i.metalness,delete i.roughnessMap,delete i.metalnessMap,i.specular={value:(new t.Color).setHex(1118481)},i.glossiness={value:.5},i.specularMap={value:null},i.glossinessMap={value:null},e.vertexShader=s.vertexShader,e.fragmentShader=d,e.uniforms=i,e.defines={STANDARD:""},e.color=new t.Color(1,1,1),e.opacity=1;var h=[];if(Array.isArray(n.diffuseFactor)){var f=n.diffuseFactor;e.color.fromArray(f),e.opacity=f[3]}if(void 0!==n.diffuseTexture&&h.push(a.assignTexture(e,"map",n.diffuseTexture)),e.emissive=new t.Color(0,0,0),e.glossiness=void 0!==n.glossinessFactor?n.glossinessFactor:1,e.specular=new t.Color(1,1,1),Array.isArray(n.specularFactor)&&e.specular.fromArray(n.specularFactor),void 0!==n.specularGlossinessTexture){var m=n.specularGlossinessTexture;h.push(a.assignTexture(e,"glossinessMap",m)),h.push(a.assignTexture(e,"specularMap",m))}return Promise.all(h)},createMaterial:function(e){var r=new t.ShaderMaterial({defines:e.defines,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:e.uniforms,fog:!0,lights:!0,opacity:e.opacity,transparent:e.transparent});return r.isGLTFSpecularGlossinessMaterial=!0,r.color=e.color,r.map=void 0===e.map?null:e.map,r.lightMap=null,r.lightMapIntensity=1,r.aoMap=void 0===e.aoMap?null:e.aoMap,r.aoMapIntensity=1,r.emissive=e.emissive,r.emissiveIntensity=1,r.emissiveMap=void 0===e.emissiveMap?null:e.emissiveMap,r.bumpMap=void 0===e.bumpMap?null:e.bumpMap,r.bumpScale=1,r.normalMap=void 0===e.normalMap?null:e.normalMap,e.normalScale&&(r.normalScale=e.normalScale),r.displacementMap=null,r.displacementScale=1,r.displacementBias=0,r.specularMap=void 0===e.specularMap?null:e.specularMap,r.specular=e.specular,r.glossinessMap=void 0===e.glossinessMap?null:e.glossinessMap,r.glossiness=e.glossiness,r.alphaMap=null,r.envMap=void 0===e.envMap?null:e.envMap,r.envMapIntensity=1,r.refractionRatio=.98,r.extensions.derivatives=!0,r},cloneMaterial:function(e){var t=e.clone();t.isGLTFSpecularGlossinessMaterial=!0;for(var r=this.specularGlossinessParams,a=0,n=r.length;a<n;a++){var s=e[r[a]];t[r[a]]=s&&s.isColor?s.clone():s}return t},refreshUniforms:function(e,t,r,a,n){if(!0===n.isGLTFSpecularGlossinessMaterial){var s,i=n.uniforms,o=n.defines;i.opacity.value=n.opacity,i.diffuse.value.copy(n.color),i.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),i.map.value=n.map,i.specularMap.value=n.specularMap,i.alphaMap.value=n.alphaMap,i.lightMap.value=n.lightMap,i.lightMapIntensity.value=n.lightMapIntensity,i.aoMap.value=n.aoMap,i.aoMapIntensity.value=n.aoMapIntensity,n.map?s=n.map:n.specularMap?s=n.specularMap:n.displacementMap?s=n.displacementMap:n.normalMap?s=n.normalMap:n.bumpMap?s=n.bumpMap:n.glossinessMap?s=n.glossinessMap:n.alphaMap?s=n.alphaMap:n.emissiveMap&&(s=n.emissiveMap),void 0!==s&&(s.isWebGLRenderTarget&&(s=s.texture),!0===s.matrixAutoUpdate&&s.updateMatrix(),i.uvTransform.value.copy(s.matrix)),n.envMap&&(i.envMap.value=n.envMap,i.envMapIntensity.value=n.envMapIntensity,i.flipEnvMap.value=n.envMap.isCubeTexture?-1:1,i.reflectivity.value=n.reflectivity,i.refractionRatio.value=n.refractionRatio,i.maxMipLevel.value=e.properties.get(n.envMap).__maxMipLevel),i.specular.value.copy(n.specular),i.glossiness.value=n.glossiness,i.glossinessMap.value=n.glossinessMap,i.emissiveMap.value=n.emissiveMap,i.bumpMap.value=n.bumpMap,i.normalMap.value=n.normalMap,i.displacementMap.value=n.displacementMap,i.displacementScale.value=n.displacementScale,i.displacementBias.value=n.displacementBias,null!==i.glossinessMap.value&&void 0===o.USE_GLOSSINESSMAP&&(o.USE_GLOSSINESSMAP="",o.USE_ROUGHNESSMAP=""),null===i.glossinessMap.value&&void 0!==o.USE_GLOSSINESSMAP&&(delete o.USE_GLOSSINESSMAP,delete o.USE_ROUGHNESSMAP)}}}}function c(e,r,a,n){t.Interpolant.call(this,e,r,a,n)}function d(e,t){return"string"!=typeof e||""===e?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}function h(e,t,r){for(var a in r.extensions)void 0===e[a]&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[a]=r.extensions[a])}function f(t,r){void 0!==r.extras&&("object"===e(r.extras)?Object.assign(t.userData,r.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+r.extras))}function m(e,t){if(e.updateMorphTargets(),void 0!==t.weights)for(var r=0,a=t.weights.length;r<a;r++)e.morphTargetInfluences[r]=t.weights[r];if(t.extras&&Array.isArray(t.extras.targetNames)){var n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(r=0,a=n.length;r<a;r++)e.morphTargetDictionary[n[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v(e){var t=e.extensions&&e.extensions[y.KHR_DRACO_MESH_COMPRESSION];return t?"draco:"+t.bufferView+":"+t.indices+":"+g(t.attributes):e.indices+":"+g(e.attributes)+":"+e.mode}function g(e){for(var t="",r=Object.keys(e).sort(),a=0,n=r.length;a<n;a++)t+=r[a]+":"+e[r[a]]+";";return t}function M(e){if(e.isInterleavedBufferAttribute){for(var r=e.count,a=e.itemSize,n=e.array.slice(0,r*a),s=0,i=0;s<r;++s)n[i++]=e.getX(s),a>=2&&(n[i++]=e.getY(s)),a>=3&&(n[i++]=e.getZ(s)),a>=4&&(n[i++]=e.getW(s));return new t.BufferAttribute(n,a,e.normalized)}return e.clone()}function S(e,r,n){this.json=e||{},this.extensions=r||{},this.options=n||{},this.cache=new a,this.primitiveCache={},this.textureLoader=new t.TextureLoader(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.fileLoader=new t.FileLoader(this.options.manager),this.fileLoader.setResponseType("arraybuffer")}function T(e,t,r){var a=t.attributes,n=[];for(var s in a){var i=N[s]||s.toLowerCase();i in e.attributes||n.push(function(t,a){return r.getDependency("accessor",t).then((function(t){e.addAttribute(a,t)}))}(a[s],i))}if(void 0!==t.indices&&!e.index){var o=r.getDependency("accessor",t.indices).then((function(t){e.setIndex(t)}));n.push(o)}return f(e,t),Promise.all(n).then((function(){return void 0!==t.targets?function(e,t,r){for(var a=!1,n=!1,s=0,i=t.length;s<i;s++){if(void 0!==(p=t[s]).POSITION&&(a=!0),void 0!==p.NORMAL&&(n=!0),a&&n)break}if(!a&&!n)return Promise.resolve(e);var o=[],l=[];for(s=0,i=t.length;s<i;s++){var p=t[s];if(a){var u=void 0!==p.POSITION?r.getDependency("accessor",p.POSITION):e.attributes.position;o.push(u)}if(n){u=void 0!==p.NORMAL?r.getDependency("accessor",p.NORMAL):e.attributes.normal;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(l)]).then((function(r){for(var s=r[0],i=r[1],o=0,l=s.length;o<l;o++)e.attributes.position!==s[o]&&(s[o]=M(s[o]));for(o=0,l=i.length;o<l;o++)e.attributes.normal!==i[o]&&(i[o]=M(i[o]));for(o=0,l=t.length;o<l;o++){var p=t[o],u="morphTarget"+o;if(a&&void 0!==p.POSITION){var c=s[o];c.name=u;for(var d=e.attributes.position,h=0,f=c.count;h<f;h++)c.setXYZ(h,c.getX(h)+d.getX(h),c.getY(h)+d.getY(h),c.getZ(h)+d.getZ(h))}if(n&&void 0!==p.NORMAL){var m=i[o];m.name=u;var v=e.attributes.normal;for(h=0,f=m.count;h<f;h++)m.setXYZ(h,m.getX(h)+v.getX(h),m.getY(h)+v.getY(h),m.getZ(h)+v.getZ(h))}}return a&&(e.morphAttributes.position=s),n&&(e.morphAttributes.normal=i),e}))}(e,t.targets,r):e}))}r.prototype={constructor:r,crossOrigin:"anonymous",load:function(e,r){var a,n=this;a=void 0!==this.resourcePath?this.resourcePath:void 0!==this.path?this.path:t.LoaderUtils.extractUrlBase(e),n.manager.itemStart(e);var s=function(t){console.error(t),n.manager.itemError(e),n.manager.itemEnd(e)},i=new t.FileLoader(n.manager);i.setPath(this.path),i.setResponseType("arraybuffer"),i.load(e,(function(t){try{n.parse(t,a,(function(t){r(t),n.manager.itemEnd(e)}),s)}catch(t){s(t)}}),null,s)},parse:function(e,r,a,c){var d,h={};if("string"==typeof e)d=e;else if(t.LoaderUtils.decodeText(new Uint8Array(e,0,4))===R){try{h[y.KHR_BINARY_GLTF]=new o(e)}catch(e){return void(c&&c(e))}d=h[y.KHR_BINARY_GLTF].content}else d=t.LoaderUtils.decodeText(new Uint8Array(e));var f=JSON.parse(d);if(void 0===f.asset||f.asset.version[0]<2)c&&c(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported. Use LegacyGLTFLoader instead."));else{if(f.extensionsUsed)for(var m=0;m<f.extensionsUsed.length;++m){var v=f.extensionsUsed[m],g=f.extensionsRequired||[];switch(v){case y.KHR_LIGHTS_PUNCTUAL:h[v]=new s(f);break;case y.KHR_MATERIALS_UNLIT:h[v]=new i;break;case y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:h[v]=new u;break;case y.KHR_DRACO_MESH_COMPRESSION:h[v]=new l(f,this.dracoLoader);break;case y.MSFT_TEXTURE_DDS:h[y.MSFT_TEXTURE_DDS]=new n(this.ddsLoader);break;case y.KHR_TEXTURE_TRANSFORM:h[y.KHR_TEXTURE_TRANSFORM]=new p;break;default:g.indexOf(v)>=0&&console.warn('THREE.GLTFLoader: Unknown extension "'+v+'".')}}new S(f,h,{path:r||this.resourcePath||"",crossOrigin:this.crossOrigin,manager:this.manager}).parse(a,c)}}};var y={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:"KHR_materials_pbrSpecularGlossiness",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",MSFT_TEXTURE_DDS:"MSFT_texture_dds"};s.prototype.loadLight=function(e){var r,a=this.lightDefs[e],n=new t.Color(16777215);void 0!==a.color&&n.fromArray(a.color);var s=void 0!==a.range?a.range:0;switch(a.type){case"directional":(r=new t.DirectionalLight(n)).target.position.set(0,0,-1),r.add(r.target);break;case"point":(r=new t.PointLight(n)).distance=s;break;case"spot":(r=new t.SpotLight(n)).distance=s,a.spot=a.spot||{},a.spot.innerConeAngle=void 0!==a.spot.innerConeAngle?a.spot.innerConeAngle:0,a.spot.outerConeAngle=void 0!==a.spot.outerConeAngle?a.spot.outerConeAngle:Math.PI/4,r.angle=a.spot.outerConeAngle,r.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,r.target.position.set(0,0,-1),r.add(r.target);break;default:throw new Error('THREE.GLTFLoader: Unexpected light type, "'+a.type+'".')}return r.position.set(0,0,0),r.decay=2,void 0!==a.intensity&&(r.intensity=a.intensity),r.name=a.name||"light_"+e,Promise.resolve(r)},i.prototype.getMaterialType=function(){return t.MeshBasicMaterial},i.prototype.extendParams=function(e,r,a){var n=[];e.color=new t.Color(1,1,1),e.opacity=1;var s=r.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){var i=s.baseColorFactor;e.color.fromArray(i),e.opacity=i[3]}void 0!==s.baseColorTexture&&n.push(a.assignTexture(e,"map",s.baseColorTexture))}return Promise.all(n)};var R="glTF",L=12,_={JSON:1313821514,BIN:5130562};l.prototype.decodePrimitive=function(e,t){var r=this.json,a=this.dracoLoader,n=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,i={},o={},l={};for(var p in s){var u=N[p]||p.toLowerCase();i[u]=s[p]}for(p in e.attributes){u=N[p]||p.toLowerCase();if(void 0!==s[p]){var c=r.accessors[e.attributes[p]],d=F[c.componentType];l[u]=d,o[u]=!0===c.normalized}}return t.getDependency("bufferView",n).then((function(e){return new Promise((function(t){a.decodeDracoFile(e,(function(e){for(var r in e.attributes){var a=e.attributes[r],n=o[r];void 0!==n&&(a.normalized=n)}t(e)}),i,l)}))}))},p.prototype.extendTexture=function(e,t){return e=e.clone(),void 0!==t.offset&&e.offset.fromArray(t.offset),void 0!==t.rotation&&(e.rotation=t.rotation),void 0!==t.scale&&e.repeat.fromArray(t.scale),void 0!==t.texCoord&&console.warn('THREE.GLTFLoader: Custom UV sets in "'+this.name+'" extension not yet supported.'),e.needsUpdate=!0,e},c.prototype=Object.create(t.Interpolant.prototype),c.prototype.constructor=c,c.prototype.copySampleValue_=function(e){for(var t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,n=e*a*3+a,s=0;s!==a;s++)t[s]=r[n+s];return t},c.prototype.beforeStart_=c.prototype.copySampleValue_,c.prototype.afterEnd_=c.prototype.copySampleValue_,c.prototype.interpolate_=function(e,t,r,a){for(var n=this.resultBuffer,s=this.sampleValues,i=this.valueSize,o=2*i,l=3*i,p=a-t,u=(r-t)/p,c=u*u,d=c*u,h=e*l,f=h-l,m=-2*d+3*c,v=d-c,g=1-m,M=v-c+u,S=0;S!==i;S++){var T=s[f+S+i],y=s[f+S+o]*p,R=s[h+S+i],L=s[h+S]*p;n[S]=g*T+M*y+m*R+v*L}return n};var E,A=0,b=1,x=2,w=3,I=4,P=5,U=6,F={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},C={9728:t.NearestFilter,9729:t.LinearFilter,9984:t.NearestMipmapNearestFilter,9985:t.LinearMipmapNearestFilter,9986:t.NearestMipmapLinearFilter,9987:t.LinearMipmapLinearFilter},G={33071:t.ClampToEdgeWrapping,33648:t.MirroredRepeatWrapping,10497:t.RepeatWrapping},O={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},N={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},D={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H={CUBICSPLINE:void 0,LINEAR:t.InterpolateLinear,STEP:t.InterpolateDiscrete},B="OPAQUE",k="MASK",K="BLEND",j={"image/png":t.RGBAFormat,"image/jpeg":t.RGBFormat};return S.prototype.parse=function(e,t){var r=this,a=this.json,n=this.extensions;this.cache.removeAll(),this.markDefs(),Promise.all([this.getDependencies("scene"),this.getDependencies("animation"),this.getDependencies("camera")]).then((function(t){var s={scene:t[0][a.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:a.asset,parser:r,userData:{}};h(n,s,a),f(s,a),e(s)})).catch(t)},S.prototype.markDefs=function(){for(var e=this.json.nodes||[],t=this.json.skins||[],r=this.json.meshes||[],a={},n={},s=0,i=t.length;s<i;s++)for(var o=t[s].joints,l=0,p=o.length;l<p;l++)e[o[l]].isBone=!0;for(var u=0,c=e.length;u<c;u++){var d=e[u];void 0!==d.mesh&&(void 0===a[d.mesh]&&(a[d.mesh]=n[d.mesh]=0),a[d.mesh]++,void 0!==d.skin&&(r[d.mesh].isSkinnedMesh=!0))}this.json.meshReferences=a,this.json.meshUses=n},S.prototype.getDependency=function(e,t){var r=e+":"+t,a=this.cache.get(r);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this.loadNode(t);break;case"mesh":a=this.loadMesh(t);break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this.loadBufferView(t);break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this.loadMaterial(t);break;case"texture":a=this.loadTexture(t);break;case"skin":a=this.loadSkin(t);break;case"animation":a=this.loadAnimation(t);break;case"camera":a=this.loadCamera(t);break;case"light":a=this.extensions[y.KHR_LIGHTS_PUNCTUAL].loadLight(t);break;default:throw new Error("Unknown type: "+e)}this.cache.add(r,a)}return a},S.prototype.getDependencies=function(e){var t=this.cache.get(e);if(!t){var r=this,a=this.json[e+("mesh"===e?"es":"s")]||[];t=Promise.all(a.map((function(t,a){return r.getDependency(e,a)}))),this.cache.add(e,t)}return t},S.prototype.loadBuffer=function(e){var t=this.json.buffers[e],r=this.fileLoader;if(t.type&&"arraybuffer"!==t.type)throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(void 0===t.uri&&0===e)return Promise.resolve(this.extensions[y.KHR_BINARY_GLTF].body);var a=this.options;return new Promise((function(e,n){r.load(d(t.uri,a.path),e,void 0,(function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))}))}))},S.prototype.loadBufferView=function(e){var t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then((function(e){var r=t.byteLength||0,a=t.byteOffset||0;return e.slice(a,a+r)}))},S.prototype.loadAccessor=function(e){var r=this,a=this.json,n=this.json.accessors[e];if(void 0===n.bufferView&&void 0===n.sparse)return Promise.resolve(null);var s=[];return void 0!==n.bufferView?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),void 0!==n.sparse&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then((function(e){var s,i,o=e[0],l=O[n.type],p=F[n.componentType],u=p.BYTES_PER_ELEMENT,c=u*l,d=n.byteOffset||0,h=void 0!==n.bufferView?a.bufferViews[n.bufferView].byteStride:void 0,f=!0===n.normalized;if(h&&h!==c){var m=Math.floor(d/h),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,g=r.cache.get(v);g||(s=new p(o,m*h,n.count*h/u),g=new t.InterleavedBuffer(s,h/u),r.cache.add(v,g)),i=new t.InterleavedBufferAttribute(g,l,d%h/u,f)}else s=null===o?new p(n.count*l):new p(o,d,n.count*l),i=new t.BufferAttribute(s,l,f);if(void 0!==n.sparse){var M=O.SCALAR,S=F[n.sparse.indices.componentType],T=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,R=new S(e[1],T,n.sparse.count*M),L=new p(e[2],y,n.sparse.count*l);null!==o&&i.setArray(i.array.slice());for(var _=0,E=R.length;_<E;_++){var A=R[_];if(i.setX(A,L[_*l]),l>=2&&i.setY(A,L[_*l+1]),l>=3&&i.setZ(A,L[_*l+2]),l>=4&&i.setW(A,L[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return i}))},S.prototype.loadTexture=function(e){var r,a=this,n=this.json,s=this.options,i=this.textureLoader,o=global.URL,l=n.textures[e],p=l.extensions||{},u=(r=p[y.MSFT_TEXTURE_DDS]?n.images[p[y.MSFT_TEXTURE_DDS].source]:n.images[l.source]).uri,c=!1;return void 0!==r.bufferView&&(u=a.getDependency("bufferView",r.bufferView).then((function(e){c=!0;var t=new global.Blob([e],{type:r.mimeType});return u=o.createObjectURL(t)}))),Promise.resolve(u).then((function(e){var r=t.Loader.Handlers.get(e);return r||(r=p[y.MSFT_TEXTURE_DDS]?a.extensions[y.MSFT_TEXTURE_DDS].ddsLoader:i),new Promise((function(t,a){r.load(d(e,s.path),t,void 0,a)}))})).then((function(e){!0===c&&o.revokeObjectURL(u),e.flipY=!1,void 0!==l.name&&(e.name=l.name),r.mimeType in j&&(e.format=j[r.mimeType]);var a=(n.samplers||{})[l.sampler]||{};return e.magFilter=C[a.magFilter]||t.LinearFilter,e.minFilter=C[a.minFilter]||t.LinearMipmapLinearFilter,e.wrapS=G[a.wrapS]||t.RepeatWrapping,e.wrapT=G[a.wrapT]||t.RepeatWrapping,e}))},S.prototype.assignTexture=function(e,r,a){var n=this;return this.getDependency("texture",a.index).then((function(s){if(!s.isCompressedTexture)switch(r){case"aoMap":case"emissiveMap":case"metalnessMap":case"normalMap":case"roughnessMap":s.format=t.RGBFormat}if(n.extensions[y.KHR_TEXTURE_TRANSFORM]){var i=void 0!==a.extensions?a.extensions[y.KHR_TEXTURE_TRANSFORM]:void 0;i&&(s=n.extensions[y.KHR_TEXTURE_TRANSFORM].extendTexture(s,i))}e[r]=s}))},S.prototype.assignFinalMaterial=function(e){var r=e.geometry,a=e.material,n=this.extensions,s=void 0!==r.attributes.tangent,i=void 0!==r.attributes.color,o=void 0===r.attributes.normal,l=!0===e.isSkinnedMesh,p=Object.keys(r.morphAttributes).length>0,u=p&&void 0!==r.morphAttributes.normal;if(e.isPoints){var c="PointsMaterial:"+a.uuid,d=this.cache.get(c);d||(d=new t.PointsMaterial,t.Material.prototype.copy.call(d,a),d.color.copy(a.color),d.map=a.map,d.lights=!1,d.sizeAttenuation=!1,this.cache.add(c,d)),a=d}else if(e.isLine){c="LineBasicMaterial:"+a.uuid;var h=this.cache.get(c);h||(h=new t.LineBasicMaterial,t.Material.prototype.copy.call(h,a),h.color.copy(a.color),h.lights=!1,this.cache.add(c,h)),a=h}if(s||i||o||l||p){c="ClonedMaterial:"+a.uuid+":";a.isGLTFSpecularGlossinessMaterial&&(c+="specular-glossiness:"),l&&(c+="skinning:"),s&&(c+="vertex-tangents:"),i&&(c+="vertex-colors:"),o&&(c+="flat-shading:"),p&&(c+="morph-targets:"),u&&(c+="morph-normals:");var f=this.cache.get(c);f||(f=a.isGLTFSpecularGlossinessMaterial?n[y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].cloneMaterial(a):a.clone(),l&&(f.skinning=!0),s&&(f.vertexTangents=!0),i&&(f.vertexColors=t.VertexColors),o&&(f.flatShading=!0),p&&(f.morphTargets=!0),u&&(f.morphNormals=!0),this.cache.add(c,f)),a=f}a.aoMap&&void 0===r.attributes.uv2&&void 0!==r.attributes.uv&&r.addAttribute("uv2",new t.BufferAttribute(r.attributes.uv.array,2)),a.isGLTFSpecularGlossinessMaterial&&(e.onBeforeRender=n[y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].refreshUniforms),e.material=a},S.prototype.loadMaterial=function(e){var r,a=this,n=this.json,s=this.extensions,i=n.materials[e],o={},l=i.extensions||{},p=[];if(l[y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS]){var u=s[y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS];r=u.getMaterialType(),p.push(u.extendParams(o,i,a))}else if(l[y.KHR_MATERIALS_UNLIT]){var c=s[y.KHR_MATERIALS_UNLIT];r=c.getMaterialType(),p.push(c.extendParams(o,i,a))}else{r=t.MeshStandardMaterial;var d=i.pbrMetallicRoughness||{};if(o.color=new t.Color(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){var m=d.baseColorFactor;o.color.fromArray(m),o.opacity=m[3]}void 0!==d.baseColorTexture&&p.push(a.assignTexture(o,"map",d.baseColorTexture)),o.metalness=void 0!==d.metallicFactor?d.metallicFactor:1,o.roughness=void 0!==d.roughnessFactor?d.roughnessFactor:1,void 0!==d.metallicRoughnessTexture&&(p.push(a.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),p.push(a.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture)))}!0===i.doubleSided&&(o.side=t.DoubleSide);var v=i.alphaMode||B;return v===K?o.transparent=!0:(o.transparent=!1,v===k&&(o.alphaTest=void 0!==i.alphaCutoff?i.alphaCutoff:.5)),void 0!==i.normalTexture&&r!==t.MeshBasicMaterial&&(p.push(a.assignTexture(o,"normalMap",i.normalTexture)),o.normalScale=new t.Vector2(1,1),void 0!==i.normalTexture.scale&&o.normalScale.set(i.normalTexture.scale,i.normalTexture.scale)),void 0!==i.occlusionTexture&&r!==t.MeshBasicMaterial&&(p.push(a.assignTexture(o,"aoMap",i.occlusionTexture)),void 0!==i.occlusionTexture.strength&&(o.aoMapIntensity=i.occlusionTexture.strength)),void 0!==i.emissiveFactor&&r!==t.MeshBasicMaterial&&(o.emissive=(new t.Color).fromArray(i.emissiveFactor)),void 0!==i.emissiveTexture&&r!==t.MeshBasicMaterial&&p.push(a.assignTexture(o,"emissiveMap",i.emissiveTexture)),Promise.all(p).then((function(){var e;return e=r===t.ShaderMaterial?s[y.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].createMaterial(o):new r(o),void 0!==i.name&&(e.name=i.name),e.map&&(e.map.encoding=t.sRGBEncoding),e.emissiveMap&&(e.emissiveMap.encoding=t.sRGBEncoding),e.specularMap&&(e.specularMap.encoding=t.sRGBEncoding),f(e,i),i.extensions&&h(s,e,i),e}))},S.prototype.loadGeometries=function(e){for(var r=this,a=this.extensions,n=this.primitiveCache,s=[],i=0,o=e.length;i<o;i++){var l,p=e[i],u=v(p),c=n[u];if(c)s.push(c.promise);else l=p.extensions&&p.extensions[y.KHR_DRACO_MESH_COMPRESSION]?function(e){return a[y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,r).then((function(t){return T(t,e,r)}))}(p):T(new t.BufferGeometry,p,r),n[u]={primitive:p,promise:l},s.push(l)}return Promise.all(s)},S.prototype.loadMesh=function(e){for(var r=this,a=this.json.meshes[e],n=a.primitives,s=[],i=0,o=n.length;i<o;i++){var l=void 0===n[i].material?E=E||new t.MeshStandardMaterial({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:t.FrontSide}):this.getDependency("material",n[i].material);s.push(l)}return Promise.all(s).then((function(s){return r.loadGeometries(n).then((function(i){for(var o=[],l=0,p=i.length;l<p;l++){var u,c=i[l],d=n[l],h=s[l];if(d.mode===I||d.mode===P||d.mode===U||void 0===d.mode)!0!==(u=!0===a.isSkinnedMesh?new t.SkinnedMesh(c,h):new t.Mesh(c,h)).isSkinnedMesh||u.geometry.attributes.skinWeight.normalized||u.normalizeSkinWeights(),d.mode===P?u.drawMode=t.TriangleStripDrawMode:d.mode===U&&(u.drawMode=t.TriangleFanDrawMode);else if(d.mode===b)u=new t.LineSegments(c,h);else if(d.mode===w)u=new t.Line(c,h);else if(d.mode===x)u=new t.LineLoop(c,h);else{if(d.mode!==A)throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);u=new t.Points(c,h)}Object.keys(u.geometry.morphAttributes).length>0&&m(u,a),u.name=a.name||"mesh_"+e,i.length>1&&(u.name+="_"+l),f(u,a),r.assignFinalMaterial(u),o.push(u)}if(1===o.length)return o[0];var v=new t.Group;for(l=0,p=o.length;l<p;l++)v.add(o[l]);return v}))}))},S.prototype.loadCamera=function(e){var r,a=this.json.cameras[e],n=a[a.type];return n?("perspective"===a.type?r=new t.PerspectiveCamera(t.Math.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):"orthographic"===a.type&&(r=new t.OrthographicCamera(n.xmag/-2,n.xmag/2,n.ymag/2,n.ymag/-2,n.znear,n.zfar)),void 0!==a.name&&(r.name=a.name),f(r,a),Promise.resolve(r)):void console.warn("THREE.GLTFLoader: Missing camera parameters.")},S.prototype.loadSkin=function(e){var t=this.json.skins[e],r={joints:t.joints};return void 0===t.inverseBindMatrices?Promise.resolve(r):this.getDependency("accessor",t.inverseBindMatrices).then((function(e){return r.inverseBindMatrices=e,r}))},S.prototype.loadAnimation=function(e){for(var r=this.json.animations[e],a=[],n=[],s=[],i=[],o=[],l=0,p=r.channels.length;l<p;l++){var u=r.channels[l],d=r.samplers[u.sampler],h=u.target,f=void 0!==h.node?h.node:h.id,m=void 0!==r.parameters?r.parameters[d.input]:d.input,v=void 0!==r.parameters?r.parameters[d.output]:d.output;a.push(this.getDependency("node",f)),n.push(this.getDependency("accessor",m)),s.push(this.getDependency("accessor",v)),i.push(d),o.push(h)}return Promise.all([Promise.all(a),Promise.all(n),Promise.all(s),Promise.all(i),Promise.all(o)]).then((function(a){for(var n=a[0],s=a[1],i=a[2],o=a[3],l=a[4],p=[],u=0,d=n.length;u<d;u++){var h=n[u],f=s[u],m=i[u],v=o[u],g=l[u];if(void 0!==h){var M;switch(h.updateMatrix(),h.matrixAutoUpdate=!0,D[g.path]){case D.weights:M=t.NumberKeyframeTrack;break;case D.rotation:M=t.QuaternionKeyframeTrack;break;case D.position:case D.scale:default:M=t.VectorKeyframeTrack}var S=h.name?h.name:h.uuid,T=void 0!==v.interpolation?H[v.interpolation]:t.InterpolateLinear,y=[];D[g.path]===D.weights?h.traverse((function(e){!0===e.isMesh&&e.morphTargetInfluences&&y.push(e.name?e.name:e.uuid)})):y.push(S);var R=m.array;if(m.normalized){var L;if(R.constructor===Int8Array)L=1/127;else if(R.constructor===Uint8Array)L=1/255;else if(R.constructor==Int16Array)L=1/32767;else{if(R.constructor!==Uint16Array)throw new Error("THREE.GLTFLoader: Unsupported output accessor component type.");L=1/65535}for(var _=new Float32Array(R.length),E=0,A=R.length;E<A;E++)_[E]=R[E]*L;R=_}for(E=0,A=y.length;E<A;E++){var b=new M(y[E]+"."+D[g.path],f.array,R,T);"CUBICSPLINE"===v.interpolation&&(b.createInterpolant=function(e){return new c(this.times,this.values,this.getValueSize()/3,e)},b.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0),p.push(b)}}}var x=void 0!==r.name?r.name:"animation_"+e;return new t.AnimationClip(x,void 0,p)}))},S.prototype.loadNode=function(e){var r=this.json,a=this.extensions,n=this,s=r.meshReferences,i=r.meshUses,o=r.nodes[e];return function(){var e=[];return void 0!==o.mesh&&e.push(n.getDependency("mesh",o.mesh).then((function(e){var t;if(s[o.mesh]>1){var r=i[o.mesh]++;(t=e.clone()).name+="_instance_"+r,t.onBeforeRender=e.onBeforeRender;for(var a=0,n=t.children.length;a<n;a++)t.children[a].name+="_instance_"+r,t.children[a].onBeforeRender=e.children[a].onBeforeRender}else t=e;return void 0!==o.weights&&t.traverse((function(e){if(e.isMesh)for(var t=0,r=o.weights.length;t<r;t++)e.morphTargetInfluences[t]=o.weights[t]})),t}))),void 0!==o.camera&&e.push(n.getDependency("camera",o.camera)),o.extensions&&o.extensions[y.KHR_LIGHTS_PUNCTUAL]&&void 0!==o.extensions[y.KHR_LIGHTS_PUNCTUAL].light&&e.push(n.getDependency("light",o.extensions[y.KHR_LIGHTS_PUNCTUAL].light)),Promise.all(e)}().then((function(e){var r;if((r=!0===o.isBone?new t.Bone:e.length>1?new t.Group:1===e.length?e[0]:new t.Object3D)!==e[0])for(var n=0,s=e.length;n<s;n++)r.add(e[n]);if(void 0!==o.name&&(r.userData.name=o.name,r.name=t.PropertyBinding.sanitizeNodeName(o.name)),f(r,o),o.extensions&&h(a,r,o),void 0!==o.matrix){var i=new t.Matrix4;i.fromArray(o.matrix),r.applyMatrix(i)}else void 0!==o.translation&&r.position.fromArray(o.translation),void 0!==o.rotation&&r.quaternion.fromArray(o.rotation),void 0!==o.scale&&r.scale.fromArray(o.scale);return r}))},S.prototype.loadScene=function(){function e(r,a,n,s){var i=n.nodes[r];return s.getDependency("node",r).then((function(e){return void 0===i.skin?e:s.getDependency("skin",i.skin).then((function(e){for(var t=[],a=0,n=(r=e).joints.length;a<n;a++)t.push(s.getDependency("node",r.joints[a]));return Promise.all(t)})).then((function(a){return e.traverse((function(e){if(e.isMesh){for(var n=[],s=[],i=0,o=a.length;i<o;i++){var l=a[i];if(l){n.push(l);var p=new t.Matrix4;void 0!==r.inverseBindMatrices&&p.fromArray(r.inverseBindMatrices.array,16*i),s.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',r.joints[i])}e.bind(new t.Skeleton(n,s),e.matrixWorld)}})),e}));var r})).then((function(t){a.add(t);var r=[];if(i.children)for(var o=i.children,l=0,p=o.length;l<p;l++){var u=o[l];r.push(e(u,t,n,s))}return Promise.all(r)}))}return function(r){var a=this.json,n=this.extensions,s=this.json.scenes[r],i=new t.Scene;void 0!==s.name&&(i.name=s.name),f(i,s),s.extensions&&h(n,i,s);for(var o=s.nodes||[],l=[],p=0,u=o.length;p<u;p++)l.push(e(o[p],i,a,this));return Promise.all(l).then((function(){return i}))}}(),r}()}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/sub-package/components/ocr/loaders/_gltf-loader.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/sub-package/components/ocr/threejs-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(t,e){for(var n in e)t[n]=e[n]}(exports,function(t){function e(r){if(n[r])return n[r].exports;var i=n[r]={i:r,l:!1,exports:{}};return t[r].call(i.exports,i,i.exports,e),i.l=!0,i.exports}var n={};return e.m=t,e.c=n,e.d=function(t,n,r){e.o(t,n)||Object.defineProperty(t,n,{enumerable:!0,get:r})},e.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},e.t=function(t,n){if(1&n&&(t=e(t)),8&n)return t;if(4&n&&"object"==(void 0===t?"undefined":_typeof(t))&&t&&t.__esModule)return t;var r=Object.create(null);if(e.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:t}),2&n&&"string"!=typeof t)for(var i in t)e.d(r,i,function(e){return t[e]}.bind(null,i));return r},e.n=function(t){var n=t&&t.__esModule?function(){return t.default}:function(){return t};return e.d(n,"a",n),n},e.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},e.p="",e(e.s=4)}([function(t,e,n){var r=n(1),i=n(2);t.exports={atob:r,btoa:i}},function(t,e,n){function r(t){var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".indexOf(t);return e<0?void 0:e}t.exports=function(t){if((t=(t=""+t).replace(/[ \t\n\f\r]/g,"")).length%4==0&&(t=t.replace(/==?$/,"")),t.length%4==1||/[^+/0-9A-Za-z]/.test(t))return null;for(var e="",n=0,i=0,a=0;a<t.length;a++)n<<=6,n|=r(t[a]),24===(i+=6)&&(e+=String.fromCharCode((16711680&n)>>16),e+=String.fromCharCode((65280&n)>>8),e+=String.fromCharCode(255&n),n=i=0);return 12===i?(n>>=4,e+=String.fromCharCode(n)):18===i&&(n>>=2,e+=String.fromCharCode((65280&n)>>8),e+=String.fromCharCode(255&n)),e}},function(t,e,n){function r(t){if(t>=0&&t<64)return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[t]}t.exports=function(t){var e=void 0;for(t=""+t,e=0;e<t.length;e++)if(t.charCodeAt(e)>255)return null;var n="";for(e=0;e<t.length;e+=3){var i=[void 0,void 0,void 0,void 0];i[0]=t.charCodeAt(e)>>2,i[1]=(3&t.charCodeAt(e))<<4,t.length>e+1&&(i[1]|=t.charCodeAt(e+1)>>4,i[2]=(15&t.charCodeAt(e+1))<<2),t.length>e+2&&(i[2]|=t.charCodeAt(e+2)>>6,i[3]=63&t.charCodeAt(e+2));for(var a=0;a<i.length;a++)n+=void 0===i[a]?"=":r(i[a])}return n}},function(t,e){(function(e){t.exports=e}).call(this,{})},function(t,e,n){function r(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,r)}return n}function i(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?r(Object(n),!0).forEach(function(e){a(t,e,n[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):r(Object(n)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}function a(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function o(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}function s(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function c(t){return(c="function"==typeof Symbol&&"symbol"==_typeof(Symbol.iterator)?function(t){return void 0===t?"undefined":_typeof(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":_typeof(t)})(t)}function l(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}function h(t,e){return(h=Object.setPrototypeOf||function(t,e){return t.__proto__=e,t})(t,e)}function u(t){var e=function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Date.prototype.toString.call(Reflect.construct(Date,[],function(){})),!0}catch(t){return!1}}();return function(){var n,r=f(t);if(e){var i=f(this).constructor;n=Reflect.construct(r,arguments,i)}else n=r.apply(this,arguments);return p(this,n)}}function p(t,e){return!e||"object"!==c(e)&&"function"!=typeof e?d(t):e}function d(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function f(t){return(f=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function m(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e.target=e.target||this,"function"==typeof this["on".concat(t)]&&this["on".concat(t)].call(this,e)}function g(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};this.readyState=t,e.readyState=t,m.call(this,"readystatechange",e)}function v(t){return!/^(http|https|ftp|wxfile):\/\/.*/i.test(t)}function y(t,e){var n;if("undefined"==typeof Symbol||null==t[Symbol.iterator]){if(Array.isArray(t)||(n=function(t,e){if(t){if("string"==typeof t)return x(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);return"Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?x(t,e):void 0}}(t))||e&&t&&"number"==typeof t.length){n&&(t=n);var r=0,i=function(){};return{s:i,n:function(){return r>=t.length?{done:!0}:{done:!1,value:t[r++]}},e:function(t){throw t},f:i}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,o=!0,s=!1;return{s:function(){n=t[Symbol.iterator]()},n:function(){var t=n.next();return o=t.done,t},e:function(t){s=!0,a=t},f:function(){try{o||null==n.return||n.return()}finally{if(s)throw a}}}}function x(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function b(t,e){var n,r=y(Object.getOwnPropertyNames(e));try{for(r.s();!(n=r.n()).done;){var i=n.value;if("constructor"!==i&&"prototype"!==i&&"name"!==i){var a=Object.getOwnPropertyDescriptor(e,i);Object.defineProperty(t,i,a)}}}catch(t){r.e(t)}finally{r.f()}}function w(t){return(w="function"==typeof Symbol&&"symbol"==_typeof(Symbol.iterator)?function(t){return void 0===t?"undefined":_typeof(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":_typeof(t)})(t)}function _(e){Object.defineProperty(e,"style",{get:function(){return{width:this.width+"px",height:this.height+"px"}}}),Object.defineProperty(e,"clientHeight",{get:function(){return this.height}}),Object.defineProperty(e,"clientWidth",{get:function(){return this.width}}),b(e.constructor.prototype,E.prototype);var r={createElementNS:function(t,n){return"canvas"===n?e:"img"===n?e.createImage():void 0}};b(r.constructor.prototype,E.prototype);var i={AudioContext:function(){},URL:{}};b(i.constructor.prototype,E.prototype);var a,o,s=P,c={};return a=this,o=function t(e){function n(){}function a(t,e){this.x=t||0,this.y=e||0}function o(t,e,n,r){this._x=t||0,this._y=e||0,this._z=n||0,this._w=void 0!==r?r:1}function c(t,e,n){this.x=t||0,this.y=e||0,this.z=n||0}function l(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}function h(e,n,r,i,o,s,c,u,p,d){Object.defineProperty(this,"id",{value:Va++}),this.uuid=t.generateUUID(),this.name="",this.image=void 0!==e?e:h.DEFAULT_IMAGE,this.mipmaps=[],this.mapping=void 0!==n?n:h.DEFAULT_MAPPING,this.wrapS=void 0!==r?r:1001,this.wrapT=void 0!==i?i:1001,this.magFilter=void 0!==o?o:1006,this.minFilter=void 0!==s?s:1008,this.anisotropy=void 0!==p?p:1,this.format=void 0!==c?c:1023,this.type=void 0!==u?u:1009,this.offset=new a(0,0),this.repeat=new a(1,1),this.center=new a(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=void 0!==d?d:3e3,this.version=0,this.onUpdate=null}function u(t,e,n,r){this.x=t||0,this.y=e||0,this.z=n||0,this.w=void 0!==r?r:1}function p(t,e,n){this.width=t,this.height=e,this.scissor=new u(0,0,t,e),this.scissorTest=!1,this.viewport=new u(0,0,t,e),n=n||{},this.texture=new h(void 0,void 0,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=t,this.texture.image.height=e,this.texture.generateMipmaps=void 0!==n.generateMipmaps&&n.generateMipmaps,this.texture.minFilter=void 0!==n.minFilter?n.minFilter:1006,this.depthBuffer=void 0===n.depthBuffer||n.depthBuffer,this.stencilBuffer=void 0===n.stencilBuffer||n.stencilBuffer,this.depthTexture=void 0!==n.depthTexture?n.depthTexture:null}function d(t,e,n){p.call(this,t,e,n),this.samples=4}function f(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}function m(t,e,n,r){this._x=t||0,this._y=e||0,this._z=n||0,this._order=r||m.DefaultOrder}function g(){this.mask=1}function v(){Object.defineProperty(this,"id",{value:Ka++}),this.uuid=t.generateUUID(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=v.DefaultUp.clone();var e=new c,n=new m,r=new o,i=new c(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new f},normalMatrix:{value:new l}}),this.matrix=new f,this.matrixWorld=new f,this.matrixAutoUpdate=v.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new g,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.userData={}}function y(){v.call(this),this.type="Scene",this.background=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}function x(t,e){this.min=void 0!==t?t:new c(1/0,1/0,1/0),this.max=void 0!==e?e:new c(-1/0,-1/0,-1/0)}function b(t,e,n,r,i){var a,o;for(a=0,o=t.length-3;a<=o;a+=3){Mo.fromArray(t,a);var s=i.x*Math.abs(Mo.x)+i.y*Math.abs(Mo.y)+i.z*Math.abs(Mo.z),c=e.dot(Mo),l=n.dot(Mo),h=r.dot(Mo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>s)return!1}return!0}function _(t,e){this.center=void 0!==t?t:new c,this.radius=void 0!==e?e:0}function S(t,e){this.origin=void 0!==t?t:new c,this.direction=void 0!==e?e:new c}function T(t,e,n){this.a=void 0!==t?t:new c,this.b=void 0!==e?e:new c,this.c=void 0!==n?n:new c}function E(t,e,n){return void 0===e&&void 0===n?this.set(t):this.setRGB(t,e,n)}function A(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function L(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function R(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}function P(t,e,n,r,i,a){this.a=t,this.b=e,this.c=n,this.normal=r&&r.isVector3?r:new c,this.vertexNormals=Array.isArray(r)?r:[],this.color=i&&i.isColor?i:new E,this.vertexColors=Array.isArray(i)?i:[],this.materialIndex=void 0!==a?a:0}function C(){Object.defineProperty(this,"id",{value:Wo++}),this.uuid=t.generateUUID(),this.name="",this.type="Material",this.fog=!0,this.lights=!0,this.blending=1,this.side=0,this.flatShading=!1,this.vertexTangents=!1,this.vertexColors=0,this.opacity=1,this.transparent=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilFunc=519,this.stencilRef=0,this.stencilMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.needsUpdate=!0}function O(t){C.call(this),this.type="MeshBasicMaterial",this.color=new E(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.lights=!1,this.setValues(t)}function D(t,e,n){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=!0===n,this.dynamic=!1,this.updateRange={offset:0,count:-1},this.version=0}function N(t,e,n){D.call(this,new Int8Array(t),e,n)}function I(t,e,n){D.call(this,new Uint8Array(t),e,n)}function z(t,e,n){D.call(this,new Uint8ClampedArray(t),e,n)}function B(t,e,n){D.call(this,new Int16Array(t),e,n)}function F(t,e,n){D.call(this,new Uint16Array(t),e,n)}function G(t,e,n){D.call(this,new Int32Array(t),e,n)}function U(t,e,n){D.call(this,new Uint32Array(t),e,n)}function H(t,e,n){D.call(this,new Float32Array(t),e,n)}function V(t,e,n){D.call(this,new Float64Array(t),e,n)}function j(){this.vertices=[],this.normals=[],this.colors=[],this.uvs=[],this.uvs2=[],this.groups=[],this.morphTargets={},this.skinWeights=[],this.skinIndices=[],this.boundingBox=null,this.boundingSphere=null,this.verticesNeedUpdate=!1,this.normalsNeedUpdate=!1,this.colorsNeedUpdate=!1,this.uvsNeedUpdate=!1,this.groupsNeedUpdate=!1}function k(t){if(0===t.length)return-1/0;for(var e=t[0],n=1,r=t.length;n<r;++n)t[n]>e&&(e=t[n]);return e}function W(){Object.defineProperty(this,"id",{value:qo+=2}),this.uuid=t.generateUUID(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}function q(t,e){v.call(this),this.type="Mesh",this.geometry=void 0!==t?t:new W,this.material=void 0!==e?e:new O({color:16777215*Math.random()}),this.drawMode=0,this.updateMorphTargets()}function X(t,e,n,r,i,a,o,s){if(null===(1===e.side?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,2!==e.side,s)))return null;ms.copy(s),ms.applyMatrix4(t.matrixWorld);var c=n.ray.origin.distanceTo(ms);return c<n.near||c>n.far?null:{distance:c,point:ms.clone(),object:t}}function Y(t,e,n,r,i,o,s,c,l,h,u){ns.fromBufferAttribute(i,l),rs.fromBufferAttribute(i,h),is.fromBufferAttribute(i,u);var p=t.morphTargetInfluences;if(e.morphTargets&&o&&p){cs.set(0,0,0),ls.set(0,0,0),hs.set(0,0,0);for(var d=0,f=o.length;d<f;d++){var m=p[d],g=o[d];0!==m&&(as.fromBufferAttribute(g,l),os.fromBufferAttribute(g,h),ss.fromBufferAttribute(g,u),cs.addScaledVector(as.sub(ns),m),ls.addScaledVector(os.sub(rs),m),hs.addScaledVector(ss.sub(is),m))}ns.add(cs),rs.add(ls),is.add(hs)}var v=X(t,e,n,r,ns,rs,is,fs);if(v){s&&(us.fromBufferAttribute(s,l),ps.fromBufferAttribute(s,h),ds.fromBufferAttribute(s,u),v.uv=T.getUV(fs,ns,rs,is,us,ps,ds,new a)),c&&(us.fromBufferAttribute(c,l),ps.fromBufferAttribute(c,h),ds.fromBufferAttribute(c,u),v.uv2=T.getUV(fs,ns,rs,is,us,ps,ds,new a));var y=new P(l,h,u);T.getNormal(ns,rs,is,y.normal),v.face=y}return v}function J(){Object.defineProperty(this,"id",{value:gs+=2}),this.uuid=t.generateUUID(),this.name="",this.type="Geometry",this.vertices=[],this.colors=[],this.faces=[],this.faceVertexUvs=[[]],this.morphTargets=[],this.morphNormals=[],this.skinWeights=[],this.skinIndices=[],this.lineDistances=[],this.boundingBox=null,this.boundingSphere=null,this.elementsNeedUpdate=!1,this.verticesNeedUpdate=!1,this.uvsNeedUpdate=!1,this.normalsNeedUpdate=!1,this.colorsNeedUpdate=!1,this.lineDistancesNeedUpdate=!1,this.groupsNeedUpdate=!1}function Z(t,e,n,r,i,a){J.call(this),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:i,depthSegments:a},this.fromBufferGeometry(new Q(t,e,n,r,i,a)),this.mergeVertices()}function Q(t,e,n,r,i,a){function o(t,e,n,r,i,a,o,m,g,v,y){var x,b,w=a/g,_=o/v,M=a/2,S=o/2,T=m/2,E=g+1,A=v+1,L=0,R=0,P=new c;for(b=0;b<A;b++){var C=b*_-S;for(x=0;x<E;x++){var O=x*w-M;P[t]=O*r,P[e]=C*i,P[n]=T,h.push(P.x,P.y,P.z),P[t]=0,P[e]=0,P[n]=m>0?1:-1,u.push(P.x,P.y,P.z),p.push(x/g),p.push(1-b/v),L+=1}}for(b=0;b<v;b++)for(x=0;x<g;x++){var D=d+x+E*b,N=d+x+E*(b+1),I=d+(x+1)+E*(b+1),z=d+(x+1)+E*b;l.push(D,N,z),l.push(N,I,z),R+=6}s.addGroup(f,R,y),f+=R,d+=L}W.call(this),this.type="BoxBufferGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};var s=this;t=t||1,e=e||1,n=n||1,r=Math.floor(r)||1,i=Math.floor(i)||1,a=Math.floor(a)||1;var l=[],h=[],u=[],p=[],d=0,f=0;o("z","y","x",-1,-1,n,e,t,a,i,0),o("z","y","x",1,-1,n,e,-t,a,i,1),o("x","z","y",1,1,t,n,e,r,a,2),o("x","z","y",1,-1,t,n,-e,r,a,3),o("x","y","z",1,-1,t,e,n,r,i,4),o("x","y","z",-1,-1,t,e,-n,r,i,5),this.setIndex(l),this.addAttribute("position",new H(h,3)),this.addAttribute("normal",new H(u,3)),this.addAttribute("uv",new H(p,2))}function K(t){var e={};for(var n in t)for(var r in e[n]={},t[n]){var i=t[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture)?e[n][r]=i.clone():Array.isArray(i)?e[n][r]=i.slice():e[n][r]=i}return e}function $(t){for(var e={},n=0;n<t.length;n++){var r=K(t[n]);for(var i in r)e[i]=r[i]}return e}function tt(t){C.call(this),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,void 0!==t&&(void 0!==t.attributes&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(t))}function et(){v.call(this),this.type="Camera",this.matrixWorldInverse=new f,this.projectionMatrix=new f,this.projectionMatrixInverse=new f}function nt(t,e,n,r){et.call(this),this.type="PerspectiveCamera",this.fov=void 0!==t?t:50,this.zoom=1,this.near=void 0!==n?n:.1,this.far=void 0!==r?r:2e3,this.focus=10,this.aspect=void 0!==e?e:1,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}function rt(t,e,n,r){v.call(this),this.type="CubeCamera";var i=new nt(90,1,t,e);i.up.set(0,-1,0),i.lookAt(new c(1,0,0)),this.add(i);var a=new nt(90,1,t,e);a.up.set(0,-1,0),a.lookAt(new c(-1,0,0)),this.add(a);var o=new nt(90,1,t,e);o.up.set(0,0,1),o.lookAt(new c(0,1,0)),this.add(o);var s=new nt(90,1,t,e);s.up.set(0,0,-1),s.lookAt(new c(0,-1,0)),this.add(s);var l=new nt(90,1,t,e);l.up.set(0,-1,0),l.lookAt(new c(0,0,1)),this.add(l);var h=new nt(90,1,t,e);h.up.set(0,-1,0),h.lookAt(new c(0,0,-1)),this.add(h),r=r||{format:1022,magFilter:1006,minFilter:1006},this.renderTarget=new it(n,n,r),this.renderTarget.texture.name="CubeCamera",this.update=function(t,e){null===this.parent&&this.updateMatrixWorld();var n=t.getRenderTarget(),r=this.renderTarget,c=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0),t.render(e,i),t.setRenderTarget(r,1),t.render(e,a),t.setRenderTarget(r,2),t.render(e,o),t.setRenderTarget(r,3),t.render(e,s),t.setRenderTarget(r,4),t.render(e,l),r.texture.generateMipmaps=c,t.setRenderTarget(r,5),t.render(e,h),t.setRenderTarget(n)},this.clear=function(t,e,n,r){for(var i=t.getRenderTarget(),a=this.renderTarget,o=0;o<6;o++)t.setRenderTarget(a,o),t.clear(e,n,r);t.setRenderTarget(i)}}function it(t,e,n){p.call(this,t,e,n)}function at(t,e,n,r,i,a,o,s,c,l,u,p){h.call(this,null,a,o,s,c,l,r,i,u,p),this.image={data:t,width:e,height:n},this.magFilter=void 0!==c?c:1003,this.minFilter=void 0!==l?l:1003,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}function ot(t,e){this.normal=void 0!==t?t:new c(1,0,0),this.constant=void 0!==e?e:0}function st(t,e,n,r,i,a){this.planes=[void 0!==t?t:new ot,void 0!==e?e:new ot,void 0!==n?n:new ot,void 0!==r?r:new ot,void 0!==i?i:new ot,void 0!==a?a:new ot]}function ct(){function t(i,a){!1!==n&&(r(i,a),e.requestAnimationFrame(t))}var e=null,n=!1,r=null;return{start:function(){!0!==n&&null!==r&&(e.requestAnimationFrame(t),n=!0)},stop:function(){n=!1},setAnimationLoop:function(t){r=t},setContext:function(t){e=t}}}function lt(t){var e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);var r=e.get(n);r&&(t.deleteBuffer(r.buffer),e.delete(n))},update:function(n,r){n.isInterleavedBufferAttribute&&(n=n.data);var i=e.get(n);void 0===i?e.set(n,function(e,n){var r=e.array,i=e.dynamic?35048:35044,a=t.createBuffer();t.bindBuffer(n,a),t.bufferData(n,r,i),e.onUploadCallback();var o=5126;return r instanceof Float32Array?o=5126:r instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):r instanceof Uint16Array?o=5123:r instanceof Int16Array?o=5122:r instanceof Uint32Array?o=5125:r instanceof Int32Array?o=5124:r instanceof Int8Array?o=5120:r instanceof Uint8Array&&(o=5121),{buffer:a,type:o,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version}}(n,r)):i.version<n.version&&(function(e,n,r){var i=n.array,a=n.updateRange;t.bindBuffer(r,e),!1===n.dynamic?t.bufferData(r,i,35044):-1===a.count?t.bufferSubData(r,0,i):0===a.count?console.error("THREE.WebGLObjects.updateBuffer: dynamic THREE.BufferAttribute marked as needsUpdate but updateRange.count is 0, ensure you are using set methods or updating manually."):(t.bufferSubData(r,a.offset*i.BYTES_PER_ELEMENT,i.subarray(a.offset,a.offset+a.count)),a.count=-1)}(i.buffer,n,r),i.version=n.version)}}}function ht(t,e,n,r){J.call(this),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r},this.fromBufferGeometry(new ut(t,e,n,r)),this.mergeVertices()}function ut(t,e,n,r){W.call(this),this.type="PlaneBufferGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};var i,a,o=(t=t||1)/2,s=(e=e||1)/2,c=Math.floor(n)||1,l=Math.floor(r)||1,h=c+1,u=l+1,p=t/c,d=e/l,f=[],m=[],g=[],v=[];for(a=0;a<u;a++){var y=a*d-s;for(i=0;i<h;i++){var x=i*p-o;m.push(x,-y,0),g.push(0,0,1),v.push(i/c),v.push(1-a/l)}}for(a=0;a<l;a++)for(i=0;i<c;i++){var b=i+h*a,w=i+h*(a+1),_=i+1+h*(a+1),M=i+1+h*a;f.push(b,w,M),f.push(w,_,M)}this.setIndex(f),this.addAttribute("position",new H(m,3)),this.addAttribute("normal",new H(g,3)),this.addAttribute("uv",new H(v,2))}function pt(t,e,n,r){function i(t,n){e.buffers.color.setClear(t.r,t.g,t.b,n,r)}var a,o,s=new E(0),c=0,l=null,h=0;return{getClearColor:function(){return s},setClearColor:function(t,e){s.set(t),i(s,c=void 0!==e?e:1)},getClearAlpha:function(){return c},setClearAlpha:function(t){i(s,c=t)},render:function(e,r,u,p){var d=r.background,f=t.vr,m=f.getSession&&f.getSession();if(m&&"additive"===m.environmentBlendMode&&(d=null),null===d?(i(s,c),l=null,h=0):d&&d.isColor&&(i(d,1),p=!0,l=null,h=0),(t.autoClear||p)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),d&&(d.isCubeTexture||d.isWebGLRenderTargetCube)){void 0===o&&((o=new q(new Q(1,1,1),new tt({type:"BackgroundCubeMaterial",uniforms:K(Ls.cube.uniforms),vertexShader:Ls.cube.vertexShader,fragmentShader:Ls.cube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1}))).geometry.removeAttribute("normal"),o.geometry.removeAttribute("uv"),o.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.tCube.value}}),n.update(o));var g=d.isWebGLRenderTargetCube?d.texture:d;o.material.uniforms.tCube.value=g,o.material.uniforms.tFlip.value=d.isWebGLRenderTargetCube?1:-1,l===d&&h===g.version||(o.material.needsUpdate=!0,l=d,h=g.version),e.unshift(o,o.geometry,o.material,0,0,null)}else d&&d.isTexture&&(void 0===a&&((a=new q(new ut(2,2),new tt({type:"BackgroundMaterial",uniforms:K(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1}))).geometry.removeAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=d,!0===d.matrixAutoUpdate&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),l===d&&h===d.version||(a.material.needsUpdate=!0,l=d,h=d.version),e.unshift(a,a.geometry,a.material,0,0,null))}}}function dt(t,e,n,r){var i;this.setMode=function(t){i=t},this.render=function(e,r){t.drawArrays(i,e,r),n.update(r,i)},this.renderInstances=function(a,o,s){var c,l;if(r.isWebGL2)c=t,l="drawArraysInstanced";else if(l="drawArraysInstancedANGLE",null===(c=e.get("ANGLE_instanced_arrays")))return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[l](i,o,s,a.maxInstancedCount),n.update(s,i,a.maxInstancedCount)}}function ft(t,e,n){function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(35633,36338).precision>0&&t.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(35633,36337).precision>0&&t.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}var i,a="undefined"!=typeof WebGL2RenderingContext&&t instanceof WebGL2RenderingContext,o=void 0!==n.precision?n.precision:"highp",s=r(o);s!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",s,"instead."),o=s);var c=!0===n.logarithmicDepthBuffer,l=t.getParameter(34930),h=t.getParameter(35660),u=t.getParameter(3379),p=t.getParameter(34076),d=t.getParameter(34921),f=t.getParameter(36347),m=t.getParameter(36348),g=t.getParameter(36349),v=h>0,y=a||!!e.get("OES_texture_float");return{isWebGL2:a,getMaxAnisotropy:function(){if(void 0!==i)return i;var n=e.get("EXT_texture_filter_anisotropic");return i=null!==n?t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT):0},getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:l,maxVertexTextures:h,maxTextureSize:u,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:g,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:a?t.getParameter(36183):0}}function mt(){function t(){h.value!==r&&(h.value=r,h.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function e(t,e,r,i){var a=null!==t?t.length:0,o=null;if(0!==a){if(o=h.value,!0!==i||null===o){var l=r+4*a,u=e.matrixWorldInverse;c.getNormalMatrix(u),(null===o||o.length<l)&&(o=new Float32Array(l));for(var p=0,d=r;p!==a;++p,d+=4)s.copy(t[p]).applyMatrix4(u,c),s.normal.toArray(o,d),o[d+3]=s.constant}h.value=o,h.needsUpdate=!0}return n.numPlanes=a,o}var n=this,r=null,i=0,a=!1,o=!1,s=new ot,c=new l,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(t,n,o){var s=0!==t.length||n||0!==i||a;return a=n,r=e(t,o,0),i=t.length,s},this.beginShadows=function(){o=!0,e(null)},this.endShadows=function(){o=!1,t()},this.setState=function(n,s,c,l,u,p){if(!a||null===n||0===n.length||o&&!c)o?e(null):t();else{var d=o?0:i,f=4*d,m=u.clippingState||null;h.value=m,m=e(n,l,f,p);for(var g=0;g!==f;++g)m[g]=r[g];u.clippingState=m,this.numIntersection=s?this.numPlanes:0,this.numPlanes+=d}}}function gt(t){var e={};return{get:function(n){if(void 0!==e[n])return e[n];var r;switch(n){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(n)}return null===r&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),e[n]=r,r}}}function vt(t,e,n){function r(t){var i=t.target,s=a.get(i);for(var c in null!==s.index&&e.remove(s.index),s.attributes)e.remove(s.attributes[c]);i.removeEventListener("dispose",r),a.delete(i);var l=o.get(s);l&&(e.remove(l),o.delete(s)),n.memory.geometries--}function i(t){var n=[],r=t.index,i=t.attributes.position,a=0;if(null!==r){var s=r.array;a=r.version;for(var c=0,l=s.length;c<l;c+=3){var h=s[c+0],u=s[c+1],p=s[c+2];n.push(h,u,u,p,p,h)}}else for(s=i.array,a=i.version,c=0,l=s.length/3-1;c<l;c+=3)h=c+0,u=c+1,p=c+2,n.push(h,u,u,p,p,h);var d=new(k(n)>65535?U:F)(n,1);d.version=a,e.update(d,34963);var f=o.get(t);f&&e.remove(f),o.set(t,d)}var a=new WeakMap,o=new WeakMap;return{get:function(t,e){var i=a.get(e);return i||(e.addEventListener("dispose",r),e.isBufferGeometry?i=e:e.isGeometry&&(void 0===e._bufferGeometry&&(e._bufferGeometry=(new W).setFromObject(t)),i=e._bufferGeometry),a.set(e,i),n.memory.geometries++,i)},update:function(t){var n=t.index,r=t.attributes;for(var i in null!==n&&e.update(n,34963),r)e.update(r[i],34962);var a=t.morphAttributes;for(var i in a)for(var o=a[i],s=0,c=o.length;s<c;s++)e.update(o[s],34962)},getWireframeAttribute:function(t){var e=o.get(t);if(e){var n=t.index;null!==n&&e.version<n.version&&i(t)}else i(t);return o.get(t)}}}function yt(t,e,n,r){var i,a,o;this.setMode=function(t){i=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,r){t.drawElements(i,r,a,e*o),n.update(r,i)},this.renderInstances=function(s,c,l){var h,u;if(r.isWebGL2)h=t,u="drawElementsInstanced";else if(u="drawElementsInstancedANGLE",null===(h=e.get("ANGLE_instanced_arrays")))return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](i,l,a,c*o,s.maxInstancedCount),n.update(l,i,s.maxInstancedCount)}}function xt(t){var e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(r=r||1,e.calls++,n){case 4:e.triangles+=r*(t/3);break;case 5:case 6:e.triangles+=r*(t-2);break;case 1:e.lines+=r*(t/2);break;case 3:e.lines+=r*(t-1);break;case 2:e.lines+=r*t;break;case 0:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function bt(t,e){return Math.abs(e[1])-Math.abs(t[1])}function wt(t){var e={},n=new Float32Array(8);return{update:function(r,i,a,o){var s=r.morphTargetInfluences,c=s.length,l=e[i.id];if(void 0===l){l=[];for(var h=0;h<c;h++)l[h]=[h,0];e[i.id]=l}var u=a.morphTargets&&i.morphAttributes.position,p=a.morphNormals&&i.morphAttributes.normal;for(h=0;h<c;h++)0!==(d=l[h])[1]&&(u&&i.removeAttribute("morphTarget"+h),
p&&i.removeAttribute("morphNormal"+h));for(h=0;h<c;h++)(d=l[h])[0]=h,d[1]=s[h];for(l.sort(bt),h=0;h<8;h++){var d;if(d=l[h]){var f=d[0],m=d[1];if(m){u&&i.addAttribute("morphTarget"+h,u[f]),p&&i.addAttribute("morphNormal"+h,p[f]),n[h]=m;continue}}n[h]=0}o.getUniforms().setValue(t,"morphTargetInfluences",n)}}}function _t(t,e){var n={};return{update:function(r){var i=e.render.frame,a=r.geometry,o=t.get(r,a);return n[o.id]!==i&&(a.isGeometry&&o.updateFromObject(r),t.update(o),n[o.id]=i),o},dispose:function(){n={}}}}function Mt(t,e,n,r,i,a,o,s,c,l){t=void 0!==t?t:[],e=void 0!==e?e:301,o=void 0!==o?o:1022,h.call(this,t,e,n,r,i,a,o,s,c,l),this.flipY=!1}function St(t,e,n,r){h.call(this,null),this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1}function Tt(t,e,n,r){h.call(this,null),this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1}function Et(t,e,n){var r=t[0];if(r<=0||r>0)return t;var i=e*n,a=Ds[i];if(void 0===a&&(a=new Float32Array(i),Ds[i]=a),0!==e){r.toArray(a,0);for(var o=1,s=0;o!==e;++o)s+=n,t[o].toArray(a,s)}return a}function At(t,e){if(t.length!==e.length)return!1;for(var n=0,r=t.length;n<r;n++)if(t[n]!==e[n])return!1;return!0}function Lt(t,e){for(var n=0,r=e.length;n<r;n++)t[n]=e[n]}function Rt(t,e){var n=Ns[e];void 0===n&&(n=new Int32Array(e),Ns[e]=n);for(var r=0;r!==e;++r)n[r]=t.allocateTextureUnit();return n}function Pt(t,e){var n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Ct(t,e){var n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2fv(this.addr,e),Lt(n,e)}}function Ot(t,e){var n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(At(n,e))return;t.uniform3fv(this.addr,e),Lt(n,e)}}function Dt(t,e){var n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4fv(this.addr,e),Lt(n,e)}}function Nt(t,e){var n=this.cache,r=e.elements;if(void 0===r){if(At(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Lt(n,e)}else{if(At(n,r))return;Bs.set(r),t.uniformMatrix2fv(this.addr,!1,Bs),Lt(n,r)}}function It(t,e){var n=this.cache,r=e.elements;if(void 0===r){if(At(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Lt(n,e)}else{if(At(n,r))return;zs.set(r),t.uniformMatrix3fv(this.addr,!1,zs),Lt(n,r)}}function zt(t,e){var n=this.cache,r=e.elements;if(void 0===r){if(At(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Lt(n,e)}else{if(At(n,r))return;Is.set(r),t.uniformMatrix4fv(this.addr,!1,Is),Lt(n,r)}}function Bt(t,e,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.safeSetTexture2D(e||Rs,i)}function Ft(t,e,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(e||Ps,i)}function Gt(t,e,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(e||Cs,i)}function Ut(t,e,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.safeSetTextureCube(e||Os,i)}function Ht(t,e){var n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Vt(t,e){var n=this.cache;At(n,e)||(t.uniform2iv(this.addr,e),Lt(n,e))}function jt(t,e){var n=this.cache;At(n,e)||(t.uniform3iv(this.addr,e),Lt(n,e))}function kt(t,e){var n=this.cache;At(n,e)||(t.uniform4iv(this.addr,e),Lt(n,e))}function Wt(t,e){t.uniform1fv(this.addr,e)}function qt(t,e){t.uniform1iv(this.addr,e)}function Xt(t,e){t.uniform2iv(this.addr,e)}function Yt(t,e){t.uniform3iv(this.addr,e)}function Jt(t,e){t.uniform4iv(this.addr,e)}function Zt(t,e){var n=Et(e,this.size,2);t.uniform2fv(this.addr,n)}function Qt(t,e){var n=Et(e,this.size,3);t.uniform3fv(this.addr,n)}function Kt(t,e){var n=Et(e,this.size,4);t.uniform4fv(this.addr,n)}function $t(t,e){var n=Et(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function te(t,e){var n=Et(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ee(t,e){var n=Et(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ne(t,e,n){var r=e.length,i=Rt(n,r);t.uniform1iv(this.addr,i);for(var a=0;a!==r;++a)n.safeSetTexture2D(e[a]||Rs,i[a])}function re(t,e,n){var r=e.length,i=Rt(n,r);t.uniform1iv(this.addr,i);for(var a=0;a!==r;++a)n.safeSetTextureCube(e[a]||Os,i[a])}function ie(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=function(t){switch(t){case 5126:return Pt;case 35664:return Ct;case 35665:return Ot;case 35666:return Dt;case 35674:return Nt;case 35675:return It;case 35676:return zt;case 35678:case 36198:return Bt;case 35679:return Gt;case 35680:return Ut;case 36289:return Ft;case 5124:case 35670:return Ht;case 35667:case 35671:return Vt;case 35668:case 35672:return jt;case 35669:case 35673:return kt}}(e.type)}function ae(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Wt;case 35664:return Zt;case 35665:return Qt;case 35666:return Kt;case 35674:return $t;case 35675:return te;case 35676:return ee;case 35678:return ne;case 35680:return re;case 5124:case 35670:return qt;case 35667:case 35671:return Xt;case 35668:case 35672:return Yt;case 35669:case 35673:return Jt}}(e.type)}function oe(t){this.id=t,this.seq=[],this.map={}}function se(t,e){t.seq.push(e),t.map[e.id]=e}function ce(t,e,n){var r=t.name,i=r.length;for(Fs.lastIndex=0;;){var a=Fs.exec(r),o=Fs.lastIndex,s=a[1],c="]"===a[2],l=a[3];if(c&&(s|=0),void 0===l||"["===l&&o+2===i){se(n,void 0===l?new ie(s,t,e):new ae(s,t,e));break}var h=n.map[s];void 0===h&&se(n,h=new oe(s)),n=h}}function le(t,e){this.seq=[],this.map={};for(var n=t.getProgramParameter(e,35718),r=0;r<n;++r){var i=t.getActiveUniform(e,r);ce(i,t.getUniformLocation(e,i.name),this)}}function he(t,e,n){var r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r}function ue(t){switch(t){case 3e3:return["Linear","( value )"];case 3001:return["sRGB","( value )"];case 3002:return["RGBE","( value )"];case 3004:return["RGBM","( value, 7.0 )"];case 3005:return["RGBM","( value, 16.0 )"];case 3006:return["RGBD","( value, 256.0 )"];case 3007:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case 3003:return["LogLuv","( value )"];default:throw new Error("unsupported encoding: "+t)}}function pe(t,e,n){var r=t.getShaderParameter(e,35713),i=t.getShaderInfoLog(e).trim();return r&&""===i?"":"THREE.WebGLShader: gl.getShaderInfoLog() "+n+"\n"+i+function(t){for(var e=t.split("\n"),n=0;n<e.length;n++)e[n]=n+1+": "+e[n];return e.join("\n")}(t.getShaderSource(e))}function de(t,e){var n=ue(e);return"vec4 "+t+"( vec4 value ) { return "+n[0]+"ToLinear"+n[1]+"; }"}function fe(t,e){var n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Uncharted2";break;case 4:n="OptimizedCineon";break;case 5:n="ACESFilmic";break;default:throw new Error("unsupported toneMapping: "+e)}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function me(t){return""!==t}function ge(t,e){return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ve(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ye(t){return t.replace(/^[ \t]*#include +<([\w\d./]+)>/gm,function(t,e){var n=Es[e];if(void 0===n)throw new Error("Can not resolve #include <"+e+">");return ye(n)})}function xe(t){return t.replace(/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,function(t,e,n,r){for(var i="",a=parseInt(e);a<parseInt(n);a++)i+=r.replace(/\[ i \]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i})}function be(t,e,n,r,i,a,o){var s=t.getContext(),c=r.defines,l=i.vertexShader,h=i.fragmentShader,u="SHADOWMAP_TYPE_BASIC";1===a.shadowMapType?u="SHADOWMAP_TYPE_PCF":2===a.shadowMapType?u="SHADOWMAP_TYPE_PCF_SOFT":3===a.shadowMapType&&(u="SHADOWMAP_TYPE_VSM");var p="ENVMAP_TYPE_CUBE",d="ENVMAP_MODE_REFLECTION",f="ENVMAP_BLENDING_MULTIPLY";if(a.envMap){switch(r.envMap.mapping){case 301:case 302:p="ENVMAP_TYPE_CUBE";break;case 306:case 307:p="ENVMAP_TYPE_CUBE_UV";break;case 303:case 304:p="ENVMAP_TYPE_EQUIREC";break;case 305:p="ENVMAP_TYPE_SPHERE"}switch(r.envMap.mapping){case 302:case 304:d="ENVMAP_MODE_REFRACTION"}switch(r.combine){case 0:f="ENVMAP_BLENDING_MULTIPLY";break;case 1:f="ENVMAP_BLENDING_MIX";break;case 2:f="ENVMAP_BLENDING_ADD"}}var m,g,v,y,x,b=t.gammaFactor>0?t.gammaFactor:1,w=o.isWebGL2?"":function(t,e,n){return[(t=t||{}).derivatives||e.envMapCubeUV||e.bumpMap||e.tangentSpaceNormalMap||e.clearcoatNormalMap||e.flatShading?"#extension GL_OES_standard_derivatives : enable":"",(t.fragDepth||e.logarithmicDepthBuffer)&&n.get("EXT_frag_depth")?"#extension GL_EXT_frag_depth : enable":"",t.drawBuffers&&n.get("WEBGL_draw_buffers")?"#extension GL_EXT_draw_buffers : require":"",(t.shaderTextureLOD||e.envMap)&&n.get("EXT_shader_texture_lod")?"#extension GL_EXT_shader_texture_lod : enable":""].filter(me).join("\n")}(r.extensions,a,e),_=function(t){var e=[];for(var n in t){var r=t[n];!1!==r&&e.push("#define "+n+" "+r)}return e.join("\n")}(c),M=s.createProgram();if(r.isRawShaderMaterial?((m=[_].filter(me).join("\n")).length>0&&(m+="\n"),(g=[w,_].filter(me).join("\n")).length>0&&(g+="\n")):(m=["precision "+a.precision+" float;","precision "+a.precision+" int;","highp"===a.precision?"#define HIGH_PRECISION":"","#define SHADER_NAME "+i.name,_,a.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+b,"#define MAX_BONES "+a.maxBones,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+d:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMap&&a.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",a.normalMap&&a.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.displacementMap&&a.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.vertexTangents?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexUvs?"#define USE_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.useVertexTexture?"#define BONE_TEXTURE":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&!1===a.flatShading?"#define USE_MORPHNORMALS":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+u:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.logarithmicDepthBuffer&&(o.isWebGL2||e.get("EXT_frag_depth"))?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#ifdef USE_COLOR","\tattribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(me).join("\n"),g=[w,"precision "+a.precision+" float;","precision "+a.precision+" int;","highp"===a.precision?"#define HIGH_PRECISION":"","#define SHADER_NAME "+i.name,_,a.alphaTest?"#define ALPHATEST "+a.alphaTest+(a.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+p:"",a.envMap?"#define "+d:"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMap&&a.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",a.normalMap&&a.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.sheen?"#define USE_SHEEN":"",a.vertexTangents?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexUvs?"#define USE_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+u:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.logarithmicDepthBuffer&&(o.isWebGL2||e.get("EXT_frag_depth"))?"#define USE_LOGDEPTHBUF_EXT":"",(r.extensions&&r.extensions.shaderTextureLOD||a.envMap)&&(o.isWebGL2||e.get("EXT_shader_texture_lod"))?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;",0!==a.toneMapping?"#define TONE_MAPPING":"",0!==a.toneMapping?Es.tonemapping_pars_fragment:"",0!==a.toneMapping?fe("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.outputEncoding||a.mapEncoding||a.matcapEncoding||a.envMapEncoding||a.emissiveMapEncoding?Es.encodings_pars_fragment:"",a.mapEncoding?de("mapTexelToLinear",a.mapEncoding):"",a.matcapEncoding?de("matcapTexelToLinear",a.matcapEncoding):"",a.envMapEncoding?de("envMapTexelToLinear",a.envMapEncoding):"",a.emissiveMapEncoding?de("emissiveMapTexelToLinear",a.emissiveMapEncoding):"",a.outputEncoding?(v="linearToOutputTexel",y=a.outputEncoding,x=ue(y),"vec4 "+v+"( vec4 value ) { return LinearTo"+x[0]+x[1]+"; }"):"",a.depthPacking?"#define DEPTH_PACKING "+r.depthPacking:"","\n"].filter(me).join("\n")),l=ve(l=ge(l=ye(l),a),a),h=ve(h=ge(h=ye(h),a),a),l=xe(l),h=xe(h),o.isWebGL2&&!r.isRawShaderMaterial){var S=!1,T=/^\s*#version\s+300\s+es\s*\n/;r.isShaderMaterial&&null!==l.match(T)&&null!==h.match(T)&&(S=!0,l=l.replace(T,""),h=h.replace(T,"")),m=["#version 300 es\n","#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+m,g=["#version 300 es\n","#define varying in",S?"":"out highp vec4 pc_fragColor;",S?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+g}var E,A,L=g+h,R=he(s,35633,m+l),P=he(s,35632,L);if(s.attachShader(M,R),s.attachShader(M,P),void 0!==r.index0AttributeName?s.bindAttribLocation(M,0,r.index0AttributeName):!0===a.morphTargets&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M),t.debug.checkShaderErrors){var C=s.getProgramInfoLog(M).trim(),O=s.getShaderInfoLog(R).trim(),D=s.getShaderInfoLog(P).trim(),N=!0,I=!0;if(!1===s.getProgramParameter(M,35714)){N=!1;var z=pe(s,R,"vertex"),B=pe(s,P,"fragment");console.error("THREE.WebGLProgram: shader error: ",s.getError(),"35715",s.getProgramParameter(M,35715),"gl.getProgramInfoLog",C,z,B)}else""!==C?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",C):""!==O&&""!==D||(I=!1);I&&(this.diagnostics={runnable:N,material:r,programLog:C,vertexShader:{log:O,prefix:m},fragmentShader:{log:D,prefix:g}})}return s.deleteShader(R),s.deleteShader(P),this.getUniforms=function(){return void 0===E&&(E=new le(s,M)),E},this.getAttributes=function(){return void 0===A&&(A=function(t,e){for(var n={},r=t.getProgramParameter(e,35721),i=0;i<r;i++){var a=t.getActiveAttrib(e,i).name;n[a]=t.getAttribLocation(e,a)}return n}(s,M)),A},this.destroy=function(){s.deleteProgram(M),this.program=void 0},this.name=i.name,this.id=Gs++,this.code=n,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=P,this}function we(t,e,n){function r(t,e){var n;return t?t.isTexture?n=t.encoding:t.isWebGLRenderTarget&&(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),n=t.texture.encoding):n=3e3,3e3===n&&e&&(n=3007),n}var i=[],a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"phong",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},o=["precision","supportsVertexTextures","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","lightMap","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexTangents","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","maxMorphTargets","maxMorphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen"];this.getParameters=function(e,i,o,s,c,l,h){var u=a[e.type],p=h.isSkinnedMesh?function(t){var e=t.skeleton.bones;if(n.floatVertexTextures)return 1024;var r=n.maxVertexUniforms,i=Math.floor((r-20)/4),a=Math.min(i,e.length);return a<e.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+e.length+" bones. This GPU supports "+a+"."),0):a}(h):0,d=n.precision;null!==e.precision&&(d=n.getMaxPrecision(e.precision))!==e.precision&&console.warn("THREE.WebGLProgram.getParameters:",e.precision,"not supported, using",d,"instead.");var f=t.getRenderTarget();return{shaderID:u,precision:d,supportsVertexTextures:n.vertexTextures,outputEncoding:r(f?f.texture:null,t.gammaOutput),map:!!e.map,mapEncoding:r(e.map,t.gammaInput),matcap:!!e.matcap,matcapEncoding:r(e.matcap,t.gammaInput),envMap:!!e.envMap,envMapMode:e.envMap&&e.envMap.mapping,envMapEncoding:r(e.envMap,t.gammaInput),envMapCubeUV:!!e.envMap&&(306===e.envMap.mapping||307===e.envMap.mapping),lightMap:!!e.lightMap,aoMap:!!e.aoMap,emissiveMap:!!e.emissiveMap,emissiveMapEncoding:r(e.emissiveMap,t.gammaInput),bumpMap:!!e.bumpMap,normalMap:!!e.normalMap,objectSpaceNormalMap:1===e.normalMapType,tangentSpaceNormalMap:0===e.normalMapType,clearcoatNormalMap:!!e.clearcoatNormalMap,displacementMap:!!e.displacementMap,roughnessMap:!!e.roughnessMap,metalnessMap:!!e.metalnessMap,specularMap:!!e.specularMap,alphaMap:!!e.alphaMap,gradientMap:!!e.gradientMap,sheen:!!e.sheen,combine:e.combine,vertexTangents:e.normalMap&&e.vertexTangents,vertexColors:e.vertexColors,vertexUvs:!!(e.map||e.bumpMap||e.normalMap||e.specularMap||e.alphaMap||e.emissiveMap||e.roughnessMap||e.metalnessMap||e.clearcoatNormalMap),fog:!!s,useFog:e.fog,fogExp2:s&&s.isFogExp2,flatShading:e.flatShading,sizeAttenuation:e.sizeAttenuation,logarithmicDepthBuffer:n.logarithmicDepthBuffer,skinning:e.skinning&&p>0,maxBones:p,useVertexTexture:n.floatVertexTextures,morphTargets:e.morphTargets,morphNormals:e.morphNormals,maxMorphTargets:t.maxMorphTargets,maxMorphNormals:t.maxMorphNormals,numDirLights:i.directional.length,numPointLights:i.point.length,numSpotLights:i.spot.length,numRectAreaLights:i.rectArea.length,numHemiLights:i.hemi.length,numDirLightShadows:i.directionalShadowMap.length,numPointLightShadows:i.pointShadowMap.length,numSpotLightShadows:i.spotShadowMap.length,numClippingPlanes:c,numClipIntersection:l,dithering:e.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.receiveShadow&&o.length>0,shadowMapType:t.shadowMap.type,toneMapping:e.toneMapped?t.toneMapping:0,physicallyCorrectLights:t.physicallyCorrectLights,premultipliedAlpha:e.premultipliedAlpha,alphaTest:e.alphaTest,doubleSided:2===e.side,flipSided:1===e.side,depthPacking:void 0!==e.depthPacking&&e.depthPacking}},this.getProgramCode=function(e,n){var r=[];if(n.shaderID?r.push(n.shaderID):(r.push(e.fragmentShader),r.push(e.vertexShader)),void 0!==e.defines)for(var i in e.defines)r.push(i),r.push(e.defines[i]);for(var a=0;a<o.length;a++)r.push(n[o[a]]);return r.push(e.onBeforeCompile.toString()),r.push(t.gammaOutput),r.push(t.gammaFactor),r.join()},this.acquireProgram=function(r,a,o,s){for(var c,l=0,h=i.length;l<h;l++){var u=i[l];if(u.code===s){++(c=u).usedTimes;break}}return void 0===c&&(c=new be(t,e,s,r,a,o,n),i.push(c)),c},this.releaseProgram=function(t){if(0==--t.usedTimes){i[i.indexOf(t)]=i[i.length-1],i.pop(),t.destroy()}},this.programs=i}function _e(){var t=new WeakMap;return{get:function(e){var n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,r){t.get(e)[n]=r},dispose:function(){t=new WeakMap}}}function Me(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.program!==e.program?t.program.id-e.program.id:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Se(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Te(){function t(t,r,i,o,s,c){var l=e[n];return void 0===l?(l={id:t.id,object:t,geometry:r,material:i,program:i.program||a,groupOrder:o,renderOrder:t.renderOrder,z:s,group:c},e[n]=l):(l.id=t.id,l.object=t,l.geometry=r,l.material=i,l.program=i.program||a,l.groupOrder=o,l.renderOrder=t.renderOrder,l.z=s,l.group=c),n++,l}var e=[],n=0,r=[],i=[],a={id:-1};return{opaque:r,transparent:i,init:function(){n=0,r.length=0,i.length=0},push:function(e,n,a,o,s,c){var l=t(e,n,a,o,s,c);(!0===a.transparent?i:r).push(l)},unshift:function(e,n,a,o,s,c){var l=t(e,n,a,o,s,c);(!0===a.transparent?i:r).unshift(l)},sort:function(){r.length>1&&r.sort(Me),i.length>1&&i.sort(Se)}}}function Ee(){function t(n){var r=n.target;r.removeEventListener("dispose",t),e.delete(r)}var e=new WeakMap;return{get:function(n,r){var i,a=e.get(n);return void 0===a?(i=new Te,e.set(n,new WeakMap),e.get(n).set(r,i),n.addEventListener("dispose",t)):void 0===(i=a.get(r))&&(i=new Te,a.set(r,i)),i},dispose:function(){e=new WeakMap}}}function Ae(){var t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];var n;switch(e.type){case"DirectionalLight":n={direction:new c,color:new E,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new a};break;case"SpotLight":n={position:new c,direction:new c,color:new E,distance:0,coneCos:0,penumbraCos:0,decay:0,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new a};break;case"PointLight":n={position:new c,color:new E,distance:0,decay:0,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new a,shadowCameraNear:1,shadowCameraFar:1e3};break;case"HemisphereLight":n={direction:new c,skyColor:new E,groundColor:new E};break;case"RectAreaLight":n={color:new E,position:new c,halfWidth:new c,halfHeight:new c}}return t[e.id]=n,n}}}function Le(t,e){return(e.castShadow?1:0)-(t.castShadow?1:0)}function Re(){for(var t=new Ae,e={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],point:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},n=0;n<9;n++)e.probe.push(new c);var r=new c,i=new f,a=new f;return{setup:function(n,o,s){for(var c=0,l=0,h=0,u=0;u<9;u++)e.probe[u].set(0,0,0);var p=0,d=0,f=0,m=0,g=0,v=0,y=0,x=0,b=s.matrixWorldInverse;n.sort(Le),u=0;for(var w=n.length;u<w;u++){var _=n[u],M=_.color,S=_.intensity,T=_.distance,E=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)c+=M.r*S,l+=M.g*S,h+=M.b*S;else if(_.isLightProbe)for(var A=0;A<9;A++)e.probe[A].addScaledVector(_.sh.coefficients[A],S);else if(_.isDirectionalLight){if((R=t.get(_)).color.copy(_.color).multiplyScalar(_.intensity),R.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(b),R.shadow=_.castShadow,_.castShadow){var L=_.shadow;R.shadowBias=L.bias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,e.directionalShadowMap[p]=E,e.directionalShadowMatrix[p]=_.shadow.matrix,v++}e.directional[p]=R,p++}else if(_.isSpotLight)(R=t.get(_)).position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(b),R.color.copy(M).multiplyScalar(S),R.distance=T,R.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(b),R.coneCos=Math.cos(_.angle),R.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),R.decay=_.decay,R.shadow=_.castShadow,_.castShadow&&(L=_.shadow,R.shadowBias=L.bias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,e.spotShadowMap[f]=E,e.spotShadowMatrix[f]=_.shadow.matrix,x++),e.spot[f]=R,f++;else if(_.isRectAreaLight)(R=t.get(_)).color.copy(M).multiplyScalar(S),R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(b),a.identity(),i.copy(_.matrixWorld),i.premultiply(b),a.extractRotation(i),R.halfWidth.set(.5*_.width,0,0),R.halfHeight.set(0,.5*_.height,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),e.rectArea[m]=R,m++;else if(_.isPointLight)(R=t.get(_)).position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(b),R.color.copy(_.color).multiplyScalar(_.intensity),R.distance=_.distance,R.decay=_.decay,R.shadow=_.castShadow,_.castShadow&&(L=_.shadow,R.shadowBias=L.bias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,R.shadowCameraNear=L.camera.near,R.shadowCameraFar=L.camera.far,e.pointShadowMap[d]=E,e.pointShadowMatrix[d]=_.shadow.matrix,y++),e.point[d]=R,d++;else if(_.isHemisphereLight){var R;(R=t.get(_)).direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(b),R.direction.normalize(),R.skyColor.copy(_.color).multiplyScalar(S),R.groundColor.copy(_.groundColor).multiplyScalar(S),e.hemi[g]=R,g++}}e.ambient[0]=c,e.ambient[1]=l,e.ambient[2]=h;var P=e.hash;P.directionalLength===p&&P.pointLength===d&&P.spotLength===f&&P.rectAreaLength===m&&P.hemiLength===g&&P.numDirectionalShadows===v&&P.numPointShadows===y&&P.numSpotShadows===x||(e.directional.length=p,e.spot.length=f,e.rectArea.length=m,e.point.length=d,e.hemi.length=g,e.directionalShadowMap.length=v,e.pointShadowMap.length=y,e.spotShadowMap.length=x,e.directionalShadowMatrix.length=v,e.pointShadowMatrix.length=y,e.spotShadowMatrix.length=x,P.directionalLength=p,P.pointLength=d,P.spotLength=f,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=x,e.version=Us++)},state:e}}function Pe(){var t=new Re,e=[],n=[];return{init:function(){e.length=0,n.length=0},state:{lightsArray:e,shadowsArray:n,lights:t},setupLights:function(r){t.setup(e,n,r)},pushLight:function(t){e.push(t)},pushShadow:function(t){n.push(t)}}}function Ce(){function t(n){var r=n.target;r.removeEventListener("dispose",t),e.delete(r)}var e=new WeakMap;return{get:function(n,r){var i;return!1===e.has(n)?(i=new Pe,e.set(n,new WeakMap),e.get(n).set(r,i),n.addEventListener("dispose",t)):!1===e.get(n).has(r)?(i=new Pe,e.get(n).set(r,i)):i=e.get(n).get(r),i},dispose:function(){e=new WeakMap}}}function Oe(t){C.call(this),this.type="MeshDepthMaterial",this.depthPacking=3200,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.setValues(t)}function De(t){C.call(this),this.type="MeshDistanceMaterial",this.referencePosition=new c,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.lights=!1,this.setValues(t)}function Ne(t,e,n){function r(n,r){var i=e.update(b);v.uniforms.shadow_pass.value=n.map.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(r,null,i,v,b,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value=n.mapSize,y.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(r,null,i,y,b,null)}function i(e,n,r,i,a,o){var s=e.geometry,c=null,l=d,h=e.customDepthMaterial;if(r.isPointLight&&(l=f,h=e.customDistanceMaterial),h)c=h;else{var u=!1;n.morphTargets&&(s&&s.isBufferGeometry?u=s.morphAttributes&&s.morphAttributes.position&&s.morphAttributes.position.length>0:s&&s.isGeometry&&(u=s.morphTargets&&s.morphTargets.length>0)),e.isSkinnedMesh&&!1===n.skinning&&console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",e);var p=0;u&&(p|=1),e.isSkinnedMesh&&n.skinning&&(p|=2),c=l[p]}if(t.localClippingEnabled&&!0===n.clipShadows&&0!==n.clippingPlanes.length){var v=c.uuid,y=n.uuid,x=m[v];void 0===x&&(x={},m[v]=x);var b=x[y];void 0===b&&(b=c.clone(),x[y]=b),c=b}return c.visible=n.visible,c.wireframe=n.wireframe,c.side=3===o?null!=n.shadowSide?n.shadowSide:n.side:null!=n.shadowSide?n.shadowSide:g[n.side],c.clipShadows=n.clipShadows,c.clippingPlanes=n.clippingPlanes,c.clipIntersection=n.clipIntersection,c.wireframeLinewidth=n.wireframeLinewidth,c.linewidth=n.linewidth,r.isPointLight&&c.isMeshDistanceMaterial&&(c.referencePosition.setFromMatrixPosition(r.matrixWorld),c.nearDistance=i,c.farDistance=a),c}function o(n,r,a,c,l){if(!1!==n.visible){if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&3===l)&&(!n.frustumCulled||s.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);var h=e.update(n),u=n.material;if(Array.isArray(u))for(var p=h.groups,d=0,f=p.length;d<f;d++){var m=p[d],g=u[m.materialIndex];if(g&&g.visible){
var v=i(n,g,c,a.near,a.far,l);t.renderBufferDirect(a,null,h,v,n,m)}}else u.visible&&(v=i(n,u,c,a.near,a.far,l),t.renderBufferDirect(a,null,h,v,n,null))}for(var y=n.children,x=0,b=y.length;x<b;x++)o(y[x],r,a,c,l)}}var s=new st,c=new a,l=new a,h=new u,d=new Array(4),f=new Array(4),m={},g={0:1,1:0,2:2},v=new tt({defines:{SAMPLE_RATE:.25,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new a},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n  float mean = 0.0;\n  float squared_mean = 0.0;\n  \n\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy  ) / resolution ) );\n  for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {\n    #ifdef HORIZONAL_PASS\n      vec2 distribution = decodeHalfRGBA ( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );\n      mean += distribution.x;\n      squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n    #else\n      float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0,  i )  * radius ) / resolution ) );\n      mean += depth;\n      squared_mean += depth * depth;\n    #endif\n  }\n  mean = mean * HALF_SAMPLE_RATE;\n  squared_mean = squared_mean * HALF_SAMPLE_RATE;\n  float std_dev = pow( squared_mean - mean * mean, 0.5 );\n  gl_FragColor = encodeHalfRGBA( vec2( mean, std_dev ) );\n}"}),y=v.clone();y.defines.HORIZONAL_PASS=1;var x=new W;x.addAttribute("position",new D(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));for(var b=new q(x,v),w=0;4!==w;++w){var _=0!=(1&w),M=0!=(2&w),S=new Oe({depthPacking:3201,morphTargets:_,skinning:M});d[w]=S;var T=new De({morphTargets:_,skinning:M});f[w]=T}var E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1,this.render=function(e,i,a){if(!1!==E.enabled&&(!1!==E.autoUpdate||!1!==E.needsUpdate)&&0!==e.length){var u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.state;m.setBlending(0),m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);for(var g=0,v=e.length;g<v;g++){var y=e[g],x=y.shadow;if(void 0!==x){c.copy(x.mapSize);var b=x.getFrameExtents();if(c.multiply(b),l.copy(x.mapSize),(c.x>n||c.y>n)&&(console.warn("THREE.WebGLShadowMap:",y,"has shadow exceeding max texture size, reducing"),c.x>n&&(l.x=Math.floor(n/b.x),c.x=l.x*b.x,x.mapSize.x=l.x),c.y>n&&(l.y=Math.floor(n/b.y),c.y=l.y*b.y,x.mapSize.y=l.y)),null===x.map&&!x.isPointLightShadow&&3===this.type){var w={minFilter:1006,magFilter:1006,format:1023};x.map=new p(c.x,c.y,w),x.map.texture.name=y.name+".shadowMap",x.mapPass=new p(c.x,c.y,w),x.camera.updateProjectionMatrix()}null===x.map&&(w={minFilter:1003,magFilter:1003,format:1023},x.map=new p(c.x,c.y,w),x.map.texture.name=y.name+".shadowMap",x.camera.updateProjectionMatrix()),t.setRenderTarget(x.map),t.clear();for(var _=x.getViewportCount(),M=0;M<_;M++){var S=x.getViewport(M);h.set(l.x*S.x,l.y*S.y,l.x*S.z,l.y*S.w),m.viewport(h),x.updateMatrices(y,a,M),s=x.getFrustum(),o(i,a,x.camera,y,this.type)}x.isPointLightShadow||3!==this.type||r(x,a)}else console.warn("THREE.WebGLShadowMap:",y,"has no shadow.")}E.needsUpdate=!1,t.setRenderTarget(u,d,f)}}}function Ie(t,e,n,r){function i(e,n,r){var i=new Uint8Array(4),a=t.createTexture();t.bindTexture(e,a),t.texParameteri(e,10241,9728),t.texParameteri(e,10240,9728);for(var o=0;o<r;o++)t.texImage2D(n+o,0,6408,1,1,0,6408,5121,i);return a}function a(n,i){y[n]=1,0===x[n]&&(t.enableVertexAttribArray(n),x[n]=1),b[n]!==i&&((r.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,i),b[n]=i)}function o(e){!0!==w[e]&&(t.enable(e),w[e]=!0)}function s(e){!1!==w[e]&&(t.disable(e),w[e]=!1)}function c(e,r,i,a,c,l,h,u){if(0!==e){if(S||(o(3042),S=!0),5===e)c=c||r,l=l||i,h=h||a,r===E&&c===R||(t.blendEquationSeparate(n.convert(r),n.convert(c)),E=r,R=c),i===A&&a===L&&l===P&&h===C||(t.blendFuncSeparate(n.convert(i),n.convert(a),n.convert(l),n.convert(h)),A=i,L=a,P=l,C=h),T=e,O=null;else if(e!==T||u!==O){if(100===E&&100===R||(t.blendEquation(32774),E=100,R=100),u)switch(e){case 1:t.blendFuncSeparate(1,771,1,771);break;case 2:t.blendFunc(1,1);break;case 3:t.blendFuncSeparate(0,0,769,771);break;case 4:t.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(770,771,1,771);break;case 2:t.blendFunc(770,1);break;case 3:t.blendFunc(0,769);break;case 4:t.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}A=null,L=null,P=null,C=null,T=e,O=u}}else S&&(s(3042),S=!1)}function l(e){D!==e&&(e?t.frontFace(2304):t.frontFace(2305),D=e)}function h(e){0!==e?(o(2884),e!==N&&(1===e?t.cullFace(1029):2===e?t.cullFace(1028):t.cullFace(1032))):s(2884),N=e}function p(e,n,r){e?(o(32823),z===n&&B===r||(t.polygonOffset(n,r),z=n,B=r)):s(32823)}function d(e){void 0===e&&(e=33984+F-1),V!==e&&(t.activeTexture(e),V=e)}var f=new function(){var e=!1,n=new u,r=null,i=new u(0,0,0,0);return{setMask:function(n){r===n||e||(t.colorMask(n,n,n,n),r=n)},setLocked:function(t){e=t},setClear:function(e,r,a,o,s){!0===s&&(e*=o,r*=o,a*=o),n.set(e,r,a,o),!1===i.equals(n)&&(t.clearColor(e,r,a,o),i.copy(n))},reset:function(){e=!1,r=null,i.set(-1,0,0,0)}}},m=new function(){var e=!1,n=null,r=null,i=null;return{setTest:function(t){t?o(2929):s(2929)},setMask:function(r){n===r||e||(t.depthMask(r),n=r)},setFunc:function(e){if(r!==e){if(e)switch(e){case 0:t.depthFunc(512);break;case 1:t.depthFunc(519);break;case 2:t.depthFunc(513);break;case 3:t.depthFunc(515);break;case 4:t.depthFunc(514);break;case 5:t.depthFunc(518);break;case 6:t.depthFunc(516);break;case 7:t.depthFunc(517);break;default:t.depthFunc(515)}else t.depthFunc(515);r=e}},setLocked:function(t){e=t},setClear:function(e){i!==e&&(t.clearDepth(e),i=e)},reset:function(){e=!1,n=null,r=null,i=null}}},g=new function(){var e=!1,n=null,r=null,i=null,a=null,c=null,l=null,h=null,u=null;return{setTest:function(t){e||(t?o(2960):s(2960))},setMask:function(r){n===r||e||(t.stencilMask(r),n=r)},setFunc:function(e,n,o){r===e&&i===n&&a===o||(t.stencilFunc(e,n,o),r=e,i=n,a=o)},setOp:function(e,n,r){c===e&&l===n&&h===r||(t.stencilOp(e,n,r),c=e,l=n,h=r)},setLocked:function(t){e=t},setClear:function(e){u!==e&&(t.clearStencil(e),u=e)},reset:function(){e=!1,n=null,r=null,i=null,a=null,c=null,l=null,h=null,u=null}}},v=t.getParameter(34921),y=new Uint8Array(v),x=new Uint8Array(v),b=new Uint8Array(v),w={},_=null,M=null,S=null,T=null,E=null,A=null,L=null,R=null,P=null,C=null,O=!1,D=null,N=null,I=null,z=null,B=null,F=t.getParameter(35661),G=!1,U=0,H=t.getParameter(7938);-1!==H.indexOf("WebGL")?(U=parseFloat(/^WebGL\ ([0-9])/.exec(H)[1]),G=U>=1):-1!==H.indexOf("OpenGL ES")&&(U=parseFloat(/^OpenGL\ ES\ ([0-9])/.exec(H)[1]),G=U>=2);var V=null,j={},k=new u,W=new u,q={};return q[3553]=i(3553,3553,1),q[34067]=i(34067,34069,6),f.setClear(0,0,0,1),m.setClear(1),g.setClear(0),o(2929),m.setFunc(3),l(!1),h(1),o(2884),c(0),{buffers:{color:f,depth:m,stencil:g},initAttributes:function(){for(var t=0,e=y.length;t<e;t++)y[t]=0},enableAttribute:function(t){a(t,0)},enableAttributeAndDivisor:a,disableUnusedAttributes:function(){for(var e=0,n=x.length;e!==n;++e)x[e]!==y[e]&&(t.disableVertexAttribArray(e),x[e]=0)},enable:o,disable:s,getCompressedTextureFormats:function(){if(null===_&&(_=[],e.get("WEBGL_compressed_texture_pvrtc")||e.get("WEBGL_compressed_texture_s3tc")||e.get("WEBGL_compressed_texture_etc1")||e.get("WEBGL_compressed_texture_astc")))for(var n=t.getParameter(34467),r=0;r<n.length;r++)_.push(n[r]);return _},useProgram:function(e){return M!==e&&(t.useProgram(e),M=e,!0)},setBlending:c,setMaterial:function(t,e){2===t.side?s(2884):o(2884);var n=1===t.side;e&&(n=!n),l(n),1===t.blending&&!1===t.transparent?c(0):c(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.premultipliedAlpha),m.setFunc(t.depthFunc),m.setTest(t.depthTest),m.setMask(t.depthWrite),f.setMask(t.colorWrite);var r=t.stencilWrite;g.setTest(r),r&&(g.setFunc(t.stencilFunc,t.stencilRef,t.stencilMask),g.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),p(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits)},setFlipSided:l,setCullFace:h,setLineWidth:function(e){e!==I&&(G&&t.lineWidth(e),I=e)},setPolygonOffset:p,setScissorTest:function(t){t?o(3089):s(3089)},activeTexture:d,bindTexture:function(e,n){null===V&&d();var r=j[V];void 0===r&&(r={type:void 0,texture:void 0},j[V]=r),r.type===e&&r.texture===n||(t.bindTexture(e,n||q[e]),r.type=e,r.texture=n)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===k.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),k.copy(e))},viewport:function(e){!1===W.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),W.copy(e))},reset:function(){for(var e=0;e<x.length;e++)1===x[e]&&(t.disableVertexAttribArray(e),x[e]=0);w={},_=null,V=null,j={},M=null,T=null,D=null,N=null,f.reset(),m.reset(),g.reset()}}}function ze(e,n,i,a,o,s,c){function l(t,e){return P?new OffscreenCanvas(t,e):r.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function h(e,n,r,i){var a=1;if((e.width>i||e.height>i)&&(a=i/Math.max(e.width,e.height)),a<1||!0===n){if("undefined"!=typeof HTMLImageElement&&e instanceof HTMLImageElement||"undefined"!=typeof ImageBitmap&&e instanceof ImageBitmap){var o=n?t.floorPowerOfTwo:Math.floor,s=o(a*e.width),c=o(a*e.height);void 0===L&&(L=l(s,c));var h=r?l(s,c):L;return h.width=s,h.height=c,h.getContext("2d").drawImage(e,0,0,s,c),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+s+"x"+c+")."),h}return"data"in e&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+")."),e}return e}function u(e){return t.isPowerOfTwo(e.width)&&t.isPowerOfTwo(e.height)}function p(t,e){return t.generateMipmaps&&e&&1003!==t.minFilter&&1006!==t.minFilter}function d(t,n,r,i){e.generateMipmap(t),a.get(n).__maxMipLevel=Math.log(Math.max(r,i))*Math.LOG2E}function f(t,e){if(!o.isWebGL2)return t;var r=t;return 6403===t&&(5126===e&&(r=33326),5131===e&&(r=33325),5121===e&&(r=33321)),6407===t&&(5126===e&&(r=34837),5131===e&&(r=34843),5121===e&&(r=32849)),6408===t&&(5126===e&&(r=34836),5131===e&&(r=34842),5121===e&&(r=32856)),33325===r||33326===r||34842===r||34836===r?n.get("EXT_color_buffer_float"):34843!==r&&34837!==r||console.warn("THREE.WebGLRenderer: Floating point textures with RGB format not supported. Please use RGBA instead."),r}function m(t){return 1003===t||1004===t||1005===t?9728:9729}function g(t){var n=t.target;n.removeEventListener("dispose",g),function(t){var n=a.get(t);void 0!==n.__webglInit&&(e.deleteTexture(n.__webglTexture),a.remove(t))}(n),n.isVideoTexture&&R.delete(n),c.memory.textures--}function v(t){var n=t.target;n.removeEventListener("dispose",v),function(t){var n=a.get(t),r=a.get(t.texture);if(t){if(void 0!==r.__webglTexture&&e.deleteTexture(r.__webglTexture),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLRenderTargetCube)for(var i=0;i<6;i++)e.deleteFramebuffer(n.__webglFramebuffer[i]),n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[i]);else e.deleteFramebuffer(n.__webglFramebuffer),n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer);a.remove(t.texture),a.remove(t)}}(n),c.memory.textures--}function y(t,e){var n=a.get(t);if(t.isVideoTexture&&function(t){var e=c.render.frame;R.get(t)!==e&&(R.set(t,e),t.update())}(t),t.version>0&&n.__version!==t.version){var r=t.image;if(void 0===r)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else{if(!1!==r.complete)return void M(n,t,e);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}i.activeTexture(33984+e),i.bindTexture(3553,n.__webglTexture)}function x(t,n){if(6===t.image.length){var r=a.get(t);if(t.version>0&&r.__version!==t.version){_(r,t),i.activeTexture(33984+n),i.bindTexture(34067,r.__webglTexture),e.pixelStorei(37440,t.flipY);for(var c=t&&t.isCompressedTexture,l=t.image[0]&&t.image[0].isDataTexture,m=[],g=0;g<6;g++)m[g]=c||l?l?t.image[g].image:t.image[g]:h(t.image[g],!1,!0,o.maxCubemapSize);var v,y=m[0],x=u(y)||o.isWebGL2,b=s.convert(t.format),M=s.convert(t.type),S=f(b,M);if(w(34067,t,x),c){for(g=0;g<6;g++){v=m[g].mipmaps;for(var T=0;T<v.length;T++){var E=v[T];1023!==t.format&&1022!==t.format?i.getCompressedTextureFormats().indexOf(b)>-1?i.compressedTexImage2D(34069+g,T,S,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):i.texImage2D(34069+g,T,S,E.width,E.height,0,b,M,E.data)}}r.__maxMipLevel=v.length-1}else{for(v=t.mipmaps,g=0;g<6;g++)if(l)for(i.texImage2D(34069+g,0,S,m[g].width,m[g].height,0,b,M,m[g].data),T=0;T<v.length;T++){var A=(E=v[T]).image[g].image;i.texImage2D(34069+g,T+1,S,A.width,A.height,0,b,M,A.data)}else for(i.texImage2D(34069+g,0,S,b,M,m[g]),T=0;T<v.length;T++)E=v[T],i.texImage2D(34069+g,T+1,S,b,M,E.image[g]);r.__maxMipLevel=v.length}p(t,x)&&d(34067,t,y.width,y.height),r.__version=t.version,t.onUpdate&&t.onUpdate(t)}else i.activeTexture(33984+n),i.bindTexture(34067,r.__webglTexture)}}function b(t,e){i.activeTexture(33984+e),i.bindTexture(34067,a.get(t).__webglTexture)}function w(t,r,i){var c;if(i?(e.texParameteri(t,10242,s.convert(r.wrapS)),e.texParameteri(t,10243,s.convert(r.wrapT)),32879!==t&&35866!==t||e.texParameteri(t,32882,s.convert(r.wrapR)),e.texParameteri(t,10240,s.convert(r.magFilter)),e.texParameteri(t,10241,s.convert(r.minFilter))):(e.texParameteri(t,10242,33071),e.texParameteri(t,10243,33071),32879!==t&&35866!==t||e.texParameteri(t,32882,33071),1001===r.wrapS&&1001===r.wrapT||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(t,10240,m(r.magFilter)),e.texParameteri(t,10241,m(r.minFilter)),1003!==r.minFilter&&1006!==r.minFilter&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),c=n.get("EXT_texture_filter_anisotropic")){if(1015===r.type&&null===n.get("OES_texture_float_linear"))return;if(1016===r.type&&null===(o.isWebGL2||n.get("OES_texture_half_float_linear")))return;(r.anisotropy>1||a.get(r).__currentAnisotropy)&&(e.texParameterf(t,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy)}}function _(t,n){void 0===t.__webglInit&&(t.__webglInit=!0,n.addEventListener("dispose",g),t.__webglTexture=e.createTexture(),c.memory.textures++)}function M(t,n,r){var a=3553;n.isDataTexture2DArray&&(a=35866),n.isDataTexture3D&&(a=32879),_(t,n),i.activeTexture(33984+r),i.bindTexture(a,t.__webglTexture),e.pixelStorei(37440,n.flipY),e.pixelStorei(37441,n.premultiplyAlpha),e.pixelStorei(3317,n.unpackAlignment);var c=function(t){return!o.isWebGL2&&(1001!==t.wrapS||1001!==t.wrapT||1003!==t.minFilter&&1006!==t.minFilter)}(n)&&!1===u(n.image),l=h(n.image,c,!1,o.maxTextureSize),m=u(l)||o.isWebGL2,g=s.convert(n.format),v=s.convert(n.type),y=f(g,v);w(a,n,m);var x,b=n.mipmaps;if(n.isDepthTexture){if(y=6402,1015===n.type){if(!o.isWebGL2)throw new Error("Float Depth Texture only supported in WebGL2.0");y=36012}else o.isWebGL2&&(y=33189);1026===n.format&&6402===y&&1012!==n.type&&1014!==n.type&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),n.type=1012,v=s.convert(n.type)),1027===n.format&&(y=34041,1020!==n.type&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),n.type=1020,v=s.convert(n.type))),i.texImage2D(3553,0,y,l.width,l.height,0,g,v,null)}else if(n.isDataTexture)if(b.length>0&&m){for(var M=0,S=b.length;M<S;M++)x=b[M],i.texImage2D(3553,M,y,x.width,x.height,0,g,v,x.data);n.generateMipmaps=!1,t.__maxMipLevel=b.length-1}else i.texImage2D(3553,0,y,l.width,l.height,0,g,v,l.data),t.__maxMipLevel=0;else if(n.isCompressedTexture){for(M=0,S=b.length;M<S;M++)x=b[M],1023!==n.format&&1022!==n.format?i.getCompressedTextureFormats().indexOf(g)>-1?i.compressedTexImage2D(3553,M,y,x.width,x.height,0,x.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):i.texImage2D(3553,M,y,x.width,x.height,0,g,v,x.data);t.__maxMipLevel=b.length-1}else if(n.isDataTexture2DArray)i.texImage3D(35866,0,y,l.width,l.height,l.depth,0,g,v,l.data),t.__maxMipLevel=0;else if(n.isDataTexture3D)i.texImage3D(32879,0,y,l.width,l.height,l.depth,0,g,v,l.data),t.__maxMipLevel=0;else if(b.length>0&&m){for(M=0,S=b.length;M<S;M++)x=b[M],i.texImage2D(3553,M,y,g,v,x);n.generateMipmaps=!1,t.__maxMipLevel=b.length-1}else i.texImage2D(3553,0,y,g,v,l),t.__maxMipLevel=0;p(n,m)&&d(3553,n,l.width,l.height),t.__version=n.version,n.onUpdate&&n.onUpdate(n)}function S(t,n,r,o){var c=s.convert(n.texture.format),l=s.convert(n.texture.type),h=f(c,l);i.texImage2D(o,0,h,n.width,n.height,0,c,l,null),e.bindFramebuffer(36160,t),e.framebufferTexture2D(36160,r,o,a.get(n.texture).__webglTexture,0),e.bindFramebuffer(36160,null)}function T(t,n,r){if(e.bindRenderbuffer(36161,t),n.depthBuffer&&!n.stencilBuffer){if(r){var i=A(n);e.renderbufferStorageMultisample(36161,i,33189,n.width,n.height)}else e.renderbufferStorage(36161,33189,n.width,n.height);e.framebufferRenderbuffer(36160,36096,36161,t)}else if(n.depthBuffer&&n.stencilBuffer)r?(i=A(n),e.renderbufferStorageMultisample(36161,i,35056,n.width,n.height)):e.renderbufferStorage(36161,34041,n.width,n.height),e.framebufferRenderbuffer(36160,33306,36161,t);else{var a=f(s.convert(n.texture.format),s.convert(n.texture.type));r?(i=A(n),e.renderbufferStorageMultisample(36161,i,a,n.width,n.height)):e.renderbufferStorage(36161,a,n.width,n.height)}e.bindRenderbuffer(36161,null)}function E(t){var n=a.get(t),r=!0===t.isWebGLRenderTargetCube;if(t.depthTexture){if(r)throw new Error("target.depthTexture not supported in Cube render targets");!function(t,n){if(n&&n.isWebGLRenderTargetCube)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,t),!n.depthTexture||!n.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");a.get(n.depthTexture).__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),y(n.depthTexture,0);var r=a.get(n.depthTexture).__webglTexture;if(1026===n.depthTexture.format)e.framebufferTexture2D(36160,36096,3553,r,0);else{if(1027!==n.depthTexture.format)throw new Error("Unknown depthTexture format");e.framebufferTexture2D(36160,33306,3553,r,0)}}(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(var i=0;i<6;i++)e.bindFramebuffer(36160,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]=e.createRenderbuffer(),T(n.__webglDepthbuffer[i],t)}else e.bindFramebuffer(36160,n.__webglFramebuffer),n.__webglDepthbuffer=e.createRenderbuffer(),T(n.__webglDepthbuffer,t);e.bindFramebuffer(36160,null)}function A(t){return o.isWebGL2&&t.isWebGLMultisampleRenderTarget?Math.min(o.maxSamples,t.samples):0}var L,R=new WeakMap,P="undefined"!=typeof OffscreenCanvas,C=0,O=!1,D=!1;this.allocateTextureUnit=function(){var t=C;return t>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+o.maxTextures),C+=1,t},this.resetTextureUnits=function(){C=0},this.setTexture2D=y,this.setTexture2DArray=function(t,e){var n=a.get(t);t.version>0&&n.__version!==t.version?M(n,t,e):(i.activeTexture(33984+e),i.bindTexture(35866,n.__webglTexture))},this.setTexture3D=function(t,e){var n=a.get(t);t.version>0&&n.__version!==t.version?M(n,t,e):(i.activeTexture(33984+e),i.bindTexture(32879,n.__webglTexture))},this.setTextureCube=x,this.setTextureCubeDynamic=b,this.setupRenderTarget=function(t){var n=a.get(t),r=a.get(t.texture);t.addEventListener("dispose",v),r.__webglTexture=e.createTexture(),c.memory.textures++;var l=!0===t.isWebGLRenderTargetCube,h=!0===t.isWebGLMultisampleRenderTarget,m=u(t)||o.isWebGL2;if(l){n.__webglFramebuffer=[];for(var g=0;g<6;g++)n.__webglFramebuffer[g]=e.createFramebuffer()}else if(n.__webglFramebuffer=e.createFramebuffer(),h)if(o.isWebGL2){n.__webglMultisampledFramebuffer=e.createFramebuffer(),n.__webglColorRenderbuffer=e.createRenderbuffer(),e.bindRenderbuffer(36161,n.__webglColorRenderbuffer);var y=f(s.convert(t.texture.format),s.convert(t.texture.type)),x=A(t);e.renderbufferStorageMultisample(36161,x,y,t.width,t.height),e.bindFramebuffer(36160,n.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(36160,36064,36161,n.__webglColorRenderbuffer),e.bindRenderbuffer(36161,null),t.depthBuffer&&(n.__webglDepthRenderbuffer=e.createRenderbuffer(),T(n.__webglDepthRenderbuffer,t,!0)),e.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(l){for(i.bindTexture(34067,r.__webglTexture),w(34067,t.texture,m),g=0;g<6;g++)S(n.__webglFramebuffer[g],t,36064,34069+g);p(t.texture,m)&&d(34067,t.texture,t.width,t.height),i.bindTexture(34067,null)}else i.bindTexture(3553,r.__webglTexture),w(3553,t.texture,m),S(n.__webglFramebuffer,t,36064,3553),p(t.texture,m)&&d(3553,t.texture,t.width,t.height),i.bindTexture(3553,null);t.depthBuffer&&E(t)},this.updateRenderTargetMipmap=function(t){var e=t.texture;if(p(e,u(t)||o.isWebGL2)){var n=t.isWebGLRenderTargetCube?34067:3553,r=a.get(e).__webglTexture;i.bindTexture(n,r),d(n,e,t.width,t.height),i.bindTexture(n,null)}},this.updateMultisampleRenderTarget=function(t){if(t.isWebGLMultisampleRenderTarget)if(o.isWebGL2){var n=a.get(t);e.bindFramebuffer(36008,n.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,n.__webglFramebuffer);var r=t.width,i=t.height,s=16384;t.depthBuffer&&(s|=256),t.stencilBuffer&&(s|=1024),e.blitFramebuffer(0,0,r,i,0,0,r,i,s,9728)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")},this.safeSetTexture2D=function(t,e){t&&t.isWebGLRenderTarget&&(!1===O&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),O=!0),t=t.texture),y(t,e)},this.safeSetTextureCube=function(t,e){t&&t.isWebGLRenderTargetCube&&(!1===D&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),D=!0),t=t.texture),t&&t.isCubeTexture||Array.isArray(t.image)&&6===t.image.length?x(t,e):b(t,e)}}function Be(t,e,n){return{convert:function(t){var r;if(1e3===t)return 10497;if(1001===t)return 33071;if(1002===t)return 33648;if(1003===t)return 9728;if(1004===t)return 9984;if(1005===t)return 9986;if(1006===t)return 9729;if(1007===t)return 9985;if(1008===t)return 9987;if(1009===t)return 5121;if(1017===t)return 32819;if(1018===t)return 32820;if(1019===t)return 33635;if(1010===t)return 5120;if(1011===t)return 5122;if(1012===t)return 5123;if(1013===t)return 5124;if(1014===t)return 5125;if(1015===t)return 5126;if(1016===t){if(n.isWebGL2)return 5131;if(null!==(r=e.get("OES_texture_half_float")))return r.HALF_FLOAT_OES}if(1021===t)return 6406;if(1022===t)return 6407;if(1023===t)return 6408;if(1024===t)return 6409;if(1025===t)return 6410;if(1026===t)return 6402;if(1027===t)return 34041;if(1028===t)return 6403;if(100===t)return 32774;if(101===t)return 32778;if(102===t)return 32779;if(200===t)return 0;if(201===t)return 1;if(202===t)return 768;if(203===t)return 769;if(204===t)return 770;if(205===t)return 771;if(206===t)return 772;if(207===t)return 773;if(208===t)return 774;if(209===t)return 775;if(210===t)return 776;if((33776===t||33777===t||33778===t||33779===t)&&null!==(r=e.get("WEBGL_compressed_texture_s3tc"))){if(33776===t)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(33777===t)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(33778===t)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(33779===t)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if((35840===t||35841===t||35842===t||35843===t)&&null!==(r=e.get("WEBGL_compressed_texture_pvrtc"))){if(35840===t)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(35841===t)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(35842===t)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(35843===t)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(36196===t&&null!==(r=e.get("WEBGL_compressed_texture_etc1")))return r.COMPRESSED_RGB_ETC1_WEBGL;if((37808===t||37809===t||37810===t||37811===t||37812===t||37813===t||37814===t||37815===t||37816===t||37817===t||37818===t||37819===t||37820===t||37821===t)&&null!==(r=e.get("WEBGL_compressed_texture_astc")))return t;if(103===t||104===t){if(n.isWebGL2){if(103===t)return 32775;if(104===t)return 32776}if(null!==(r=e.get("EXT_blend_minmax"))){if(103===t)return r.MIN_EXT;if(104===t)return r.MAX_EXT}}if(1020===t){if(n.isWebGL2)return 34042;if(null!==(r=e.get("WEBGL_depth_texture")))return r.UNSIGNED_INT_24_8_WEBGL}return 0}}}function Fe(){v.call(this),this.type="Group"}function Ge(t){nt.call(this),this.cameras=t||[]}function Ue(t,e,n){Vs.setFromMatrixPosition(e.matrixWorld),js.setFromMatrixPosition(n.matrixWorld);var r=Vs.distanceTo(js),i=e.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],h=(i[8]-1)/i[0],u=(a[8]+1)/a[0],p=o*h,d=o*u,f=r/(-h+u),m=f*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(m),t.translateZ(f),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.getInverse(t.matrixWorld);var g=o+f,v=s+f,y=p-m,x=d+(r-m),b=c*s/v*g,w=l*s/v*g;t.projectionMatrix.makePerspective(y,x,b,w,g,v)}function He(t){function e(){return null!==d&&!0===d.isPresenting}function n(){if(e()){var n=d.getEyeParameters("left");l=2*n.renderWidth*b,h=n.renderHeight*b,L=t.getPixelRatio(),t.getSize(R),t.setDrawingBufferSize(l,h,1),T.viewport.set(0,0,l/2,h),E.viewport.set(l/2,0,l/2,h),C.start(),p.dispatchEvent({type:"sessionstart"})}else p.enabled&&t.setDrawingBufferSize(R.width,R.height,L),C.stop(),p.dispatchEvent({type:"sessionend"})}function r(t){for(var e=navigator.getGamepads&&navigator.getGamepads(),n=0,r=0,i=e.length;n<i;n++){var a=e[n];if(a&&("Daydream Controller"===a.id||"Gear VR Controller"===a.id||"Oculus Go Controller"===a.id||"OpenVR Gamepad"===a.id||a.id.startsWith("Oculus Touch")||a.id.startsWith("HTC Vive Focus")||a.id.startsWith("Spatial Controller"))){if(r===t)return a;r++}}}function s(t,e){null!==e&&4===e.length&&t.set(e[0]*l,e[1]*h,e[2]*l,e[3]*h)}var l,h,p=this,d=null,m=null,g=null,v=[],y=new f,x=new f,b=1,w="local-floor";void 0!==i&&"VRFrameData"in i&&(m=new i.VRFrameData,i.addEventListener("vrdisplaypresentchange",n,!1));var _=new f,M=new o,S=new c,T=new nt;T.viewport=new u,T.layers.enable(1);var E=new nt;E.viewport=new u,E.layers.enable(2);var A=new Ge([T,E]);A.layers.enable(1),A.layers.enable(2);var L,R=new a,P=[];this.enabled=!1,this.getController=function(t){var e=v[t];return void 0===e&&((e=new Fe).matrixAutoUpdate=!1,e.visible=!1,v[t]=e),e},this.getDevice=function(){return d},this.setDevice=function(t){void 0!==t&&(d=t),C.setContext(t)},this.setFramebufferScaleFactor=function(t){b=t},this.setReferenceSpaceType=function(t){w=t},this.setPoseTarget=function(t){void 0!==t&&(g=t)},this.getCamera=function(t){var n="local-floor"===w?1.6:0;if(!1===e())return t.position.set(0,n,0),t.rotation.set(0,0,0),t;if(d.depthNear=t.near,d.depthFar=t.far,d.getFrameData(m),"local-floor"===w){var i=d.stageParameters;i?y.fromArray(i.sittingToStandingTransform):y.makeTranslation(0,n,0)}var a=m.pose,o=null!==g?g:t;o.matrix.copy(y),o.matrix.decompose(o.position,o.quaternion,o.scale),null!==a.orientation&&(M.fromArray(a.orientation),o.quaternion.multiply(M)),null!==a.position&&(M.setFromRotationMatrix(y),S.fromArray(a.position),S.applyQuaternion(M),o.position.add(S)),o.updateMatrixWorld(),T.near=t.near,E.near=t.near,T.far=t.far,E.far=t.far,T.matrixWorldInverse.fromArray(m.leftViewMatrix),E.matrixWorldInverse.fromArray(m.rightViewMatrix),x.getInverse(y),"local-floor"===w&&(T.matrixWorldInverse.multiply(x),E.matrixWorldInverse.multiply(x));var c=o.parent;null!==c&&(_.getInverse(c.matrixWorld),T.matrixWorldInverse.multiply(_),E.matrixWorldInverse.multiply(_)),T.matrixWorld.getInverse(T.matrixWorldInverse),E.matrixWorld.getInverse(E.matrixWorldInverse),T.projectionMatrix.fromArray(m.leftProjectionMatrix),E.projectionMatrix.fromArray(m.rightProjectionMatrix),Ue(A,T,E);var l=d.getLayers();if(l.length){var h=l[0];s(T.viewport,h.leftBounds),s(E.viewport,h.rightBounds)}return function(){for(var t=0;t<v.length;t++){var e=v[t],n=r(t);if(void 0!==n&&void 0!==n.pose){if(null===n.pose)return;var i=n.pose;!1===i.hasPosition&&e.position.set(.2,-.6,-.05),null!==i.position&&e.position.fromArray(i.position),null!==i.orientation&&e.quaternion.fromArray(i.orientation),e.matrix.compose(e.position,e.quaternion,e.scale),e.matrix.premultiply(y),e.matrix.decompose(e.position,e.quaternion,e.scale),e.matrixWorldNeedsUpdate=!0,e.visible=!0;var a="Daydream Controller"===n.id?0:1;void 0===P[t]&&(P[t]=!1),P[t]!==n.buttons[a].pressed&&(P[t]=n.buttons[a].pressed,!0===P[t]?e.dispatchEvent({type:"selectstart"}):(e.dispatchEvent({type:"selectend"}),e.dispatchEvent({type:"select"})))}else e.visible=!1}}(),A},this.getStandingMatrix=function(){return y},this.isPresenting=e;var C=new ct;this.setAnimationLoop=function(t){C.setAnimationLoop(t),e()&&C.start()},this.submitFrame=function(){e()&&d.submitFrame()},this.dispose=function(){void 0!==i&&i.removeEventListener("vrdisplaypresentchange",n)},this.setFrameOfReferenceType=function(){console.warn("THREE.WebVRManager: setFrameOfReferenceType() has been deprecated.")}}function Ve(t,e){function n(){return null!==c&&null!==l}function r(t){for(var e=0;e<d.length;e++)m[e]===t.inputSource&&d[e].dispatchEvent({type:t.type})}function i(){t.setFramebuffer(null),t.setRenderTarget(t.getRenderTarget()),b.stop(),s.dispatchEvent({type:"sessionend"})}function a(t){l=t,b.setContext(c),b.start(),s.dispatchEvent({type:"sessionstart"})}function o(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.getInverse(t.matrixWorld)}var s=this,c=null,l=null,h="local-floor",p=null,d=[],m=[],g=new nt;g.layers.enable(1),g.viewport=new u;var v=new nt;v.layers.enable(2),v.viewport=new u;var y=new Ge([g,v]);y.layers.enable(1),y.layers.enable(2),this.enabled=!1,this.getController=function(t){var e=d[t];return void 0===e&&((e=new Fe).matrixAutoUpdate=!1,e.visible=!1,d[t]=e),e},this.setFramebufferScaleFactor=function(t){},this.setReferenceSpaceType=function(t){h=t},this.getSession=function(){return c},this.setSession=function(t){null!==(c=t)&&(c.addEventListener("select",r),c.addEventListener("selectstart",r),c.addEventListener("selectend",r),c.addEventListener("end",i),c.updateRenderState({baseLayer:new XRWebGLLayer(c,e)}),c.requestReferenceSpace(h).then(a),m=c.inputSources,c.addEventListener("inputsourceschange",function(){m=c.inputSources,console.log(m);for(var t=0;t<d.length;t++)d[t].userData.inputSource=m[t]}))},this.getCamera=function(t){if(n()){var e=t.parent,r=y.cameras;o(y,e);for(var i=0;i<r.length;i++)o(r[i],e);t.matrixWorld.copy(y.matrixWorld);for(var a=t.children,s=(i=0,a.length);i<s;i++)a[i].updateMatrixWorld(!0);return Ue(y,g,v),y}return t},this.isPresenting=n;var x=null,b=new ct;b.setAnimationLoop(function(e,n){if(null!==(p=n.getViewerPose(l))){var r=p.views,i=c.renderState.baseLayer
;t.setFramebuffer(i.framebuffer);for(var a=0;a<r.length;a++){var o=r[a],s=i.getViewport(o),h=o.transform.inverse.matrix,u=y.cameras[a];u.matrix.fromArray(h).getInverse(u.matrix),u.projectionMatrix.fromArray(o.projectionMatrix),u.viewport.set(s.x,s.y,s.width,s.height),0===a&&y.matrix.copy(u.matrix)}}for(a=0;a<d.length;a++){var f=d[a],g=m[a];if(g){var v=n.getPose(g.targetRaySpace,l);if(null!==v){f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.visible=!0;continue}}f.visible=!1}x&&x(e)}),this.setAnimationLoop=function(t){x=t},this.dispose=function(){},this.getStandingMatrix=function(){return console.warn("THREE.WebXRManager: getStandingMatrix() is no longer needed."),new f},this.getDevice=function(){console.warn("THREE.WebXRManager: getDevice() has been deprecated.")},this.setDevice=function(){console.warn("THREE.WebXRManager: setDevice() has been deprecated.")},this.setFrameOfReferenceType=function(){console.warn("THREE.WebXRManager: setFrameOfReferenceType() has been deprecated.")},this.submitFrame=function(){}}function je(e){function n(){return null===it?Rt:1}function o(){I=new gt(N),(z=new ft(N,I,e)).isWebGL2||(I.get("WEBGL_depth_texture"),I.get("OES_texture_float"),I.get("OES_texture_half_float"),I.get("OES_texture_half_float_linear"),I.get("OES_standard_derivatives"),I.get("OES_element_index_uint"),I.get("ANGLE_instanced_arrays")),I.get("OES_texture_float_linear"),Q=new Be(N,I,z),(B=new Ie(N,I,Q,z)).scissor(Tt.copy(Ct).multiplyScalar(Rt).floor()),B.viewport(St.copy(Pt).multiplyScalar(Rt).floor()),F=new xt(N),G=new _e,U=new ze(N,I,B,G,z,Q,F),H=new lt(N),V=new vt(N,H,F),j=new _t(V,F),Y=new wt(N),k=new we($,I,z),W=new Ee,q=new Ce,X=new pt($,B,j,L),J=new dt(N,I,F,z),Z=new yt(N,I,F,z),F.programs=k.programs,$.capabilities=z,$.extensions=I,$.properties=G,$.renderLists=W,$.state=B,$.info=F}function s(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),tt=!0}function l(){console.log("THREE.WebGLRenderer: Context Restored."),tt=!1,o()}function h(t){var e=t.target;e.removeEventListener("dispose",h),function(t){p(t),G.remove(t)}(e)}function p(t){var e=G.get(t).program;t.program=void 0,void 0!==e&&k.releaseProgram(e)}function d(t,e,n,r){if(!1!==t.visible){if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)D.pushLight(t),t.castShadow&&D.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||Dt.intersectsSprite(t)){r&&Ft.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Bt);var i=j.update(t);(a=t.material).visible&&O.push(t,i,a,n,Ft.z,null)}}else if(t.isImmediateRenderObject)r&&Ft.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Bt),O.push(t,null,t.material,n,Ft.z,null);else if((t.isMesh||t.isLine||t.isPoints)&&(t.isSkinnedMesh&&t.skeleton.update(),!t.frustumCulled||Dt.intersectsObject(t))){r&&Ft.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Bt),i=j.update(t);var a=t.material;if(Array.isArray(a))for(var o=i.groups,s=0,c=o.length;s<c;s++){var l=o[s],h=a[l.materialIndex];h&&h.visible&&O.push(t,i,h,n,Ft.z,l)}else a.visible&&O.push(t,i,a,n,Ft.z,null)}var u=t.children;for(s=0,c=u.length;s<c;s++)d(u[s],e,n,r)}}function m(t,e,n,r){for(var i=0,a=t.length;i<a;i++){var o=t[i],s=o.object,c=o.geometry,l=void 0===r?o.material:r,h=o.group;if(n.isArrayCamera){Mt=n;for(var u=n.cameras,p=0,d=u.length;p<d;p++){var f=u[p];s.layers.test(f.layers)&&(B.viewport(St.copy(f.viewport)),D.setupLights(f),g(s,e,f,c,l,h))}}else Mt=null,g(s,e,n,c,l,h)}}function g(t,e,n,r,i,a){if(t.onBeforeRender($,e,n,r,i,a),D=q.get(e,Mt||n),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),t.isImmediateRenderObject){B.setMaterial(i);var o=y(n,e.fog,i,t);ut.geometry=null,ut.program=null,ut.wireframe=!1,function(t,e){t.render(function(t){$.renderBufferImmediate(t,e)})}(t,o)}else $.renderBufferDirect(n,e.fog,r,i,t,a);t.onAfterRender($,e,n,r,i,a),D=q.get(e,Mt||n)}function v(t,e,n){var r=G.get(t),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=k.getParameters(t,i.state,a,e,Nt.numPlanes,Nt.numIntersection,n),c=k.getProgramCode(t,s),l=r.program,u=!0;if(void 0===l)t.addEventListener("dispose",h);else if(l.code!==c)p(t);else if(r.lightsStateVersion!==o)r.lightsStateVersion=o,u=!1;else{if(void 0!==s.shaderID)return;u=!1}if(u){if(s.shaderID){var d=Ls[s.shaderID];r.shader={name:t.type,uniforms:K(d.uniforms),vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}}else r.shader={name:t.type,uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader};t.onBeforeCompile(r.shader,$),c=k.getProgramCode(t,s),l=k.acquireProgram(t,r.shader,s,c),r.program=l,t.program=l}var f=l.getAttributes();if(t.morphTargets){t.numSupportedMorphTargets=0;for(var m=0;m<$.maxMorphTargets;m++)f["morphTarget"+m]>=0&&t.numSupportedMorphTargets++}if(t.morphNormals)for(t.numSupportedMorphNormals=0,m=0;m<$.maxMorphNormals;m++)f["morphNormal"+m]>=0&&t.numSupportedMorphNormals++;var g=r.shader.uniforms;(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(r.numClippingPlanes=Nt.numPlanes,r.numIntersection=Nt.numIntersection,g.clippingPlanes=Nt.uniform),r.fog=e,r.lightsStateVersion=o,t.lights&&(g.ambientLightColor.value=i.state.ambient,g.lightProbe.value=i.state.probe,g.directionalLights.value=i.state.directional,g.spotLights.value=i.state.spot,g.rectAreaLights.value=i.state.rectArea,g.pointLights.value=i.state.point,g.hemisphereLights.value=i.state.hemi,g.directionalShadowMap.value=i.state.directionalShadowMap,g.directionalShadowMatrix.value=i.state.directionalShadowMatrix,g.spotShadowMap.value=i.state.spotShadowMap,g.spotShadowMatrix.value=i.state.spotShadowMatrix,g.pointShadowMap.value=i.state.pointShadowMap,g.pointShadowMatrix.value=i.state.pointShadowMatrix);var v=r.program.getUniforms(),y=le.seqWithValue(v.seq,g);r.uniformsList=y}function y(e,n,r,i){U.resetTextureUnits();var a=G.get(r),o=D.state.lights;if(It&&(zt||e!==bt)){var s=e===bt&&r.id===ht;Nt.setState(r.clippingPlanes,r.clipIntersection,r.clipShadows,e,a,s)}!1===r.needsUpdate&&(void 0===a.program||r.fog&&a.fog!==n||r.lights&&a.lightsStateVersion!==o.state.version?r.needsUpdate=!0:void 0===a.numClippingPlanes||a.numClippingPlanes===Nt.numPlanes&&a.numIntersection===Nt.numIntersection||(r.needsUpdate=!0)),r.needsUpdate&&(v(r,n,i),r.needsUpdate=!1);var c,l,h=!1,u=!1,p=!1,d=a.program,f=d.getUniforms(),m=a.shader.uniforms;if(B.useProgram(d.program)&&(h=!0,u=!0,p=!0),r.id!==ht&&(ht=r.id,u=!0),h||bt!==e){if(f.setValue(N,"projectionMatrix",e.projectionMatrix),z.logarithmicDepthBuffer&&f.setValue(N,"logDepthBufFC",2/(Math.log(e.far+1)/Math.LN2)),bt!==e&&(bt=e,u=!0,p=!0),r.isShaderMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.envMap){var g=f.map.cameraPosition;void 0!==g&&g.setValue(N,Ft.setFromMatrixPosition(e.matrixWorld))}(r.isMeshPhongMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial||r.skinning)&&f.setValue(N,"viewMatrix",e.matrixWorldInverse)}if(r.skinning){f.setOptional(N,i,"bindMatrix"),f.setOptional(N,i,"bindMatrixInverse");var y=i.skeleton;if(y){var _=y.bones;if(z.floatVertexTextures){if(void 0===y.boneTexture){var M=Math.sqrt(4*_.length);M=t.ceilPowerOfTwo(M),M=Math.max(M,4);var S=new Float32Array(M*M*4);S.set(y.boneMatrices);var T=new at(S,M,M,1023,1015);T.needsUpdate=!0,y.boneMatrices=S,y.boneTexture=T,y.boneTextureSize=M}f.setValue(N,"boneTexture",y.boneTexture,U),f.setValue(N,"boneTextureSize",y.boneTextureSize)}else f.setOptional(N,y,"boneMatrices")}}return u&&(f.setValue(N,"toneMappingExposure",$.toneMappingExposure),f.setValue(N,"toneMappingWhitePoint",$.toneMappingWhitePoint),r.lights&&(l=p,(c=m).ambientLightColor.needsUpdate=l,c.lightProbe.needsUpdate=l,c.directionalLights.needsUpdate=l,c.pointLights.needsUpdate=l,c.spotLights.needsUpdate=l,c.rectAreaLights.needsUpdate=l,c.hemisphereLights.needsUpdate=l),n&&r.fog&&function(t,e){t.fogColor.value.copy(e.color),e.isFog?(t.fogNear.value=e.near,t.fogFar.value=e.far):e.isFogExp2&&(t.fogDensity.value=e.density)}(m,n),r.isMeshBasicMaterial?x(m,r):r.isMeshLambertMaterial?(x(m,r),function(t,e){e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap)}(m,r)):r.isMeshPhongMaterial?(x(m,r),r.isMeshToonMaterial?function(t,e){b(t,e),e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(m,r):b(m,r)):r.isMeshStandardMaterial?(x(m,r),r.isMeshPhysicalMaterial?function(t,e){w(t,e),t.reflectivity.value=e.reflectivity,t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.sheen&&t.sheen.value.copy(e.sheen),e.clearcoatNormalMap&&(t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),t.clearcoatNormalMap.value=e.clearcoatNormalMap,1===e.side&&t.clearcoatNormalScale.value.negate()),t.transparency.value=e.transparency}(m,r):w(m,r)):r.isMeshMatcapMaterial?(x(m,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap),e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1)),e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate()),e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(m,r)):r.isMeshDepthMaterial?(x(m,r),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(m,r)):r.isMeshDistanceMaterial?(x(m,r),function(t,e){e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias),t.referencePosition.value.copy(e.referencePosition),t.nearDistance.value=e.nearDistance,t.farDistance.value=e.farDistance}(m,r)):r.isMeshNormalMaterial?(x(m,r),function(t,e){e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1)),e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate()),e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}(m,r)):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity}(m,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(m,r)):r.isPointsMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*Rt,t.scale.value=.5*Lt,t.map.value=e.map,null!==e.map&&(!0===e.map.matrixAutoUpdate&&e.map.updateMatrix(),t.uvTransform.value.copy(e.map.matrix))}(m,r):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,t.map.value=e.map,null!==e.map&&(!0===e.map.matrixAutoUpdate&&e.map.updateMatrix(),t.uvTransform.value.copy(e.map.matrix))}(m,r):r.isShadowMaterial&&(m.color.value.copy(r.color),m.opacity.value=r.opacity),void 0!==m.ltc_1&&(m.ltc_1.value=As.LTC_1),void 0!==m.ltc_2&&(m.ltc_2.value=As.LTC_2),le.upload(N,a.uniformsList,m,U)),r.isShaderMaterial&&!0===r.uniformsNeedUpdate&&(le.upload(N,a.uniformsList,m,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&f.setValue(N,"center",i.center),f.setValue(N,"modelViewMatrix",i.modelViewMatrix),f.setValue(N,"normalMatrix",i.normalMatrix),f.setValue(N,"modelMatrix",i.matrixWorld),d}function x(t,e){var n;t.opacity.value=e.opacity,e.color&&t.diffuse.value.copy(e.color),e.emissive&&t.emissive.value.copy(e.emissive).multiplyScalar(e.emissiveIntensity),e.map&&(t.map.value=e.map),e.alphaMap&&(t.alphaMap.value=e.alphaMap),e.specularMap&&(t.specularMap.value=e.specularMap),e.envMap&&(t.envMap.value=e.envMap,t.flipEnvMap.value=e.envMap.isCubeTexture?-1:1,t.reflectivity.value=e.reflectivity,t.refractionRatio.value=e.refractionRatio,t.maxMipLevel.value=G.get(e.envMap).__maxMipLevel),e.lightMap&&(t.lightMap.value=e.lightMap,t.lightMapIntensity.value=e.lightMapIntensity),e.aoMap&&(t.aoMap.value=e.aoMap,t.aoMapIntensity.value=e.aoMapIntensity),e.map?n=e.map:e.specularMap?n=e.specularMap:e.displacementMap?n=e.displacementMap:e.normalMap?n=e.normalMap:e.bumpMap?n=e.bumpMap:e.roughnessMap?n=e.roughnessMap:e.metalnessMap?n=e.metalnessMap:e.alphaMap?n=e.alphaMap:e.emissiveMap&&(n=e.emissiveMap),void 0!==n&&(n.isWebGLRenderTarget&&(n=n.texture),!0===n.matrixAutoUpdate&&n.updateMatrix(),t.uvTransform.value.copy(n.matrix))}function b(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4),e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap),e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1)),e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate()),e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias)}function w(t,e){t.roughness.value=e.roughness,t.metalness.value=e.metalness,e.roughnessMap&&(t.roughnessMap.value=e.roughnessMap),e.metalnessMap&&(t.metalnessMap.value=e.metalnessMap),e.emissiveMap&&(t.emissiveMap.value=e.emissiveMap),e.bumpMap&&(t.bumpMap.value=e.bumpMap,t.bumpScale.value=e.bumpScale,1===e.side&&(t.bumpScale.value*=-1)),e.normalMap&&(t.normalMap.value=e.normalMap,t.normalScale.value.copy(e.normalScale),1===e.side&&t.normalScale.value.negate()),e.displacementMap&&(t.displacementMap.value=e.displacementMap,t.displacementScale.value=e.displacementScale,t.displacementBias.value=e.displacementBias),e.envMap&&(t.envMapIntensity.value=e.envMapIntensity)}var _=void 0!==(e=e||{}).canvas?e.canvas:r.createElementNS("http://www.w3.org/1999/xhtml","canvas"),M=void 0!==e.context?e.context:null,S=void 0!==e.alpha&&e.alpha,T=void 0===e.depth||e.depth,E=void 0===e.stencil||e.stencil,A=void 0!==e.antialias&&e.antialias,L=void 0===e.premultipliedAlpha||e.premultipliedAlpha,R=void 0!==e.preserveDrawingBuffer&&e.preserveDrawingBuffer,P=void 0!==e.powerPreference?e.powerPreference:"default",C=void 0!==e.failIfMajorPerformanceCaveat&&e.failIfMajorPerformanceCaveat,O=null,D=null;this.domElement=_,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.gammaInput=!1,this.gammaOutput=!1,this.physicallyCorrectLights=!1,this.toneMapping=1,this.toneMappingExposure=1,this.toneMappingWhitePoint=1,this.maxMorphTargets=8,this.maxMorphNormals=4;var N,I,z,B,F,G,U,H,V,j,k,W,q,X,Y,J,Z,Q,$=this,tt=!1,et=null,nt=0,rt=0,it=null,ot=null,ht=-1,ut={geometry:null,program:null,wireframe:!1},bt=null,Mt=null,St=new u,Tt=new u,Et=null,At=_.width,Lt=_.height,Rt=1,Pt=new u(0,0,At,Lt),Ct=new u(0,0,At,Lt),Ot=!1,Dt=new st,Nt=new mt,It=!1,zt=!1,Bt=new f,Ft=new c;try{var Gt={alpha:S,depth:T,stencil:E,antialias:A,premultipliedAlpha:L,preserveDrawingBuffer:R,powerPreference:P,failIfMajorPerformanceCaveat:C,xrCompatible:!0};if(_.addEventListener("webglcontextlost",s,!1),_.addEventListener("webglcontextrestored",l,!1),null===(N=M||_.getContext("webgl",Gt)||_.getContext("experimental-webgl",Gt)))throw null!==_.getContext("webgl")?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.");void 0===N.getShaderPrecisionFormat&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}o();var Ut="undefined"!=typeof navigator&&"xr"in navigator&&"supportsSession"in navigator.xr?new Ve($,N):new He($);this.vr=Ut;var Ht=new Ne($,j,z.maxTextureSize);this.shadowMap=Ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){var t=I.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){var t=I.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(t){void 0!==t&&(Rt=t,this.setSize(At,Lt,!1))},this.getSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),t=new a),t.set(At,Lt)},this.setSize=function(t,e,n){Ut.isPresenting()?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(At=t,Lt=e,_.width=Math.floor(t*Rt),_.height=Math.floor(e*Rt),!1!==n&&(_.style.width=t+"px",_.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),t=new a),t.set(At*Rt,Lt*Rt).floor()},this.setDrawingBufferSize=function(t,e,n){At=t,Lt=e,Rt=n,_.width=Math.floor(t*n),_.height=Math.floor(e*n),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return void 0===t&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),t=new u),t.copy(St)},this.getViewport=function(t){return t.copy(Pt)},this.setViewport=function(t,e,n,r){t.isVector4?Pt.set(t.x,t.y,t.z,t.w):Pt.set(t,e,n,r),B.viewport(St.copy(Pt).multiplyScalar(Rt).floor())},this.getScissor=function(t){return t.copy(Ct)},this.setScissor=function(t,e,n,r){t.isVector4?Ct.set(t.x,t.y,t.z,t.w):Ct.set(t,e,n,r),B.scissor(Tt.copy(Ct).multiplyScalar(Rt).floor())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(t){B.setScissorTest(Ot=t)},this.getClearColor=function(){return X.getClearColor()},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(t,e,n){var r=0;(void 0===t||t)&&(r|=16384),(void 0===e||e)&&(r|=256),(void 0===n||n)&&(r|=1024),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){_.removeEventListener("webglcontextlost",s,!1),_.removeEventListener("webglcontextrestored",l,!1),W.dispose(),q.dispose(),G.dispose(),j.dispose(),Ut.dispose(),jt.stop()},this.renderBufferImmediate=function(t,e){B.initAttributes();var n=G.get(t);t.hasPositions&&!n.position&&(n.position=N.createBuffer()),t.hasNormals&&!n.normal&&(n.normal=N.createBuffer()),t.hasUvs&&!n.uv&&(n.uv=N.createBuffer()),t.hasColors&&!n.color&&(n.color=N.createBuffer());var r=e.getAttributes();t.hasPositions&&(N.bindBuffer(34962,n.position),N.bufferData(34962,t.positionArray,35048),B.enableAttribute(r.position),N.vertexAttribPointer(r.position,3,5126,!1,0,0)),t.hasNormals&&(N.bindBuffer(34962,n.normal),N.bufferData(34962,t.normalArray,35048),B.enableAttribute(r.normal),N.vertexAttribPointer(r.normal,3,5126,!1,0,0)),t.hasUvs&&(N.bindBuffer(34962,n.uv),N.bufferData(34962,t.uvArray,35048),B.enableAttribute(r.uv),N.vertexAttribPointer(r.uv,2,5126,!1,0,0)),t.hasColors&&(N.bindBuffer(34962,n.color),N.bufferData(34962,t.colorArray,35048),B.enableAttribute(r.color),N.vertexAttribPointer(r.color,3,5126,!1,0,0)),B.disableUnusedAttributes(),N.drawArrays(4,0,t.count),t.count=0},this.renderBufferDirect=function(t,e,r,i,a,o){var s=a.isMesh&&a.matrixWorld.determinant()<0;B.setMaterial(i,s);var c=y(t,e,i,a),l=!1;ut.geometry===r.id&&ut.program===c.id&&ut.wireframe===(!0===i.wireframe)||(ut.geometry=r.id,ut.program=c.id,ut.wireframe=!0===i.wireframe,l=!0),a.morphTargetInfluences&&(Y.update(a,r,i,c),l=!0);var h,u=r.index,p=r.attributes.position,d=1;!0===i.wireframe&&(u=V.getWireframeAttribute(r),d=2);var f=J;null!==u&&(h=H.get(u),(f=Z).setIndex(h)),l&&(function(t,e,n){if(n&&n.isInstancedBufferGeometry&&!z.isWebGL2&&null===I.get("ANGLE_instanced_arrays"))console.error("THREE.WebGLRenderer.setupVertexAttributes: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");else{B.initAttributes();var r=n.attributes,i=e.getAttributes(),a=t.defaultAttributeValues;for(var o in i){var s=i[o];if(s>=0){var c=r[o];if(void 0!==c){var l=c.normalized,h=c.itemSize,u=H.get(c);if(void 0===u)continue;var p=u.buffer,d=u.type,f=u.bytesPerElement;if(c.isInterleavedBufferAttribute){var m=c.data,g=m.stride,v=c.offset;m&&m.isInstancedInterleavedBuffer?(B.enableAttributeAndDivisor(s,m.meshPerAttribute),void 0===n.maxInstancedCount&&(n.maxInstancedCount=m.meshPerAttribute*m.count)):B.enableAttribute(s),N.bindBuffer(34962,p),N.vertexAttribPointer(s,h,d,l,g*f,v*f)}else c.isInstancedBufferAttribute?(B.enableAttributeAndDivisor(s,c.meshPerAttribute),void 0===n.maxInstancedCount&&(n.maxInstancedCount=c.meshPerAttribute*c.count)):B.enableAttribute(s),N.bindBuffer(34962,p),N.vertexAttribPointer(s,h,d,l,0,0)}else if(void 0!==a){var y=a[o];if(void 0!==y)switch(y.length){case 2:N.vertexAttrib2fv(s,y);break;case 3:N.vertexAttrib3fv(s,y);break;case 4:N.vertexAttrib4fv(s,y);break;default:N.vertexAttrib1fv(s,y)}}}}B.disableUnusedAttributes()}}(i,c,r),null!==u&&N.bindBuffer(34963,h.buffer));var m=1/0;null!==u?m=u.count:void 0!==p&&(m=p.count);var g=r.drawRange.start*d,v=r.drawRange.count*d,x=null!==o?o.start*d:0,b=null!==o?o.count*d:1/0,w=Math.max(g,x),_=Math.min(m,g+v,x+b)-1,M=Math.max(0,_-w+1);if(0!==M){if(a.isMesh)if(!0===i.wireframe)B.setLineWidth(i.wireframeLinewidth*n()),f.setMode(1);else switch(a.drawMode){case 0:f.setMode(4);break;case 1:f.setMode(5);break;case 2:f.setMode(6)}else if(a.isLine){var S=i.linewidth;void 0===S&&(S=1),B.setLineWidth(S*n()),a.isLineSegments?f.setMode(1):a.isLineLoop?f.setMode(2):f.setMode(3)}else a.isPoints?f.setMode(0):a.isSprite&&f.setMode(4);r&&r.isInstancedBufferGeometry?r.maxInstancedCount>0&&f.renderInstances(r,w,M):f.render(w,M)}},this.compile=function(t,e){(D=q.get(t,e)).init(),t.traverse(function(t){t.isLight&&(D.pushLight(t),t.castShadow&&D.pushShadow(t))}),D.setupLights(e),t.traverse(function(e){if(e.material)if(Array.isArray(e.material))for(var n=0;n<e.material.length;n++)v(e.material[n],t.fog,e);else v(e.material,t.fog,e)})};var Vt=null,jt=new ct;jt.setAnimationLoop(function(t){Ut.isPresenting()||Vt&&Vt(t)}),void 0!==i&&jt.setContext(i),this.setAnimationLoop=function(t){Vt=t,Ut.setAnimationLoop(t),jt.start()},this.render=function(t,e){var n,r;if(void 0!==arguments[2]&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),n=arguments[2]),void 0!==arguments[3]&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),r=arguments[3]),e&&e.isCamera){if(!tt){ut.geometry=null,ut.program=null,ut.wireframe=!1,ht=-1,bt=null,!0===t.autoUpdate&&t.updateMatrixWorld(),null===e.parent&&e.updateMatrixWorld(),Ut.enabled&&(e=Ut.getCamera(e)),(D=q.get(t,e)).init(),t.onBeforeRender($,t,e,n||it),Bt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Dt.setFromMatrix(Bt),zt=this.localClippingEnabled,It=Nt.init(this.clippingPlanes,zt,e),(O=W.get(t,e)).init(),d(t,e,0,$.sortObjects),!0===$.sortObjects&&O.sort(),It&&Nt.beginShadows();var i=D.state.shadowsArray;Ht.render(i,t,e),D.setupLights(e),It&&Nt.endShadows(),this.info.autoReset&&this.info.reset(),void 0!==n&&this.setRenderTarget(n),X.render(O,t,e,r);var a=O.opaque,o=O.transparent;if(t.overrideMaterial){var s=t.overrideMaterial;a.length&&m(a,t,e,s),o.length&&m(o,t,e,s)}else a.length&&m(a,t,e),o.length&&m(o,t,e);t.onAfterRender($,t,e),null!==it&&(U.updateRenderTargetMipmap(it),U.updateMultisampleRenderTarget(it)),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1),Ut.enabled&&Ut.submitFrame(),O=null,D=null}}else console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.")},this.setFramebuffer=function(t){et!==t&&N.bindFramebuffer(36160,t),et=t},this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return it},this.setRenderTarget=function(t,e,n){it=t,nt=e,rt=n,t&&void 0===G.get(t).__webglFramebuffer&&U.setupRenderTarget(t);var r=et,i=!1;if(t){var a=G.get(t).__webglFramebuffer;t.isWebGLRenderTargetCube?(r=a[e||0],i=!0):r=t.isWebGLMultisampleRenderTarget?G.get(t).__webglMultisampledFramebuffer:a,St.copy(t.viewport),Tt.copy(t.scissor),Et=t.scissorTest}else St.copy(Pt).multiplyScalar(Rt).floor(),Tt.copy(Ct).multiplyScalar(Rt).floor(),Et=Ot;if(ot!==r&&(N.bindFramebuffer(36160,r),ot=r),B.viewport(St),B.scissor(Tt),B.setScissorTest(Et),i){var o=G.get(t.texture);N.framebufferTexture2D(36160,36064,34069+(e||0),o.__webglTexture,n||0)}},this.readRenderTargetPixels=function(t,e,n,r,i,a,o){if(t&&t.isWebGLRenderTarget){var s=G.get(t).__webglFramebuffer;if(t.isWebGLRenderTargetCube&&void 0!==o&&(s=s[o]),s){var c=!1;s!==ot&&(N.bindFramebuffer(36160,s),c=!0);try{var l=t.texture,h=l.format,u=l.type;if(1023!==h&&Q.convert(h)!==N.getParameter(35739))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!(1009===u||Q.convert(u)===N.getParameter(35738)||1015===u&&(z.isWebGL2||I.get("OES_texture_float")||I.get("WEBGL_color_buffer_float"))||1016===u&&(z.isWebGL2?I.get("EXT_color_buffer_float"):I.get("EXT_color_buffer_half_float"))))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");36053===N.checkFramebufferStatus(36160)?e>=0&&e<=t.width-r&&n>=0&&n<=t.height-i&&N.readPixels(e,n,r,i,Q.convert(h),Q.convert(u),a):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{c&&N.bindFramebuffer(36160,ot)}}}else console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.")},this.copyFramebufferToTexture=function(t,e,n){var r=e.image.width,i=e.image.height,a=Q.convert(e.format);U.setTexture2D(e,0),N.copyTexImage2D(3553,n||0,a,t.x,t.y,r,i,0)},this.copyTextureToTexture=function(t,e,n,r){var i=e.image.width,a=e.image.height,o=Q.convert(n.format),s=Q.convert(n.type);U.setTexture2D(n,0),e.isDataTexture?N.texSubImage2D(3553,r||0,t.x,t.y,i,a,o,s,e.image.data):N.texSubImage2D(3553,r||0,t.x,t.y,o,s,e.image)},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}function ke(t,e){this.name="",this.color=new E(t),this.density=void 0!==e?e:25e-5}function We(t,e,n){this.name="",this.color=new E(t),this.near=void 0!==e?e:1,this.far=void 0!==n?n:1e3}function qe(t,e){this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.dynamic=!1,this.updateRange={offset:0,count:-1},this.version=0}function Xe(t,e,n,r){this.data=t,this.itemSize=e,this.offset=n,this.normalized=!0===r}function Ye(t){C.call(this),this.type="SpriteMaterial",this.color=new E(16777215),this.map=null,this.rotation=0,this.sizeAttenuation=!0,this.lights=!1,this.transparent=!0,this.setValues(t)}function Je(t){if(v.call(this),this.type="Sprite",void 0===Hs){Hs=new W;var e=new qe(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Hs.setIndex([0,1,2,0,2,3]),Hs.addAttribute("position",new Xe(e,3,0,!1)),Hs.addAttribute("uv",new Xe(e,2,3,!1))}this.geometry=Hs,this.material=void 0!==t?t:new Ye,this.center=new a(.5,.5)}function Ze(t,e,n,r,i,a){Xs.subVectors(t,n).addScalar(.5).multiply(r),void 0!==i?(Ys.x=a*Xs.x-i*Xs.y,Ys.y=i*Xs.x+a*Xs.y):Ys.copy(Xs),t.copy(e),t.x+=Ys.x,t.y+=Ys.y,t.applyMatrix4(Js)}function Qe(){v.call(this),this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}function Ke(t,e){t&&t.isGeometry&&console.error("THREE.SkinnedMesh no longer supports THREE.Geometry. Use THREE.BufferGeometry instead."),q.call(this,t,e),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new f,this.bindMatrixInverse=new f}function $e(t,e){if(t=t||[],this.bones=t.slice(0),this.boneMatrices=new Float32Array(16*this.bones.length),void 0===e)this.calculateInverses();else if(this.bones.length===e.length)this.boneInverses=e.slice(0);else{console.warn("THREE.Skeleton boneInverses is the wrong length."),this.boneInverses=[];for(var n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new f)}}function tn(){v.call(this),this.type="Bone"}function en(t){C.call(this),this.type="LineBasicMaterial",this.color=new E(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.lights=!1,this.setValues(t)}function nn(t,e,n){1===n&&console.error("THREE.Line: parameter THREE.LinePieces no longer supported. Use THREE.LineSegments instead."),v.call(this),this.type="Line",this.geometry=void 0!==t?t:new W,this.material=void 0!==e?e:new en({color:16777215*Math.random()})}function rn(t,e){nn.call(this,t,e),this.type="LineSegments"}function an(t,e){nn.call(this,t,e),this.type="LineLoop"}function on(t){C.call(this),this.type="PointsMaterial",this.color=new E(16777215),this.map=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.lights=!1,this.setValues(t)}function sn(t,e){v.call(this),this.type="Points",this.geometry=void 0!==t?t:new W,this.material=void 0!==e?e:new on({color:16777215*Math.random()}),this.updateMorphTargets()}function cn(t,e,n,r,i,a,o){var s=fc.distanceSqToPoint(t);if(s<n){var l=new c;fc.closestPointToPoint(t,l),l.applyMatrix4(r);var h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;a.push({distance:h,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,object:o})}}function ln(t,e,n,r,i,a,o,s,c){h.call(this,t,e,n,r,i,a,o,s,c),this.format=void 0!==o?o:1022,this.minFilter=void 0!==a?a:1006,this.magFilter=void 0!==i?i:1006,this.generateMipmaps=!1}function hn(t,e,n,r,i,a,o,s,c,l,u,p){h.call(this,null,a,o,s,c,l,r,i,u,p),this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}function un(t,e,n,r,i,a,o,s,c){h.call(this,t,e,n,r,i,a,o,s,c),this.needsUpdate=!0}function pn(t,e,n,r,i,a,o,s,c,l){if(1026!==(l=void 0!==l?l:1026)&&1027!==l)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&1026===l&&(n=1012),void 0===n&&1027===l&&(n=1020),h.call(this,null,r,i,a,o,s,l,n,c),this.image={width:t,height:e},this.magFilter=void 0!==o?o:1003,this.minFilter=void 0!==s?s:1003,this.flipY=!1,this.generateMipmaps=!1}function dn(t){W.call(this),this.type="WireframeGeometry";var e,n,r,i,a,o,s,l,h,u,p=[],d=[0,0],f={},m=["a","b","c"];if(t&&t.isGeometry){var g=t.faces;for(e=0,r=g.length;e<r;e++){var v=g[e];for(n=0;n<3;n++)s=v[m[n]],l=v[m[(n+1)%3]],d[0]=Math.min(s,l),d[1]=Math.max(s,l),void 0===f[h=d[0]+","+d[1]]&&(f[h]={index1:d[0],index2:d[1]})}for(h in f)o=f[h],u=t.vertices[o.index1],p.push(u.x,u.y,u.z),u=t.vertices[o.index2],p.push(u.x,u.y,u.z)}else if(t&&t.isBufferGeometry){var y,x,b,w,_,M,S;if(u=new c,null!==t.index){for(y=t.attributes.position,x=t.index,0===(b=t.groups).length&&(b=[{start:0,count:x.count,materialIndex:0}]),i=0,a=b.length;i<a;++i)for(e=_=(w=b[i]).start,r=_+w.count;e<r;e+=3)for(n=0;n<3;n++)s=x.getX(e+n),l=x.getX(e+(n+1)%3),d[0]=Math.min(s,l),d[1]=Math.max(s,l),void 0===f[h=d[0]+","+d[1]]&&(f[h]={index1:d[0],index2:d[1]});for(h in f)o=f[h],u.fromBufferAttribute(y,o.index1),p.push(u.x,u.y,u.z),u.fromBufferAttribute(y,o.index2),p.push(u.x,u.y,u.z)}else for(e=0,r=(y=t.attributes.position).count/3;e<r;e++)for(n=0;n<3;n++)M=3*e+n,u.fromBufferAttribute(y,M),p.push(u.x,u.y,u.z),S=3*e+(n+1)%3,u.fromBufferAttribute(y,S),p.push(u.x,u.y,u.z)}this.addAttribute("position",new H(p,3))}function fn(t,e,n){J.call(this),this.type="ParametricGeometry",this.parameters={func:t,slices:e,stacks:n},this.fromBufferGeometry(new mn(t,e,n)),this.mergeVertices()}function mn(t,e,n){W.call(this),this.type="ParametricBufferGeometry",this.parameters={func:t,slices:e,stacks:n};var r,i,a=[],o=[],s=[],l=[],h=1e-5,u=new c,p=new c,d=new c,f=new c,m=new c
;t.length<3&&console.error("THREE.ParametricGeometry: Function must now modify a Vector3 as third parameter.");var g=e+1;for(r=0;r<=n;r++){var v=r/n;for(i=0;i<=e;i++){var y=i/e;t(y,v,p),o.push(p.x,p.y,p.z),y-h>=0?(t(y-h,v,d),f.subVectors(p,d)):(t(y+h,v,d),f.subVectors(d,p)),v-h>=0?(t(y,v-h,d),m.subVectors(p,d)):(t(y,v+h,d),m.subVectors(d,p)),u.crossVectors(f,m).normalize(),s.push(u.x,u.y,u.z),l.push(y,v)}}for(r=0;r<n;r++)for(i=0;i<e;i++){var x=r*g+i,b=r*g+i+1,w=(r+1)*g+i+1,_=(r+1)*g+i;a.push(x,b,_),a.push(b,w,_)}this.setIndex(a),this.addAttribute("position",new H(o,3)),this.addAttribute("normal",new H(s,3)),this.addAttribute("uv",new H(l,2))}function gn(t,e,n,r){J.call(this),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r},this.fromBufferGeometry(new vn(t,e,n,r)),this.mergeVertices()}function vn(t,e,n,r){function i(t,e,n,r){var i,a,s=Math.pow(2,r),c=[];for(i=0;i<=s;i++){c[i]=[];var l=t.clone().lerp(n,i/s),h=e.clone().lerp(n,i/s),u=s-i;for(a=0;a<=u;a++)c[i][a]=0===a&&i===s?l:l.clone().lerp(h,a/u)}for(i=0;i<s;i++)for(a=0;a<2*(s-i)-1;a++){var p=Math.floor(a/2);a%2==0?(o(c[i][p+1]),o(c[i+1][p]),o(c[i][p])):(o(c[i][p+1]),o(c[i+1][p+1]),o(c[i+1][p]))}}function o(t){u.push(t.x,t.y,t.z)}function s(e,n){var r=3*e;n.x=t[r+0],n.y=t[r+1],n.z=t[r+2]}function l(t,e,n,r){r<0&&1===t.x&&(p[e]=t.x-1),0===n.x&&0===n.z&&(p[e]=r/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}W.call(this),this.type="PolyhedronBufferGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r},n=n||1;var u=[],p=[];!function(t){for(var n=new c,r=new c,a=new c,o=0;o<e.length;o+=3)s(e[o+0],n),s(e[o+1],r),s(e[o+2],a),i(n,r,a,t)}(r=r||0),function(t){for(var e=new c,n=0;n<u.length;n+=3)e.x=u[n+0],e.y=u[n+1],e.z=u[n+2],e.normalize().multiplyScalar(t),u[n+0]=e.x,u[n+1]=e.y,u[n+2]=e.z}(n),function(){for(var t=new c,e=0;e<u.length;e+=3){t.x=u[e+0],t.y=u[e+1],t.z=u[e+2];var n=h(t)/2/Math.PI+.5,r=(i=t,Math.atan2(-i.y,Math.sqrt(i.x*i.x+i.z*i.z))/Math.PI+.5);p.push(n,1-r)}var i;(function(){for(var t=new c,e=new c,n=new c,r=new c,i=new a,o=new a,s=new a,d=0,f=0;d<u.length;d+=9,f+=6){t.set(u[d+0],u[d+1],u[d+2]),e.set(u[d+3],u[d+4],u[d+5]),n.set(u[d+6],u[d+7],u[d+8]),i.set(p[f+0],p[f+1]),o.set(p[f+2],p[f+3]),s.set(p[f+4],p[f+5]),r.copy(t).add(e).add(n).divideScalar(3);var m=h(r);l(i,f+0,t,m),l(o,f+2,e,m),l(s,f+4,n,m)}})(),function(){for(var t=0;t<p.length;t+=6){var e=p[t+0],n=p[t+2],r=p[t+4],i=Math.max(e,n,r),a=Math.min(e,n,r);i>.9&&a<.1&&(e<.2&&(p[t+0]+=1),n<.2&&(p[t+2]+=1),r<.2&&(p[t+4]+=1))}}()}(),this.addAttribute("position",new H(u,3)),this.addAttribute("normal",new H(u.slice(),3)),this.addAttribute("uv",new H(p,2)),0===r?this.computeVertexNormals():this.normalizeNormals()}function yn(t,e){J.call(this),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e},this.fromBufferGeometry(new xn(t,e)),this.mergeVertices()}function xn(t,e){vn.call(this,[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronBufferGeometry",this.parameters={radius:t,detail:e}}function bn(t,e){J.call(this),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e},this.fromBufferGeometry(new wn(t,e)),this.mergeVertices()}function wn(t,e){vn.call(this,[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronBufferGeometry",this.parameters={radius:t,detail:e}}function _n(t,e){J.call(this),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e},this.fromBufferGeometry(new Mn(t,e)),this.mergeVertices()}function Mn(t,e){var n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];vn.call(this,r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronBufferGeometry",this.parameters={radius:t,detail:e}}function Sn(t,e){J.call(this),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e},this.fromBufferGeometry(new Tn(t,e)),this.mergeVertices()}function Tn(t,e){var n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];vn.call(this,i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronBufferGeometry",this.parameters={radius:t,detail:e}}function En(t,e,n,r,i,a){J.call(this),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:i},void 0!==a&&console.warn("THREE.TubeGeometry: taper has been removed.");var o=new An(t,e,n,r,i);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals,this.fromBufferGeometry(o),this.mergeVertices()}function An(t,e,n,r,i){function o(i){f=t.getPointAt(i/e,f);var a=s.normals[i],o=s.binormals[i];for(h=0;h<=r;h++){var c=h/r*Math.PI*2,l=Math.sin(c),d=-Math.cos(c);p.x=d*a.x+l*o.x,p.y=d*a.y+l*o.y,p.z=d*a.z+l*o.z,p.normalize(),g.push(p.x,p.y,p.z),u.x=f.x+n*p.x,u.y=f.y+n*p.y,u.z=f.z+n*p.z,m.push(u.x,u.y,u.z)}}W.call(this),this.type="TubeBufferGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:i},e=e||64,n=n||1,r=r||8,i=i||!1;var s=t.computeFrenetFrames(e,i);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;var l,h,u=new c,p=new c,d=new a,f=new c,m=[],g=[],v=[],y=[];!function(){for(l=0;l<e;l++)o(l);o(!1===i?e:0),function(){for(l=0;l<=e;l++)for(h=0;h<=r;h++)d.x=l/e,d.y=h/r,v.push(d.x,d.y)}(),function(){for(h=1;h<=e;h++)for(l=1;l<=r;l++){var t=(r+1)*(h-1)+(l-1),n=(r+1)*h+(l-1),i=(r+1)*h+l,a=(r+1)*(h-1)+l;y.push(t,n,a),y.push(n,i,a)}}()}(),this.setIndex(y),this.addAttribute("position",new H(m,3)),this.addAttribute("normal",new H(g,3)),this.addAttribute("uv",new H(v,2))}function Ln(t,e,n,r,i,a,o){J.call(this),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:i,q:a},void 0!==o&&console.warn("THREE.TorusKnotGeometry: heightScale has been deprecated. Use .scale( x, y, z ) instead."),this.fromBufferGeometry(new Rn(t,e,n,r,i,a)),this.mergeVertices()}function Rn(t,e,n,r,i,a){function o(t,e,n,r,i){var a=Math.cos(t),o=Math.sin(t),s=n/e*t,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}W.call(this),this.type="TorusKnotBufferGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:r,p:i,q:a},t=t||1,e=e||.4,n=Math.floor(n)||64,r=Math.floor(r)||8,i=i||2,a=a||3;var s,l,h=[],u=[],p=[],d=[],f=new c,m=new c,g=new c,v=new c,y=new c,x=new c,b=new c;for(s=0;s<=n;++s){var w=s/n*i*Math.PI*2;for(o(w,i,a,t,g),o(w+.01,i,a,t,v),x.subVectors(v,g),b.addVectors(v,g),y.crossVectors(x,b),b.crossVectors(y,x),y.normalize(),b.normalize(),l=0;l<=r;++l){var _=l/r*Math.PI*2,M=-e*Math.cos(_),S=e*Math.sin(_);f.x=g.x+(M*b.x+S*y.x),f.y=g.y+(M*b.y+S*y.y),f.z=g.z+(M*b.z+S*y.z),u.push(f.x,f.y,f.z),m.subVectors(f,g).normalize(),p.push(m.x,m.y,m.z),d.push(s/n),d.push(l/r)}}for(l=1;l<=n;l++)for(s=1;s<=r;s++){var T=(r+1)*(l-1)+(s-1),E=(r+1)*l+(s-1),A=(r+1)*l+s,L=(r+1)*(l-1)+s;h.push(T,E,L),h.push(E,A,L)}this.setIndex(h),this.addAttribute("position",new H(u,3)),this.addAttribute("normal",new H(p,3)),this.addAttribute("uv",new H(d,2))}function Pn(t,e,n,r,i){J.call(this),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:i},this.fromBufferGeometry(new Cn(t,e,n,r,i)),this.mergeVertices()}function Cn(t,e,n,r,i){W.call(this),this.type="TorusBufferGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:i},t=t||1,e=e||.4,n=Math.floor(n)||8,r=Math.floor(r)||6,i=i||2*Math.PI;var a,o,s=[],l=[],h=[],u=[],p=new c,d=new c,f=new c;for(a=0;a<=n;a++)for(o=0;o<=r;o++){var m=o/r*i,g=a/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(m),d.y=(t+e*Math.cos(g))*Math.sin(m),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),p.x=t*Math.cos(m),p.y=t*Math.sin(m),f.subVectors(d,p).normalize(),h.push(f.x,f.y,f.z),u.push(o/r),u.push(a/n)}for(a=1;a<=n;a++)for(o=1;o<=r;o++){var v=(r+1)*a+o-1,y=(r+1)*(a-1)+o-1,x=(r+1)*(a-1)+o,b=(r+1)*a+o;s.push(v,y,b),s.push(y,x,b)}this.setIndex(s),this.addAttribute("position",new H(l,3)),this.addAttribute("normal",new H(h,3)),this.addAttribute("uv",new H(u,2))}function On(t,e,n,r,i){var a,o;if(i===function(t,e,n,r){for(var i=0,a=e,o=n-r;a<n;a+=r)i+=(t[o]-t[a])*(t[a+1]+t[o+1]),o=a;return i}(t,e,n,r)>0)for(a=e;a<n;a+=r)o=Zn(a,t[a],t[a+1],o);else for(a=n-r;a>=e;a-=r)o=Zn(a,t[a],t[a+1],o);return o&&qn(o,o.next)&&(Qn(o),o=o.next),o}function Dn(t,e){if(!t)return t;e||(e=t);var n,r=t;do{if(n=!1,r.steiner||!qn(r,r.next)&&0!==Wn(r.prev,r,r.next))r=r.next;else{if(Qn(r),(r=e=r.prev)===r.next)break;n=!0}}while(n||r!==e);return e}function Nn(t,e,n,r,i,a,o){if(t){!o&&a&&function(t,e,n,r){var i=t;do{null===i.z&&(i.z=Hn(i.x,i.y,e,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next}while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,function(t){var e,n,r,i,a,o,s,c,l=1;do{for(n=t,t=null,a=null,o=0;n;){for(o++,r=n,s=0,e=0;e<l&&(s++,r=r.nextZ);e++);for(c=l;s>0||c>0&&r;)0!==s&&(0===c||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:t=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1)}(i)}(t,r,i,a);for(var s,c,l=t;t.prev!==t.next;)if(s=t.prev,c=t.next,a?zn(t,r,i,a):In(t))e.push(s.i/n),e.push(t.i/n),e.push(c.i/n),Qn(t),t=c.next,l=c.next;else if((t=c)===l){o?1===o?Nn(t=Bn(t,e,n),e,n,r,i,a,2):2===o&&Fn(t,e,n,r,i,a):Nn(Dn(t),e,n,r,i,a,1);break}}}function In(t){var e=t.prev,n=t,r=t.next;if(Wn(e,n,r)>=0)return!1;for(var i=t.next.next;i!==t.prev;){if(jn(e.x,e.y,n.x,n.y,r.x,r.y,i.x,i.y)&&Wn(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function zn(t,e,n,r){var i=t.prev,a=t,o=t.next;if(Wn(i,a,o)>=0)return!1;for(var s=i.x<a.x?i.x<o.x?i.x:o.x:a.x<o.x?a.x:o.x,c=i.y<a.y?i.y<o.y?i.y:o.y:a.y<o.y?a.y:o.y,l=i.x>a.x?i.x>o.x?i.x:o.x:a.x>o.x?a.x:o.x,h=i.y>a.y?i.y>o.y?i.y:o.y:a.y>o.y?a.y:o.y,u=Hn(s,c,e,n,r),p=Hn(l,h,e,n,r),d=t.prevZ,f=t.nextZ;d&&d.z>=u&&f&&f.z<=p;){if(d!==t.prev&&d!==t.next&&jn(i.x,i.y,a.x,a.y,o.x,o.y,d.x,d.y)&&Wn(d.prev,d,d.next)>=0)return!1;if(d=d.prevZ,f!==t.prev&&f!==t.next&&jn(i.x,i.y,a.x,a.y,o.x,o.y,f.x,f.y)&&Wn(f.prev,f,f.next)>=0)return!1;f=f.nextZ}for(;d&&d.z>=u;){if(d!==t.prev&&d!==t.next&&jn(i.x,i.y,a.x,a.y,o.x,o.y,d.x,d.y)&&Wn(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;f&&f.z<=p;){if(f!==t.prev&&f!==t.next&&jn(i.x,i.y,a.x,a.y,o.x,o.y,f.x,f.y)&&Wn(f.prev,f,f.next)>=0)return!1;f=f.nextZ}return!0}function Bn(t,e,n){var r=t;do{var i=r.prev,a=r.next.next;!qn(i,a)&&Xn(i,r,r.next,a)&&Yn(i,a)&&Yn(a,i)&&(e.push(i.i/n),e.push(r.i/n),e.push(a.i/n),Qn(r),Qn(r.next),r=t=a),r=r.next}while(r!==t);return r}function Fn(t,e,n,r,i,a){var o=t;do{for(var s=o.next.next;s!==o.prev;){if(o.i!==s.i&&kn(o,s)){var c=Jn(o,s);return o=Dn(o,o.next),c=Dn(c,c.next),Nn(o,e,n,r,i,a),void Nn(c,e,n,r,i,a)}s=s.next}o=o.next}while(o!==t)}function Gn(t,e){return t.x-e.x}function Un(t,e){if(e=function(t,e){var n,r=e,i=t.x,a=t.y,o=-1/0;do{if(a<=r.y&&a>=r.next.y&&r.next.y!==r.y){var s=r.x+(a-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(s<=i&&s>o){if(o=s,s===i){if(a===r.y)return r;if(a===r.next.y)return r.next}n=r.x<r.next.x?r:r.next}}r=r.next}while(r!==e);if(!n)return null;if(i===o)return n.prev;var c,l=n,h=n.x,u=n.y,p=1/0;for(r=n.next;r!==l;)i>=r.x&&r.x>=h&&i!==r.x&&jn(a<u?i:o,a,h,u,a<u?o:i,a,r.x,r.y)&&((c=Math.abs(a-r.y)/(i-r.x))<p||c===p&&r.x>n.x)&&Yn(r,t)&&(n=r,p=c),r=r.next;return n}(t,e)){var n=Jn(e,t);Dn(n,n.next)}}function Hn(t,e,n,r,i){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=32767*(t-n)*i)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=32767*(e-r)*i)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Vn(t){var e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function jn(t,e,n,r,i,a,o,s){return(i-o)*(e-s)-(t-o)*(a-s)>=0&&(t-o)*(r-s)-(n-o)*(e-s)>=0&&(n-o)*(a-s)-(i-o)*(r-s)>=0}function kn(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){var n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Xn(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&Yn(t,e)&&Yn(e,t)&&function(t,e){var n=t,r=!1,i=(t.x+e.x)/2,a=(t.y+e.y)/2;do{n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next}while(n!==t);return r}(t,e)}function Wn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function qn(t,e){return t.x===e.x&&t.y===e.y}function Xn(t,e,n,r){return!!(qn(t,n)&&qn(e,r)||qn(t,r)&&qn(n,e))||Wn(t,e,n)>0!=Wn(t,e,r)>0&&Wn(n,r,t)>0!=Wn(n,r,e)>0}function Yn(t,e){return Wn(t.prev,t,t.next)<0?Wn(t,e,t.next)>=0&&Wn(t,t.prev,e)>=0:Wn(t,e,t.prev)<0||Wn(t,t.next,e)<0}function Jn(t,e){var n=new Kn(t.i,t.x,t.y),r=new Kn(e.i,e.x,e.y),i=t.next,a=e.prev;return t.next=e,e.prev=t,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Zn(t,e,n,r){var i=new Kn(t,e,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Qn(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Kn(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $n(t){var e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function tr(t,e){for(var n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function er(t,e){J.call(this),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},this.fromBufferGeometry(new nr(t,e)),this.mergeVertices()}function nr(t,e){W.call(this),this.type="ExtrudeBufferGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];for(var n=this,r=[],i=[],o=0,s=t.length;o<s;o++)!function(t){function o(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),e.clone().multiplyScalar(n).add(t)}function s(t,e,n){var r,i,o,s=t.x-e.x,c=t.y-e.y,l=n.x-t.x,h=n.y-t.y,u=s*s+c*c,p=s*h-c*l;if(Math.abs(p)>Number.EPSILON){var d=Math.sqrt(u),f=Math.sqrt(l*l+h*h),m=e.x-c/d,g=e.y+s/d,v=((n.x-h/f-m)*h-(n.y+l/f-g)*l)/(s*h-c*l),y=(r=m+s*v-t.x)*r+(i=g+c*v-t.y)*i;if(y<=2)return new a(r,i);o=Math.sqrt(y/2)}else{var x=!1;s>Number.EPSILON?l>Number.EPSILON&&(x=!0):s<-Number.EPSILON?l<-Number.EPSILON&&(x=!0):Math.sign(c)===Math.sign(h)&&(x=!0),x?(r=-c,i=s,o=Math.sqrt(u)):(r=s,i=c,o=Math.sqrt(u/2))}return new a(r/o,i/o)}function l(t,e){var n,r;for(J=t.length;--J>=0;){n=J,(r=J-1)<0&&(r=t.length-1);var i=0,a=v+2*M;for(i=0;i<a;i++){var o=q*i,s=q*(i+1);p(e+n+o,e+r+o,e+r+s,e+n+s)}}}function h(t,e,n){m.push(t),m.push(e),m.push(n)}function u(t,e,i){d(t),d(e),d(i);var a=r.length/3,o=T.generateTopUV(n,r,a-3,a-2,a-1);f(o[0]),f(o[1]),f(o[2])}function p(t,e,i,a){d(t),d(e),d(a),d(e),d(i),d(a);var o=r.length/3,s=T.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);f(s[0]),f(s[1]),f(s[3]),f(s[1]),f(s[2]),f(s[3])}function d(t){r.push(m[3*t+0]),r.push(m[3*t+1]),r.push(m[3*t+2])}function f(t){i.push(t.x),i.push(t.y)}var m=[],g=void 0!==e.curveSegments?e.curveSegments:12,v=void 0!==e.steps?e.steps:1,y=void 0!==e.depth?e.depth:100,x=void 0===e.bevelEnabled||e.bevelEnabled,b=void 0!==e.bevelThickness?e.bevelThickness:6,w=void 0!==e.bevelSize?e.bevelSize:b-2,_=void 0!==e.bevelOffset?e.bevelOffset:0,M=void 0!==e.bevelSegments?e.bevelSegments:3,S=e.extrudePath,T=void 0!==e.UVGenerator?e.UVGenerator:xc;void 0!==e.amount&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),y=e.amount);var E,A,L,R,P,C,O,D,N=!1;S&&(E=S.getSpacedPoints(v),N=!0,x=!1,A=S.computeFrenetFrames(v,!1),L=new c,R=new c,P=new c),x||(M=0,b=0,w=0,_=0);var I=t.extractPoints(g),z=I.shape,B=I.holes;if(!yc.isClockWise(z))for(z=z.reverse(),O=0,D=B.length;O<D;O++)C=B[O],yc.isClockWise(C)&&(B[O]=C.reverse());var F=yc.triangulateShape(z,B),G=z;for(O=0,D=B.length;O<D;O++)C=B[O],z=z.concat(C);for(var U,H,V,j,k,W,q=z.length,X=F.length,Y=[],J=0,Z=G.length,Q=Z-1,K=J+1;J<Z;J++,Q++,K++)Q===Z&&(Q=0),K===Z&&(K=0),Y[J]=s(G[J],G[Q],G[K]);var $,tt,et=[],nt=Y.concat();for(O=0,D=B.length;O<D;O++){for(C=B[O],$=[],J=0,Q=(Z=C.length)-1,K=J+1;J<Z;J++,Q++,K++)Q===Z&&(Q=0),K===Z&&(K=0),$[J]=s(C[J],C[Q],C[K]);et.push($),nt=nt.concat($)}for(U=0;U<M;U++){for(V=U/M,j=b*Math.cos(V*Math.PI/2),H=w*Math.sin(V*Math.PI/2)+_,J=0,Z=G.length;J<Z;J++)h((k=o(G[J],Y[J],H)).x,k.y,-j);for(O=0,D=B.length;O<D;O++)for(C=B[O],$=et[O],J=0,Z=C.length;J<Z;J++)h((k=o(C[J],$[J],H)).x,k.y,-j)}for(H=w+_,J=0;J<q;J++)k=x?o(z[J],nt[J],H):z[J],N?(R.copy(A.normals[0]).multiplyScalar(k.x),L.copy(A.binormals[0]).multiplyScalar(k.y),P.copy(E[0]).add(R).add(L),h(P.x,P.y,P.z)):h(k.x,k.y,0);for(tt=1;tt<=v;tt++)for(J=0;J<q;J++)k=x?o(z[J],nt[J],H):z[J],N?(R.copy(A.normals[tt]).multiplyScalar(k.x),L.copy(A.binormals[tt]).multiplyScalar(k.y),P.copy(E[tt]).add(R).add(L),h(P.x,P.y,P.z)):h(k.x,k.y,y/v*tt);for(U=M-1;U>=0;U--){for(V=U/M,j=b*Math.cos(V*Math.PI/2),H=w*Math.sin(V*Math.PI/2)+_,J=0,Z=G.length;J<Z;J++)h((k=o(G[J],Y[J],H)).x,k.y,y+j);for(O=0,D=B.length;O<D;O++)for(C=B[O],$=et[O],J=0,Z=C.length;J<Z;J++)k=o(C[J],$[J],H),N?h(k.x,k.y+E[v-1].y,E[v-1].x+j):h(k.x,k.y,y+j)}!function(){var t=r.length/3;if(x){var e=0,i=q*e;for(J=0;J<X;J++)u((W=F[J])[2]+i,W[1]+i,W[0]+i);for(i=q*(e=v+2*M),J=0;J<X;J++)u((W=F[J])[0]+i,W[1]+i,W[2]+i)}else{for(J=0;J<X;J++)u((W=F[J])[2],W[1],W[0]);for(J=0;J<X;J++)u((W=F[J])[0]+q*v,W[1]+q*v,W[2]+q*v)}n.addGroup(t,r.length/3-t,0)}(),function(){var t=r.length/3,e=0;for(l(G,e),e+=G.length,O=0,D=B.length;O<D;O++)l(C=B[O],e),e+=C.length;n.addGroup(t,r.length/3-t,1)}()}(t[o]);this.addAttribute("position",new H(r,3)),this.addAttribute("uv",new H(i,2)),this.computeVertexNormals()}function rr(t,e,n){if(n.shapes=[],Array.isArray(t))for(var r=0,i=t.length;r<i;r++){var a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON()),n}function ir(t,e){J.call(this),this.type="TextGeometry",this.parameters={text:t,parameters:e},this.fromBufferGeometry(new ar(t,e)),this.mergeVertices()}function ar(t,e){var n=(e=e||{}).font;if(!n||!n.isFont)return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new J;var r=n.generateShapes(t,e.size);e.depth=void 0!==e.height?e.height:50,void 0===e.bevelThickness&&(e.bevelThickness=10),void 0===e.bevelSize&&(e.bevelSize=8),void 0===e.bevelEnabled&&(e.bevelEnabled=!1),nr.call(this,r,e),this.type="TextBufferGeometry"}function or(t,e,n,r,i,a,o){J.call(this),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},this.fromBufferGeometry(new sr(t,e,n,r,i,a,o)),this.mergeVertices()}function sr(t,e,n,r,i,a,o){W.call(this),this.type="SphereBufferGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=t||1,e=Math.max(3,Math.floor(e)||8),n=Math.max(2,Math.floor(n)||6),r=void 0!==r?r:0,i=void 0!==i?i:2*Math.PI,a=void 0!==a?a:0,o=void 0!==o?o:Math.PI;var s,l,h=Math.min(a+o,Math.PI),u=0,p=[],d=new c,f=new c,m=[],g=[],v=[],y=[];for(l=0;l<=n;l++){var x=[],b=l/n,w=0;for(0==l&&0==a?w=.5/e:l==n&&h==Math.PI&&(w=-.5/e),s=0;s<=e;s++){var _=s/e;d.x=-t*Math.cos(r+_*i)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(r+_*i)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),y.push(_+w,1-b),x.push(u++)}p.push(x)}for(l=0;l<n;l++)for(s=0;s<e;s++){var M=p[l][s+1],S=p[l][s],T=p[l+1][s],E=p[l+1][s+1];(0!==l||a>0)&&m.push(M,S,E),(l!==n-1||h<Math.PI)&&m.push(S,T,E)}this.setIndex(m),this.addAttribute("position",new H(g,3)),this.addAttribute("normal",new H(v,3)),this.addAttribute("uv",new H(y,2))}function cr(t,e,n,r,i,a){J.call(this),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},this.fromBufferGeometry(new lr(t,e,n,r,i,a)),this.mergeVertices()}function lr(t,e,n,r,i,o){W.call(this),this.type="RingBufferGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:o},t=t||.5,e=e||1,i=void 0!==i?i:0,o=void 0!==o?o:2*Math.PI,n=void 0!==n?Math.max(3,n):8;var s,l,h,u=[],p=[],d=[],f=[],m=t,g=(e-t)/(r=void 0!==r?Math.max(1,r):1),v=new c,y=new a;for(l=0;l<=r;l++){for(h=0;h<=n;h++)s=i+h/n*o,v.x=m*Math.cos(s),v.y=m*Math.sin(s),p.push(v.x,v.y,v.z),d.push(0,0,1),y.x=(v.x/e+1)/2,y.y=(v.y/e+1)/2,f.push(y.x,y.y);m+=g}for(l=0;l<r;l++){var x=l*(n+1);for(h=0;h<n;h++){var b=s=h+x,w=s+n+1,_=s+n+2,M=s+1;u.push(b,w,M),u.push(w,_,M)}}this.setIndex(u),this.addAttribute("position",new H(p,3)),this.addAttribute("normal",new H(d,3)),this.addAttribute("uv",new H(f,2))}function hr(t,e,n,r){J.call(this),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},this.fromBufferGeometry(new ur(t,e,n,r)),this.mergeVertices()}function ur(e,n,r,i){W.call(this),this.type="LatheBufferGeometry",this.parameters={points:e,segments:n,phiStart:r,phiLength:i},n=Math.floor(n)||12,r=r||0,i=i||2*Math.PI,i=t.clamp(i,0,2*Math.PI);var o,s,l,h=[],u=[],p=[],d=1/n,f=new c,m=new a;for(s=0;s<=n;s++){var g=r+s*d*i,v=Math.sin(g),y=Math.cos(g);for(l=0;l<=e.length-1;l++)f.x=e[l].x*v,f.y=e[l].y,f.z=e[l].x*y,u.push(f.x,f.y,f.z),m.x=s/n,m.y=l/(e.length-1),p.push(m.x,m.y)}for(s=0;s<n;s++)for(l=0;l<e.length-1;l++){var x=o=l+s*e.length,b=o+e.length,w=o+e.length+1,_=o+1;h.push(x,b,_),h.push(b,w,_)}if(this.setIndex(h),this.addAttribute("position",new H(u,3)),this.addAttribute("uv",new H(p,2)),this.computeVertexNormals(),i===2*Math.PI){var M=this.attributes.normal.array,S=new c,T=new c,E=new c;for(o=n*e.length*3,s=0,l=0;s<e.length;s++,l+=3)S.x=M[l+0],S.y=M[l+1],S.z=M[l+2],T.x=M[o+l+0],T.y=M[o+l+1],T.z=M[o+l+2],E.addVectors(S,T).normalize(),M[l+0]=M[o+l+0]=E.x,M[l+1]=M[o+l+1]=E.y,M[l+2]=M[o+l+2]=E.z}}function pr(t,e){J.call(this),this.type="ShapeGeometry","object"===w(e)&&(console.warn("THREE.ShapeGeometry: Options parameter has been removed."),e=e.curveSegments),this.parameters={shapes:t,curveSegments:e},this.fromBufferGeometry(new dr(t,e)),this.mergeVertices()}function dr(t,e){function n(t){var n,s,l,h=i.length/3,u=t.extractPoints(e),p=u.shape,d=u.holes;for(!1===yc.isClockWise(p)&&(p=p.reverse()),n=0,s=d.length;n<s;n++)l=d[n],!0===yc.isClockWise(l)&&(d[n]=l.reverse());var f=yc.triangulateShape(p,d);for(n=0,s=d.length;n<s;n++)l=d[n],p=p.concat(l);for(n=0,s=p.length;n<s;n++){var m=p[n];i.push(m.x,m.y,0),a.push(0,0,1),o.push(m.x,m.y)}for(n=0,s=f.length;n<s;n++){var g=f[n],v=g[0]+h,y=g[1]+h,x=g[2]+h;r.push(v,y,x),c+=3}}W.call(this),this.type="ShapeBufferGeometry",this.parameters={shapes:t,curveSegments:e},e=e||12;var r=[],i=[],a=[],o=[],s=0,c=0;if(!1===Array.isArray(t))n(t);else for(var l=0;l<t.length;l++)n(t[l]),this.addGroup(s,c,l),s+=c,c=0;this.setIndex(r),this.addAttribute("position",new H(i,3)),this.addAttribute("normal",new H(a,3)),this.addAttribute("uv",new H(o,2))}function fr(t,e){if(e.shapes=[],Array.isArray(t))for(var n=0,r=t.length;n<r;n++){var i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}function mr(e,n){W.call(this),this.type="EdgesGeometry",this.parameters={thresholdAngle:n},n=void 0!==n?n:1;var r,i,a,o,s=[],c=Math.cos(t.DEG2RAD*n),l=[0,0],h={},u=["a","b","c"];e.isBufferGeometry?(o=new J).fromBufferGeometry(e):o=e.clone(),o.mergeVertices(),o.computeFaceNormals();for(var p=o.vertices,d=o.faces,f=0,m=d.length;f<m;f++)for(var g=d[f],v=0;v<3;v++)r=g[u[v]],i=g[u[(v+1)%3]],l[0]=Math.min(r,i),l[1]=Math.max(r,i),void 0===h[a=l[0]+","+l[1]]?h[a]={index1:l[0],index2:l[1],face1:f,face2:void 0}:h[a].face2=f;for(a in h){var y=h[a];if(void 0===y.face2||d[y.face1].normal.dot(d[y.face2].normal)<=c){var x=p[y.index1];s.push(x.x,x.y,x.z),x=p[y.index2],s.push(x.x,x.y,x.z)}}this.addAttribute("position",new H(s,3))}function gr(t,e,n,r,i,a,o,s){J.call(this),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s},this.fromBufferGeometry(new vr(t,e,n,r,i,a,o,s)),this.mergeVertices()}function vr(t,e,n,r,i,o,s,l){function h(n){var i,o,h,v=new a,b=new c,w=0,_=!0===n?t:e,M=!0===n?1:-1;for(o=g,i=1;i<=r;i++)d.push(0,y*M,0),f.push(0,M,0),m.push(.5,.5),g++;for(h=g,i=0;i<=r;i++){var S=i/r*l+s,T=Math.cos(S),E=Math.sin(S);b.x=_*E,b.y=y*M,b.z=_*T,d.push(b.x,b.y,b.z),f.push(0,M,0),v.x=.5*T+.5,v.y=.5*E*M+.5,m.push(v.x,v.y),g++}for(i=0;i<r;i++){var A=o+i,L=h+i;!0===n?p.push(L,L+1,A):p.push(L+1,L,A),w+=3}u.addGroup(x,w,!0===n?1:2),x+=w}W.call(this),this.type="CylinderBufferGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:i,openEnded:o,thetaStart:s,thetaLength:l};var u=this;t=void 0!==t?t:1,e=void 0!==e?e:1,n=n||1,r=Math.floor(r)||8,i=Math.floor(i)||1,o=void 0!==o&&o,s=void 0!==s?s:0,l=void 0!==l?l:2*Math.PI;var p=[],d=[],f=[],m=[],g=0,v=[],y=n/2,x=0;!function(){var a,o,h=new c,b=new c,w=0,_=(e-t)/n;for(o=0;o<=i;o++){var M=[],S=o/i,T=S*(e-t)+t;for(a=0;a<=r;a++){var E=a/r,A=E*l+s,L=Math.sin(A),R=Math.cos(A);b.x=T*L,b.y=-S*n+y,b.z=T*R,d.push(b.x,b.y,b.z),h.set(L,_,R).normalize(),f.push(h.x,h.y,h.z),m.push(E,1-S),M.push(g++)}v.push(M)}for(a=0;a<r;a++)for(o=0;o<i;o++){var P=v[o][a],C=v[o+1][a],O=v[o+1][a+1],D=v[o][a+1];p.push(P,C,D),p.push(C,O,D),w+=6}u.addGroup(x,w,0),x+=w}(),!1===o&&(t>0&&h(!0),e>0&&h(!1)),this.setIndex(p),this.addAttribute("position",new H(d,3)),this.addAttribute("normal",new H(f,3)),this.addAttribute("uv",new H(m,2))}function yr(t,e,n,r,i,a,o){gr.call(this,0,t,e,n,r,i,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}function xr(t,e,n,r,i,a,o){vr.call(this,0,t,e,n,r,i,a,o),this.type="ConeBufferGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}function br(t,e,n,r){J.call(this),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},this.fromBufferGeometry(new wr(t,e,n,r)),this.mergeVertices()}function wr(t,e,n,r){W.call(this),this.type="CircleBufferGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},t=t||1,e=void 0!==e?Math.max(3,e):8,n=void 0!==n?n:0,r=void 0!==r?r:2*Math.PI;var i,o,s=[],l=[],h=[],u=[],p=new c,d=new a;for(l.push(0,0,0),h.push(0,0,1),u.push(.5,.5),o=0,i=3;o<=e;o++,i+=3){var f=n+o/e*r;p.x=t*Math.cos(f),p.y=t*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),d.x=(l[i]/t+1)/2,d.y=(l[i+1]/t+1)/2,u.push(d.x,d.y)}for(i=1;i<=e;i++)s.push(i,i+1,0);this.setIndex(s),this.addAttribute("position",new H(l,3)),this.addAttribute("normal",new H(h,3)),this.addAttribute("uv",new H(u,2))}function _r(t){C.call(this),this.type="ShadowMaterial",this.color=new E(0),this.transparent=!0,this.setValues(t)}function Mr(t){tt.call(this,t),this.type="RawShaderMaterial"}function Sr(t){C.call(this),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new E(16777215),this.roughness=.5,this.metalness=.5,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}function Tr(t){Sr.call(this),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.reflectivity=.5,this.clearcoat=0,this.clearcoatRoughness=0,this.sheen=null,this.clearcoatNormalScale=new a(1,1),this.clearcoatNormalMap=null,this.transparency=0,this.setValues(t)}function Er(t){C.call(this),this.type="MeshPhongMaterial",this.color=new E(16777215),this.specular=new E(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}function Ar(t){Er.call(this),this.defines={TOON:""},this.type="MeshToonMaterial",this.gradientMap=null,this.setValues(t)}function Lr(t){C.call(this),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}function Rr(t){C.call(this),this.type="MeshLambertMaterial",this.color=new E(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(t)}function Pr(t){C.call(this),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new E(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.lights=!1,this.setValues(t)}function Cr(t){en.call(this),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}function Or(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==r?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n}function Dr(t,e,n,r){Or.call(this,t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0}function Nr(t,e,n,r){Or.call(this,t,e,n,r)}function Ir(t,e,n,r){Or.call(this,t,e,n,r)}function zr(t,e,n,r){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c.convertArray(e,this.TimeBufferType),this.values=_c.convertArray(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}function Br(t,e,n){zr.call(this,t,e,n)}function Fr(t,e,n,r){zr.call(this,t,e,n,r)}function Gr(t,e,n,r){zr.call(this,t,e,n,r)}function Ur(t,e,n,r){Or.call(this,t,e,n,r)}function Hr(t,e,n,r){zr.call(this,t,e,n,r)}function Vr(t,e,n,r){zr.call(this,t,e,n,r)}function jr(t,e,n,r){zr.call(this,t,e,n,r)}function kr(e,n,r){this.name=e,this.tracks=r,this.duration=void 0!==n?n:-1,this.uuid=t.generateUUID(),this.duration<0&&this.resetDuration()}function Wr(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");var e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return jr;case"color":return Fr;case"quaternion":return Hr;case"bool":case"boolean":return Br;case"string":return Vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type)
;if(void 0===t.times){var n=[],r=[];_c.flattenJSON(t.keys,n,r,"value"),t.times=n,t.values=r}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}function qr(t,e,n){var r=this,i=!1,a=0,o=0,s=void 0;this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===i&&void 0!==r.onStart&&r.onStart(t,a,o),i=!0},this.itemEnd=function(t){a++,void 0!==r.onProgress&&r.onProgress(t,a,o),a===o&&(i=!1,void 0!==r.onLoad&&r.onLoad())},this.itemError=function(t){void 0!==r.onError&&r.onError(t)},this.resolveURL=function(t){return s?s(t):t},this.setURLModifier=function(t){return s=t,this}}function Xr(t){this.manager=void 0!==t?t:Sc,this.crossOrigin="anonymous",this.path="",this.resourcePath=""}function Yr(t){Xr.call(this,t)}function Jr(t){Xr.call(this,t)}function Zr(t){Xr.call(this,t),this._parser=null}function Qr(t){Xr.call(this,t),this._parser=null}function Kr(t){Xr.call(this,t)}function $r(t){Xr.call(this,t)}function ti(t){Xr.call(this,t)}function ei(){this.type="Curve",this.arcLengthDivisions=200}function ni(t,e,n,r,i,a,o,s){ei.call(this),this.type="EllipseCurve",this.aX=t||0,this.aY=e||0,this.xRadius=n||1,this.yRadius=r||1,this.aStartAngle=i||0,this.aEndAngle=a||2*Math.PI,this.aClockwise=o||!1,this.aRotation=s||0}function ri(t,e,n,r,i,a){ni.call(this,t,e,n,n,r,i,a),this.type="ArcCurve"}function ii(){function t(t,a,o,s){e=t,n=o,r=-3*t+3*a-2*o-s,i=2*t-2*a+o+s}var e=0,n=0,r=0,i=0;return{initCatmullRom:function(e,n,r,i,a){t(n,r,a*(r-e),a*(i-n))},initNonuniformCatmullRom:function(e,n,r,i,a,o,s){var c=(n-e)/a-(r-e)/(a+o)+(r-n)/o,l=(r-n)/o-(i-n)/(o+s)+(i-r)/s;t(n,r,c*=o,l*=o)},calc:function(t){var a=t*t;return e+n*t+r*a+i*(a*t)}}}function ai(t,e,n,r){ei.call(this),this.type="CatmullRomCurve3",this.points=t||[],this.closed=e||!1,this.curveType=n||"centripetal",this.tension=r||.5}function oi(t,e,n,r,i){var a=.5*(r-e),o=.5*(i-n),s=t*t;return(2*n-2*r+a+o)*(t*s)+(-3*n+3*r-2*a-o)*s+a*t+n}function si(t,e,n,r){return function(t,e){var n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,r)}function ci(t,e,n,r,i){return function(t,e){var n=1-t;return n*n*n*e}(t,e)+function(t,e){var n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,r)+function(t,e){return t*t*t*e}(t,i)}function li(t,e,n,r){ei.call(this),this.type="CubicBezierCurve",this.v0=t||new a,this.v1=e||new a,this.v2=n||new a,this.v3=r||new a}function hi(t,e,n,r){ei.call(this),this.type="CubicBezierCurve3",this.v0=t||new c,this.v1=e||new c,this.v2=n||new c,this.v3=r||new c}function ui(t,e){ei.call(this),this.type="LineCurve",this.v1=t||new a,this.v2=e||new a}function pi(t,e){ei.call(this),this.type="LineCurve3",this.v1=t||new c,this.v2=e||new c}function di(t,e,n){ei.call(this),this.type="QuadraticBezierCurve",this.v0=t||new a,this.v1=e||new a,this.v2=n||new a}function fi(t,e,n){ei.call(this),this.type="QuadraticBezierCurve3",this.v0=t||new c,this.v1=e||new c,this.v2=n||new c}function mi(t){ei.call(this),this.type="SplineCurve",this.points=t||[]}function gi(){ei.call(this),this.type="CurvePath",this.curves=[],this.autoClose=!1}function vi(t){gi.call(this),this.type="Path",this.currentPoint=new a,t&&this.setFromPoints(t)}function yi(e){vi.call(this,e),this.uuid=t.generateUUID(),this.type="Shape",this.holes=[]}function xi(t,e){v.call(this),this.type="Light",this.color=new E(t),this.intensity=void 0!==e?e:1,this.receiveShadow=void 0}function bi(t,e,n){xi.call(this,t,n),this.type="HemisphereLight",this.castShadow=void 0,this.position.copy(v.DefaultUp),this.updateMatrix(),this.groundColor=new E(e)}function wi(t){this.camera=t,this.bias=0,this.radius=1,this.mapSize=new a(512,512),this.map=null,this.mapPass=null,this.matrix=new f,this._frustum=new st,this._frameExtents=new a(1,1),this._viewportCount=1,this._viewports=[new u(0,0,1,1)]}function _i(){wi.call(this,new nt(50,1,.5,500))}function Mi(t,e,n,r,i,a){xi.call(this,t,e),this.type="SpotLight",this.position.copy(v.DefaultUp),this.updateMatrix(),this.target=new v,Object.defineProperty(this,"power",{get:function(){return this.intensity*Math.PI},set:function(t){this.intensity=t/Math.PI}}),this.distance=void 0!==n?n:0,this.angle=void 0!==r?r:Math.PI/3,this.penumbra=void 0!==i?i:0,this.decay=void 0!==a?a:1,this.shadow=new _i}function Si(){wi.call(this,new nt(90,1,.5,500)),this._frameExtents=new a(4,2),this._viewportCount=6,this._viewports=[new u(2,1,1,1),new u(0,1,1,1),new u(3,1,1,1),new u(1,1,1,1),new u(3,0,1,1),new u(1,0,1,1)],this._cubeDirections=[new c(1,0,0),new c(-1,0,0),new c(0,0,1),new c(0,0,-1),new c(0,1,0),new c(0,-1,0)],this._cubeUps=[new c(0,1,0),new c(0,1,0),new c(0,1,0),new c(0,1,0),new c(0,0,1),new c(0,0,-1)]}function Ti(t,e,n,r){xi.call(this,t,e),this.type="PointLight",Object.defineProperty(this,"power",{get:function(){return 4*this.intensity*Math.PI},set:function(t){this.intensity=t/(4*Math.PI)}}),this.distance=void 0!==n?n:0,this.decay=void 0!==r?r:1,this.shadow=new Si}function Ei(t,e,n,r,i,a){et.call(this),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=void 0!==t?t:-1,this.right=void 0!==e?e:1,this.top=void 0!==n?n:1,this.bottom=void 0!==r?r:-1,this.near=void 0!==i?i:.1,this.far=void 0!==a?a:2e3,this.updateProjectionMatrix()}function Ai(){wi.call(this,new Ei(-5,5,5,-5,.5,500))}function Li(t,e){xi.call(this,t,e),this.type="DirectionalLight",this.position.copy(v.DefaultUp),this.updateMatrix(),this.target=new v,this.shadow=new Ai}function Ri(t,e){xi.call(this,t,e),this.type="AmbientLight",this.castShadow=void 0}function Pi(t,e,n,r){xi.call(this,t,e),this.type="RectAreaLight",this.width=void 0!==n?n:10,this.height=void 0!==r?r:10}function Ci(t){Xr.call(this,t),this.textures={}}function Oi(){W.call(this),this.type="InstancedBufferGeometry",this.maxInstancedCount=void 0}function Di(t,e,n,r){"number"==typeof n&&(r=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),D.call(this,t,e,n),this.meshPerAttribute=r||1}function Ni(t){Xr.call(this,t)}function Ii(t){Xr.call(this,t)}function zi(t){"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),Xr.call(this,t),this.options=void 0}function Bi(){this.type="ShapePath",this.color=new E,this.subPaths=[],this.currentPath=null}function Fi(t){this.type="Font",this.data=t}function Gi(t,e,n,r,i){var a=i.glyphs[t]||i.glyphs["?"];if(a){var o,s,c,l,h,u,p,d,f=new Bi;if(a.o)for(var m=a._cachedOutline||(a._cachedOutline=a.o.split(" ")),g=0,v=m.length;g<v;)switch(m[g++]){case"m":o=m[g++]*e+n,s=m[g++]*e+r,f.moveTo(o,s);break;case"l":o=m[g++]*e+n,s=m[g++]*e+r,f.lineTo(o,s);break;case"q":c=m[g++]*e+n,l=m[g++]*e+r,h=m[g++]*e+n,u=m[g++]*e+r,f.quadraticCurveTo(h,u,c,l);break;case"b":c=m[g++]*e+n,l=m[g++]*e+r,h=m[g++]*e+n,u=m[g++]*e+r,p=m[g++]*e+n,d=m[g++]*e+r,f.bezierCurveTo(h,u,p,d,c,l)}return{offsetX:a.ha*e,path:f}}console.error('THREE.Font: character "'+t+'" does not exists in font family '+i.familyName+".")}function Ui(t){Xr.call(this,t)}function Hi(t){Xr.call(this,t)}function Vi(){this.coefficients=[];for(var t=0;t<9;t++)this.coefficients.push(new c)}function ji(t,e){xi.call(this,void 0,e),this.sh=void 0!==t?t:new Vi}function ki(t,e,n){ji.call(this,void 0,n);var r=(new E).set(t),i=(new E).set(e),a=new c(r.r,r.g,r.b),o=new c(i.r,i.g,i.b),s=Math.sqrt(Math.PI),l=s*Math.sqrt(.75);this.sh.coefficients[0].copy(a).add(o).multiplyScalar(s),this.sh.coefficients[1].copy(a).sub(o).multiplyScalar(l)}function Wi(t,e){ji.call(this,void 0,e);var n=(new E).set(t);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}function qi(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new nt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new nt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}function Xi(t){this.autoStart=void 0===t||t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}function Yi(){v.call(this),this.type="AudioListener",this.context=Bc.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Xi}function Ji(t){v.call(this),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.startTime=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.sourceType="empty",this.filters=[]}function Zi(t){Ji.call(this,t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}function Qi(t,e){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=void 0!==e?e:2048,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}function Ki(t,e,n){this.binding=t,this.valueSize=n;var r,i=Float64Array;switch(e){case"quaternion":r=this._slerp;break;case"string":case"bool":i=Array,r=this._select;break;default:r=this._lerp}this.buffer=new i(4*n),this._mixBufferRegion=r,this.cumulativeWeight=0,this.useCount=0,this.referenceCount=0}function $i(t,e,n){var r=n||ta.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}function ta(t,e,n){this.path=e,this.parsedPath=n||ta.parseTrackName(e),this.node=ta.findNode(t,this.parsedPath.nodeName)||t,this.rootNode=t}function ea(){this.uuid=t.generateUUID(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;var e={};this._indicesByUUID=e;for(var n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};var i=this;this.stats={objects:{get total(){return i._objects.length},get inUse(){return this.total-i.nCachedObjects_}},get bindingsPerObject(){return i._bindings.length}}}function na(t,e,n){this._mixer=t,this._clip=e,this._localRoot=n||null;for(var r=e.tracks,i=r.length,a=new Array(i),o={endingStart:2400,endingEnd:2400},s=0;s!==i;++s){var c=r[s].createInterpolant(null);a[s]=c,c.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(i),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}function ra(t){this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}function ia(t){"string"==typeof t&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),t=arguments[1]),this.value=t}function aa(t,e,n){qe.call(this,t,e),this.meshPerAttribute=n||1}function oa(t,e,n,r){this.ray=new S(t,e),this.near=n||0,this.far=r||1/0,this.camera=null,this.params={Mesh:{},Line:{},LOD:{},Points:{threshold:1},Sprite:{}},Object.defineProperties(this.params,{PointCloud:{get:function(){return console.warn("THREE.Raycaster: params.PointCloud has been renamed to params.Points."),this.Points}}})}function sa(t,e){return t.distance-e.distance}function ca(t,e,n,r){if(!1!==t.visible&&(t.raycast(e,n),!0===r))for(var i=t.children,a=0,o=i.length;a<o;a++)ca(i[a],e,n,!0)}function la(t,e,n){return this.radius=void 0!==t?t:1,this.phi=void 0!==e?e:0,this.theta=void 0!==n?n:0,this}function ha(t,e,n){return this.radius=void 0!==t?t:1,this.theta=void 0!==e?e:0,this.y=void 0!==n?n:0,this}function ua(t,e){this.min=void 0!==t?t:new a(1/0,1/0),this.max=void 0!==e?e:new a(-1/0,-1/0)}function pa(t,e){this.start=void 0!==t?t:new c,this.end=void 0!==e?e:new c}function da(t){v.call(this),this.material=t,this.render=function(){}}function fa(t,e,n,r){this.object=t,this.size=void 0!==e?e:1;var i=void 0!==n?n:16711680,a=void 0!==r?r:1,o=0,s=this.object.geometry;s&&s.isGeometry?o=3*s.faces.length:s&&s.isBufferGeometry&&(o=s.attributes.normal.count);var c=new W,l=new H(2*o*3,3);c.addAttribute("position",l),rn.call(this,c,new en({color:i,linewidth:a})),this.matrixAutoUpdate=!1,this.update()}function ma(t,e){v.call(this),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e;for(var n=new W,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1],i=0,a=1;i<32;i++,a++){var o=i/32*Math.PI*2,s=a/32*Math.PI*2;r.push(Math.cos(o),Math.sin(o),1,Math.cos(s),Math.sin(s),1)}n.addAttribute("position",new H(r,3));var c=new en({fog:!1});this.cone=new rn(n,c),this.add(this.cone),this.update()}function ga(t){for(var e=function t(e){var n=[];e&&e.isBone&&n.push(e);for(var r=0;r<e.children.length;r++)n.push.apply(n,t(e.children[r]));return n}(t),n=new W,r=[],i=[],a=new E(0,0,1),o=new E(0,1,0),s=0;s<e.length;s++){var c=e[s];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),i.push(a.r,a.g,a.b),i.push(o.r,o.g,o.b))}n.addAttribute("position",new H(r,3)),n.addAttribute("color",new H(i,3));var l=new en({vertexColors:2,depthTest:!1,depthWrite:!1,transparent:!0});rn.call(this,n,l),this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}function va(t,e,n){this.light=t,this.light.updateMatrixWorld(),this.color=n;var r=new sr(e,4,2),i=new O({wireframe:!0,fog:!1});q.call(this,r,i),this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}function ya(t,e){this.type="RectAreaLightHelper",this.light=t,this.color=e;var n=new W;n.addAttribute("position",new H([1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),n.computeBoundingSphere();var r=new en({fog:!1});nn.call(this,n,r);var i=new W;i.addAttribute("position",new H([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),i.computeBoundingSphere(),this.add(new q(i,new O({side:1,fog:!1}))),this.update()}function xa(t,e,n){v.call(this),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n;var r=new wn(e);r.rotateY(.5*Math.PI),this.material=new O({wireframe:!0,fog:!1}),void 0===this.color&&(this.material.vertexColors=2);var i=r.getAttribute("position"),a=new Float32Array(3*i.count);r.addAttribute("color",new D(a,3)),this.add(new q(r,this.material)),this.update()}function ba(t,e){this.lightProbe=t,this.size=e;var n={GAMMA_OUTPUT:""},r=new tt({defines:n,uniforms:{sh:{value:this.lightProbe.sh.coefficients},intensity:{value:this.lightProbe.intensity}},vertexShader:["varying vec3 vNormal;","void main() {","\tvNormal = normalize( normalMatrix * normal );","\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );","}"].join("\n"),fragmentShader:["#define RECIPROCAL_PI 0.318309886","vec3 inverseTransformDirection( in vec3 normal, in mat4 matrix ) {","\t// matrix is assumed to be orthogonal","\treturn normalize( ( vec4( normal, 0.0 ) * matrix ).xyz );","}","vec3 linearToOutput( in vec3 a ) {","\t#ifdef GAMMA_OUTPUT","\t\treturn pow( a, vec3( 1.0 / float( GAMMA_FACTOR ) ) );","\t#else","\t\treturn a;","\t#endif","}","// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf","vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {","\t// normal is assumed to have unit length","\tfloat x = normal.x, y = normal.y, z = normal.z;","\t// band 0","\tvec3 result = shCoefficients[ 0 ] * 0.886227;","\t// band 1","\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;","\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;","\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;","\t// band 2","\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;","\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;","\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );","\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;","\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );","\treturn result;","}","uniform vec3 sh[ 9 ]; // sh coefficients","uniform float intensity; // light probe intensity","varying vec3 vNormal;","void main() {","\tvec3 normal = normalize( vNormal );","\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );","\tvec3 irradiance = shGetIrradianceAt( worldNormal, sh );","\tvec3 outgoingLight = RECIPROCAL_PI * irradiance * intensity;","\toutgoingLight = linearToOutput( outgoingLight );","\tgl_FragColor = vec4( outgoingLight, 1.0 );","}"].join("\n")}),i=new sr(1,32,16);q.call(this,i,r),this.onBeforeRender()}function wa(t,e,n,r){t=t||10,e=e||10,n=new E(void 0!==n?n:4473924),r=new E(void 0!==r?r:8947848);for(var i=e/2,a=t/e,o=t/2,s=[],c=[],l=0,h=0,u=-o;l<=e;l++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);var p=l===i?n:r;p.toArray(c,h),h+=3,p.toArray(c,h),h+=3,p.toArray(c,h),h+=3,p.toArray(c,h),h+=3}var d=new W;d.addAttribute("position",new H(s,3)),d.addAttribute("color",new H(c,3));var f=new en({vertexColors:2});rn.call(this,d,f)}function _a(t,e,n,r,i,a){t=t||10,e=e||16,n=n||8,r=r||64,i=new E(void 0!==i?i:4473924),a=new E(void 0!==a?a:8947848);var o,s,c,l,h,u,p,d=[],f=[];for(l=0;l<=e;l++)c=l/e*(2*Math.PI),o=Math.sin(c)*t,s=Math.cos(c)*t,d.push(0,0,0),d.push(o,0,s),p=1&l?i:a,f.push(p.r,p.g,p.b),f.push(p.r,p.g,p.b);for(l=0;l<=n;l++)for(p=1&l?i:a,u=t-t/n*l,h=0;h<r;h++)c=h/r*(2*Math.PI),o=Math.sin(c)*u,s=Math.cos(c)*u,d.push(o,0,s),f.push(p.r,p.g,p.b),c=(h+1)/r*(2*Math.PI),o=Math.sin(c)*u,s=Math.cos(c)*u,d.push(o,0,s),f.push(p.r,p.g,p.b);var m=new W;m.addAttribute("position",new H(d,3)),m.addAttribute("color",new H(f,3));var g=new en({vertexColors:2});rn.call(this,m,g)}function Ma(t,e,n,r){this.audio=t,this.range=e||1,this.divisionsInnerAngle=n||16,this.divisionsOuterAngle=r||2;var i=new W,a=this.divisionsInnerAngle+2*this.divisionsOuterAngle,o=new Float32Array(3*(3*a+3));i.addAttribute("position",new D(o,3));var s=new en({color:65280}),c=new en({color:16776960});nn.call(this,i,[c,s]),this.update()}function Sa(t,e,n,r){this.object=t,this.size=void 0!==e?e:1;var i=void 0!==n?n:16776960,a=void 0!==r?r:1,o=0,s=this.object.geometry;s&&s.isGeometry?o=s.faces.length:console.warn("THREE.FaceNormalsHelper: only THREE.Geometry is supported. Use THREE.VertexNormalsHelper, instead.");var c=new W,l=new H(2*o*3,3);c.addAttribute("position",l),rn.call(this,c,new en({color:i,linewidth:a})),this.matrixAutoUpdate=!1,this.update()}function Ta(t,e,n){v.call(this),this.light=t,this.light.updateMatrixWorld(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,void 0===e&&(e=1);var r=new W;r.addAttribute("position",new H([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));var i=new en({fog:!1});this.lightPlane=new nn(r,i),this.add(this.lightPlane),(r=new W).addAttribute("position",new H([0,0,0,0,0,1],3)),this.targetLine=new nn(r,i),this.add(this.targetLine),this.update()}function Ea(t){function e(t,e,r){n(t,r),n(e,r)}function n(t,e){a.push(0,0,0),o.push(e.r,e.g,e.b),void 0===s[t]&&(s[t]=[]),s[t].push(a.length/3-1)}var r=new W,i=new en({color:16777215,vertexColors:1}),a=[],o=[],s={},c=new E(16755200),l=new E(16711680),h=new E(43775),u=new E(16777215),p=new E(3355443);e("n1","n2",c),e("n2","n4",c),e("n4","n3",c),e("n3","n1",c),e("f1","f2",c),e("f2","f4",c),e("f4","f3",c),e("f3","f1",c),e("n1","f1",c),e("n2","f2",c),e("n3","f3",c),e("n4","f4",c),e("p","n1",l),e("p","n2",l),e("p","n3",l),e("p","n4",l),e("u1","u2",h),e("u2","u3",h),e("u3","u1",h),e("c","t",u),e("p","c",p),e("cn1","cn2",p),e("cn3","cn4",p),e("cf1","cf2",p),e("cf3","cf4",p),r.addAttribute("position",new H(a,3)),r.addAttribute("color",new H(o,3)),rn.call(this,r,i),this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update()}function Aa(t,e,n,r,i,a,o){_l.set(i,a,o).unproject(r);var s=e[t];if(void 0!==s)for(var c=n.getAttribute("position"),l=0,h=s.length;l<h;l++)c.setXYZ(s[l],_l.x,_l.y,_l.z)}function La(t,e){this.object=t,void 0===e&&(e=16776960);var n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),i=new W;i.setIndex(new D(n,1)),i.addAttribute("position",new D(r,3)),rn.call(this,i,new en({color:e})),this.matrixAutoUpdate=!1,this.update()}function Ra(t,e){this.type="Box3Helper",this.box=t,e=e||16776960;var n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new W;r.setIndex(new D(n,1)),r.addAttribute("position",new H([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),rn.call(this,r,new en({color:e})),this.geometry.computeBoundingSphere()}function Pa(t,e,n){this.type="PlaneHelper",this.plane=t,this.size=void 0===e?1:e;var r=void 0!==n?n:16776960,i=new W;i.addAttribute("position",new H([1,-1,1,-1,1,1,-1,-1,1,1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,1,0,0,1,0,0,0],3)),i.computeBoundingSphere(),nn.call(this,i,new en({color:r}));var a=new W;a.addAttribute("position",new H([1,1,1,-1,1,1,-1,-1,1,1,1,1,-1,-1,1,1,-1,1],3)),a.computeBoundingSphere(),this.add(new q(a,new O({color:r,opacity:.2,transparent:!0,depthWrite:!1})))}function Ca(t,e,n,r,i,a){v.call(this),void 0===t&&(t=new c(0,0,1)),void 0===e&&(e=new c(0,0,0)),void 0===n&&(n=1),void 0===r&&(r=16776960),void 0===i&&(i=.2*n),void 0===a&&(a=.2*i),void 0===Tl&&((Tl=new W).addAttribute("position",new H([0,0,0,0,1,0],3)),(El=new vr(0,.5,1,5,1)).translate(0,-.5,0)),this.position.copy(e),this.line=new nn(Tl,new en({color:r})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new q(El,new O({color:r})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,i,a)}function Oa(t){var e=[0,0,0,t=t||1,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new W;n.addAttribute("position",new H(e,3)),n.addAttribute("color",new H([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));var r=new en({vertexColors:2});rn.call(this,n,r)}function Da(t){console.warn("THREE.ClosedSplineCurve3 has been deprecated. Use THREE.CatmullRomCurve3 instead."),ai.call(this,t),this.type="catmullrom",this.closed=!0}function Na(t){console.warn("THREE.SplineCurve3 has been deprecated. Use THREE.CatmullRomCurve3 instead."),ai.call(this,t),this.type="catmullrom"}function Ia(t){console.warn("THREE.Spline has been removed. Use THREE.CatmullRomCurve3 instead."),ai.call(this,t),this.type="catmullrom"}void 0===Number.EPSILON&&(Number.EPSILON=Math.pow(2,-52)),void 0===Number.isInteger&&(Number.isInteger=function(t){return"number"==typeof t&&isFinite(t)&&Math.floor(t)===t}),void 0===Math.sign&&(Math.sign=function(t){return t<0?-1:t>0?1:+t}),"name"in Function.prototype==0&&Object.defineProperty(Function.prototype,"name",{get:function(){return this.toString().match(/^\s*function\s*([^\(\s]*)/)[1]}}),void 0===Object.assign&&(Object.assign=function(t){if(null==t)throw new TypeError("Cannot convert undefined or null to object");for(var e=Object(t),n=1;n<arguments.length;n++){var r=arguments[n];if(null!=r)for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e}),Object.assign(n.prototype,{addEventListener:function(t,e){void 0===this._listeners&&(this._listeners={});var n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)},hasEventListener:function(t,e){if(void 0===this._listeners)return!1;var n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)},removeEventListener:function(t,e){if(void 0!==this._listeners){var n=this._listeners[t];if(void 0!==n){var r=n.indexOf(e);-1!==r&&n.splice(r,1)}}},dispatchEvent:function(t){if(void 0!==this._listeners){var e=this._listeners[t.type];if(void 0!==e){t.target=this;for(var n=e.slice(0),r=0,i=n.length;r<i;r++)n[r].call(this,t)}}}});for(var za=[],Ba=0;Ba<256;Ba++)za[Ba]=(Ba<16?"0":"")+Ba.toString(16);var t={DEG2RAD:Math.PI/180,RAD2DEG:180/Math.PI,generateUUID:function(){var t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,r=4294967295*Math.random()|0;return(za[255&t]+za[t>>8&255]+za[t>>16&255]+za[t>>24&255]+"-"+za[255&e]+za[e>>8&255]+"-"+za[e>>16&15|64]+za[e>>24&255]+"-"+za[63&n|128]+za[n>>8&255]+"-"+za[n>>16&255]+za[n>>24&255]+za[255&r]+za[r>>8&255]+za[r>>16&255]+za[r>>24&255]).toUpperCase()},clamp:function(t,e,n){return Math.max(e,Math.min(n,t))},euclideanModulo:function(t,e){return(t%e+e)%e},mapLinear:function(t,e,n,r,i){return r+(t-e)*(i-r)/(n-e)},lerp:function(t,e,n){return(1-n)*t+n*e},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},degToRad:function(e){return e*t.DEG2RAD},radToDeg:function(e){return e*t.RAD2DEG},isPowerOfTwo:function(t){return 0==(t&t-1)&&0!==t},ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:function(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}};Object.defineProperties(a.prototype,{width:{get:function(){return this.x},set:function(t){this.x=t}},height:{get:function(){return this.y},set:function(t){this.y=t}}}),Object.assign(a.prototype,{isVector2:!0,set:function(t,e){return this.x=t,this.y=e,this},setScalar:function(t){return this.x=t,this.y=t,this},setX:function(t){return this.x=t,this},setY:function(t){return this.y=t,this},setComponent:function(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this},getComponent:function(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}},clone:function(){return new this.constructor(this.x,this.y)},copy:function(t){return this.x=t.x,this.y=t.y,this},add:function(t,e){return void 0!==e?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this)},addScalar:function(t){return this.x+=t,this.y+=t,this},addVectors:function(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this},addScaledVector:function(t,e){return this.x+=t.x*e,this.y+=t.y*e,this},sub:function(t,e){return void 0!==e?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this)},subScalar:function(t){return this.x-=t,this.y-=t,this},subVectors:function(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this},multiply:function(t){return this.x*=t.x,this.y*=t.y,this},multiplyScalar:function(t){return this.x*=t,this.y*=t,this},divide:function(t){return this.x/=t.x,this.y/=t.y,this},divideScalar:function(t){return this.multiplyScalar(1/t)},applyMatrix3:function(t){var e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this},min:function(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this},max:function(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this},clamp:function(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this},clampScalar:function(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this},clampLength:function(t,e){var n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))},floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this},negate:function(){return this.x=-this.x,this.y=-this.y,this},dot:function(t){return this.x*t.x+this.y*t.y},cross:function(t){return this.x*t.y-this.y*t.x},lengthSq:function(){return this.x*this.x+this.y*this.y},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y)},manhattanLength:function(){return Math.abs(this.x)+Math.abs(this.y)},normalize:function(){return this.divideScalar(this.length()||1)},angle:function(){var t=Math.atan2(this.y,this.x);return t<0&&(t+=2*Math.PI),t},distanceTo:function(t){return Math.sqrt(this.distanceToSquared(t))},distanceToSquared:function(t){var e=this.x-t.x,n=this.y-t.y;return e*e+n*n},manhattanDistanceTo:function(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)},setLength:function(t){return this.normalize().multiplyScalar(t)},lerp:function(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this},lerpVectors:function(t,e,n){return this.subVectors(e,t).multiplyScalar(n).add(t)},equals:function(t){return t.x===this.x&&t.y===this.y},fromArray:function(t,e){return void 0===e&&(e=0),this.x=t[e],this.y=t[e+1],this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this.x,t[e+1]=this.y,t},fromBufferAttribute:function(t,e,n){return void 0!==n&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this},rotateAround:function(t,e){var n=Math.cos(e),r=Math.sin(e),i=this.x-t.x,a=this.y-t.y;return this.x=i*n-a*r+t.x,this.y=i*r+a*n+t.y,this}}),Object.assign(o,{slerp:function(t,e,n,r){return n.copy(t).slerp(e,r)},slerpFlat:function(t,e,n,r,i,a,o){var s=n[r+0],c=n[r+1],l=n[r+2],h=n[r+3],u=i[a+0],p=i[a+1],d=i[a+2],f=i[a+3];if(h!==f||s!==u||c!==p||l!==d){var m=1-o,g=s*u+c*p+l*d+h*f,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){var x=Math.sqrt(y),b=Math.atan2(x,g*v);m=Math.sin(m*b)/x,o=Math.sin(o*b)/x}var w=o*v;if(s=s*m+u*w,c=c*m+p*w,l=l*m+d*w,h=h*m+f*w,m===1-o){var _=1/Math.sqrt(s*s+c*c+l*l+h*h);s*=_,c*=_,l*=_,h*=_}}t[e]=s,t[e+1]=c,t[e+2]=l,t[e+3]=h}}),Object.defineProperties(o.prototype,{x:{get:function(){return this._x},set:function(t){this._x=t,this._onChangeCallback()}},y:{get:function(){return this._y},set:function(t){this._y=t,this._onChangeCallback()}},z:{get:function(){return this._z},set:function(t){this._z=t,this._onChangeCallback()}},w:{get:function(){return this._w},set:function(t){this._w=t,this._onChangeCallback()}}}),Object.assign(o.prototype,{isQuaternion:!0,set:function(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this},clone:function(){return new this.constructor(this._x,this._y,this._z,this._w)},copy:function(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this},setFromEuler:function(t,e){if(!t||!t.isEuler)throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");var n=t._x,r=t._y,i=t._z,a=t.order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),h=o(i/2),u=s(n/2),p=s(r/2),d=s(i/2);return"XYZ"===a?(this._x=u*l*h+c*p*d,this._y=c*p*h-u*l*d,this._z=c*l*d+u*p*h,this._w=c*l*h-u*p*d):"YXZ"===a?(this._x=u*l*h+c*p*d,this._y=c*p*h-u*l*d,this._z=c*l*d-u*p*h,this._w=c*l*h+u*p*d):"ZXY"===a?(this._x=u*l*h-c*p*d,this._y=c*p*h+u*l*d,this._z=c*l*d+u*p*h,this._w=c*l*h-u*p*d):"ZYX"===a?(this._x=u*l*h-c*p*d,this._y=c*p*h+u*l*d,this._z=c*l*d-u*p*h,this._w=c*l*h+u*p*d):"YZX"===a?(this._x=u*l*h+c*p*d,this._y=c*p*h+u*l*d,this._z=c*l*d-u*p*h,this._w=c*l*h-u*p*d):"XZY"===a&&(this._x=u*l*h-c*p*d,this._y=c*p*h-u*l*d,this._z=c*l*d+u*p*h,this._w=c*l*h+u*p*d),!1!==e&&this._onChangeCallback(),this},setFromAxisAngle:function(t,e){var n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this},setFromRotationMatrix:function(t){var e,n=t.elements,r=n[0],i=n[4],a=n[8],o=n[1],s=n[5],c=n[9],l=n[2],h=n[6],u=n[10],p=r+s+u;return p>0?(e=.5/Math.sqrt(p+1),this._w=.25/e,this._x=(h-c)*e,this._y=(a-l)*e,this._z=(o-i)*e):r>s&&r>u?(e=2*Math.sqrt(1+r-s-u),this._w=(h-c)/e,this._x=.25*e,this._y=(i+o)/e,this._z=(a+l)/e):s>u?(e=2*Math.sqrt(1+s-r-u),this._w=(a-l)/e,this._x=(i+o)/e,this._y=.25*e,this._z=(c+h)/e):(e=2*Math.sqrt(1+u-r-s),this._w=(o-i)/e,this._x=(a+l)/e,this._y=(c+h)/e,this._z=.25*e),
this._onChangeCallback(),this},setFromUnitVectors:function(t,e){var n=t.dot(e)+1;return n<1e-6?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()},angleTo:function(e){return 2*Math.acos(Math.abs(t.clamp(this.dot(e),-1,1)))},rotateTowards:function(t,e){var n=this.angleTo(t);if(0===n)return this;var r=Math.min(1,e/n);return this.slerp(t,r),this},inverse:function(){return this.conjugate()},conjugate:function(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this},dot:function(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w},lengthSq:function(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w},length:function(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)},normalize:function(){var t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this},multiply:function(t,e){return void 0!==e?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(t,e)):this.multiplyQuaternions(this,t)},premultiply:function(t){return this.multiplyQuaternions(t,this)},multiplyQuaternions:function(t,e){var n=t._x,r=t._y,i=t._z,a=t._w,o=e._x,s=e._y,c=e._z,l=e._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this},slerp:function(t,e){if(0===e)return this;if(1===e)return this.copy(t);var n=this._x,r=this._y,i=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+i*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;var s=1-o*o;if(s<=Number.EPSILON){var c=1-e;return this._w=c*a+e*this._w,this._x=c*n+e*this._x,this._y=c*r+e*this._y,this._z=c*i+e*this._z,this.normalize(),this._onChangeCallback(),this}var l=Math.sqrt(s),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=i*u+this._z*p,this._onChangeCallback(),this},equals:function(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w},fromArray:function(t,e){return void 0===e&&(e=0),this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t},_onChange:function(t){return this._onChangeCallback=t,this},_onChangeCallback:function(){}});var Fa=new c,Ga=new o;Object.assign(c.prototype,{isVector3:!0,set:function(t,e,n){return this.x=t,this.y=e,this.z=n,this},setScalar:function(t){return this.x=t,this.y=t,this.z=t,this},setX:function(t){return this.x=t,this},setY:function(t){return this.y=t,this},setZ:function(t){return this.z=t,this},setComponent:function(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this},getComponent:function(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}},clone:function(){return new this.constructor(this.x,this.y,this.z)},copy:function(t){return this.x=t.x,this.y=t.y,this.z=t.z,this},add:function(t,e){return void 0!==e?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this)},addScalar:function(t){return this.x+=t,this.y+=t,this.z+=t,this},addVectors:function(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this},addScaledVector:function(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this},sub:function(t,e){return void 0!==e?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this)},subScalar:function(t){return this.x-=t,this.y-=t,this.z-=t,this},subVectors:function(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this},multiply:function(t,e){return void 0!==e?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(t,e)):(this.x*=t.x,this.y*=t.y,this.z*=t.z,this)},multiplyScalar:function(t){return this.x*=t,this.y*=t,this.z*=t,this},multiplyVectors:function(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this},applyEuler:function(t){return t&&t.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Ga.setFromEuler(t))},applyAxisAngle:function(t,e){return this.applyQuaternion(Ga.setFromAxisAngle(t,e))},applyMatrix3:function(t){var e=this.x,n=this.y,r=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*r,this.y=i[1]*e+i[4]*n+i[7]*r,this.z=i[2]*e+i[5]*n+i[8]*r,this},applyMatrix4:function(t){var e=this.x,n=this.y,r=this.z,i=t.elements,a=1/(i[3]*e+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*e+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*e+i[6]*n+i[10]*r+i[14])*a,this},applyQuaternion:function(t){var e=this.x,n=this.y,r=this.z,i=t.x,a=t.y,o=t.z,s=t.w,c=s*e+a*r-o*n,l=s*n+o*e-i*r,h=s*r+i*n-a*e,u=-i*e-a*n-o*r;return this.x=c*s+u*-i+l*-o-h*-a,this.y=l*s+u*-a+h*-i-c*-o,this.z=h*s+u*-o+c*-a-l*-i,this},project:function(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)},unproject:function(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)},transformDirection:function(t){var e=this.x,n=this.y,r=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*r,this.y=i[1]*e+i[5]*n+i[9]*r,this.z=i[2]*e+i[6]*n+i[10]*r,this.normalize()},divide:function(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this},divideScalar:function(t){return this.multiplyScalar(1/t)},min:function(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this},max:function(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this},clamp:function(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this},clampScalar:function(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this},clampLength:function(t,e){var n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))},floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this},negate:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},dot:function(t){return this.x*t.x+this.y*t.y+this.z*t.z},lengthSq:function(){return this.x*this.x+this.y*this.y+this.z*this.z},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)},manhattanLength:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)},normalize:function(){return this.divideScalar(this.length()||1)},setLength:function(t){return this.normalize().multiplyScalar(t)},lerp:function(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this},lerpVectors:function(t,e,n){return this.subVectors(e,t).multiplyScalar(n).add(t)},cross:function(t,e){return void 0!==e?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(t,e)):this.crossVectors(this,t)},crossVectors:function(t,e){var n=t.x,r=t.y,i=t.z,a=e.x,o=e.y,s=e.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this},projectOnVector:function(t){var e=t.dot(this)/t.lengthSq();return this.copy(t).multiplyScalar(e)},projectOnPlane:function(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)},reflect:function(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))},angleTo:function(e){var n=this.dot(e)/Math.sqrt(this.lengthSq()*e.lengthSq());return Math.acos(t.clamp(n,-1,1))},distanceTo:function(t){return Math.sqrt(this.distanceToSquared(t))},distanceToSquared:function(t){var e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r},manhattanDistanceTo:function(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)},setFromSpherical:function(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)},setFromSphericalCoords:function(t,e,n){var r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this},setFromCylindrical:function(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)},setFromCylindricalCoords:function(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this},setFromMatrixPosition:function(t){var e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this},setFromMatrixScale:function(t){var e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this},setFromMatrixColumn:function(t,e){return this.fromArray(t.elements,4*e)},equals:function(t){return t.x===this.x&&t.y===this.y&&t.z===this.z},fromArray:function(t,e){return void 0===e&&(e=0),this.x=t[e],this.y=t[e+1],this.z=t[e+2],this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t},fromBufferAttribute:function(t,e,n){return void 0!==n&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}});var Ua=new c;Object.assign(l.prototype,{isMatrix3:!0,set:function(t,e,n,r,i,a,o,s,c){var l=this.elements;return l[0]=t,l[1]=r,l[2]=o,l[3]=e,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this},identity:function(){return this.set(1,0,0,0,1,0,0,0,1),this},clone:function(){return(new this.constructor).fromArray(this.elements)},copy:function(t){var e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this},setFromMatrix4:function(t){var e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this},applyToBufferAttribute:function(t){for(var e=0,n=t.count;e<n;e++)Ua.x=t.getX(e),Ua.y=t.getY(e),Ua.z=t.getZ(e),Ua.applyMatrix3(this),t.setXYZ(e,Ua.x,Ua.y,Ua.z);return t},multiply:function(t){return this.multiplyMatrices(this,t)},premultiply:function(t){return this.multiplyMatrices(t,this)},multiplyMatrices:function(t,e){var n=t.elements,r=e.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],h=n[7],u=n[2],p=n[5],d=n[8],f=r[0],m=r[3],g=r[6],v=r[1],y=r[4],x=r[7],b=r[2],w=r[5],_=r[8];return i[0]=a*f+o*v+s*b,i[3]=a*m+o*y+s*w,i[6]=a*g+o*x+s*_,i[1]=c*f+l*v+h*b,i[4]=c*m+l*y+h*w,i[7]=c*g+l*x+h*_,i[2]=u*f+p*v+d*b,i[5]=u*m+p*y+d*w,i[8]=u*g+p*x+d*_,this},multiplyScalar:function(t){var e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this},determinant:function(){var t=this.elements,e=t[0],n=t[1],r=t[2],i=t[3],a=t[4],o=t[5],s=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-n*i*l+n*o*s+r*i*c-r*a*s},getInverse:function(t,e){t&&t.isMatrix4&&console.error("THREE.Matrix3: .getInverse() no longer takes a Matrix4 argument.");var n=t.elements,r=this.elements,i=n[0],a=n[1],o=n[2],s=n[3],c=n[4],l=n[5],h=n[6],u=n[7],p=n[8],d=p*c-l*u,f=l*h-p*s,m=u*s-c*h,g=i*d+a*f+o*m;if(0===g){var v="THREE.Matrix3: .getInverse() can't invert matrix, determinant is 0";if(!0===e)throw new Error(v);return console.warn(v),this.identity()}var y=1/g;return r[0]=d*y,r[1]=(o*u-p*a)*y,r[2]=(l*a-o*c)*y,r[3]=f*y,r[4]=(p*i-o*h)*y,r[5]=(o*s-l*i)*y,r[6]=m*y,r[7]=(a*h-u*i)*y,r[8]=(c*i-a*s)*y,this},transpose:function(){var t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this},getNormalMatrix:function(t){return this.setFromMatrix4(t).getInverse(this).transpose()},transposeIntoArray:function(t){var e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this},setUvTransform:function(t,e,n,r,i,a,o){var s=Math.cos(i),c=Math.sin(i);this.set(n*s,n*c,-n*(s*a+c*o)+a+t,-r*c,r*s,-r*(-c*a+s*o)+o+e,0,0,1)},scale:function(t,e){var n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=e,n[4]*=e,n[7]*=e,this},rotate:function(t){var e=Math.cos(t),n=Math.sin(t),r=this.elements,i=r[0],a=r[3],o=r[6],s=r[1],c=r[4],l=r[7];return r[0]=e*i+n*s,r[3]=e*a+n*c,r[6]=e*o+n*l,r[1]=-n*i+e*s,r[4]=-n*a+e*c,r[7]=-n*o+e*l,this},translate:function(t,e){var n=this.elements;return n[0]+=t*n[2],n[3]+=t*n[5],n[6]+=t*n[8],n[1]+=e*n[2],n[4]+=e*n[5],n[7]+=e*n[8],this},equals:function(t){for(var e=this.elements,n=t.elements,r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0},fromArray:function(t,e){void 0===e&&(e=0);for(var n=0;n<9;n++)this.elements[n]=t[n+e];return this},toArray:function(t,e){void 0===t&&(t=[]),void 0===e&&(e=0);var n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}});var Ha={getDataURL:function(t){return t.src}},Va=0;h.DEFAULT_IMAGE=void 0,h.DEFAULT_MAPPING=300,h.prototype=Object.assign(Object.create(n.prototype),{constructor:h,isTexture:!0,updateMatrix:function(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.name=t.name,this.image=t.image,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this},toJSON:function(e){var n=void 0===e||"string"==typeof e;if(!n&&void 0!==e.textures[this.uuid])return e.textures[this.uuid];var r={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(void 0!==this.image){var i=this.image;if(void 0===i.uuid&&(i.uuid=t.generateUUID()),!n&&void 0===e.images[i.uuid]){var a;if(Array.isArray(i)){a=[];for(var o=0,s=i.length;o<s;o++)a.push(Ha.getDataURL(i[o]))}else a=Ha.getDataURL(i);e.images[i.uuid]={uuid:i.uuid,url:a}}r.image=i.uuid}return n||(e.textures[this.uuid]=r),r},dispose:function(){this.dispatchEvent({type:"dispose"})},transformUv:function(t){if(300!==this.mapping)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}}),Object.defineProperty(h.prototype,"needsUpdate",{set:function(t){!0===t&&this.version++}}),Object.defineProperties(u.prototype,{width:{get:function(){return this.z},set:function(t){this.z=t}},height:{get:function(){return this.w},set:function(t){this.w=t}}}),Object.assign(u.prototype,{isVector4:!0,set:function(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this},setScalar:function(t){return this.x=t,this.y=t,this.z=t,this.w=t,this},setX:function(t){return this.x=t,this},setY:function(t){return this.y=t,this},setZ:function(t){return this.z=t,this},setW:function(t){return this.w=t,this},setComponent:function(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this},getComponent:function(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}},clone:function(){return new this.constructor(this.x,this.y,this.z,this.w)},copy:function(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this},add:function(t,e){return void 0!==e?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(t,e)):(this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this)},addScalar:function(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this},addVectors:function(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this},addScaledVector:function(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this},sub:function(t,e){return void 0!==e?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(t,e)):(this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this)},subScalar:function(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this},subVectors:function(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this},multiplyScalar:function(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this},applyMatrix4:function(t){var e=this.x,n=this.y,r=this.z,i=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*i,this},divideScalar:function(t){return this.multiplyScalar(1/t)},setAxisAngleFromQuaternion:function(t){this.w=2*Math.acos(t.w);var e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this},setAxisAngleFromRotationMatrix:function(t){var e,n,r,i,a=t.elements,o=a[0],s=a[4],c=a[8],l=a[1],h=a[5],u=a[9],p=a[2],d=a[6],f=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-p)<.01&&Math.abs(u-d)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+p)<.1&&Math.abs(u+d)<.1&&Math.abs(o+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;var m=(o+1)/2,g=(h+1)/2,v=(f+1)/2,y=(s+l)/4,x=(c+p)/4,b=(u+d)/4;return m>g&&m>v?m<.01?(n=0,r=.707106781,i=.707106781):(r=y/(n=Math.sqrt(m)),i=x/n):g>v?g<.01?(n=.707106781,r=0,i=.707106781):(n=y/(r=Math.sqrt(g)),i=b/r):v<.01?(n=.707106781,r=.707106781,i=0):(n=x/(i=Math.sqrt(v)),r=b/i),this.set(n,r,i,e),this}var w=Math.sqrt((d-u)*(d-u)+(c-p)*(c-p)+(l-s)*(l-s));return Math.abs(w)<.001&&(w=1),this.x=(d-u)/w,this.y=(c-p)/w,this.z=(l-s)/w,this.w=Math.acos((o+h+f-1)/2),this},min:function(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this},max:function(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this},clamp:function(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this},clampScalar:function(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this},clampLength:function(t,e){var n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))},floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this},negate:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this},dot:function(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w},lengthSq:function(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)},manhattanLength:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)},normalize:function(){return this.divideScalar(this.length()||1)},setLength:function(t){return this.normalize().multiplyScalar(t)},lerp:function(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this},lerpVectors:function(t,e,n){return this.subVectors(e,t).multiplyScalar(n).add(t)},equals:function(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w},fromArray:function(t,e){return void 0===e&&(e=0),this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t},fromBufferAttribute:function(t,e,n){return void 0!==n&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}}),p.prototype=Object.assign(Object.create(n.prototype),{constructor:p,isWebGLRenderTarget:!0,setSize:function(t,e){this.width===t&&this.height===e||(this.width=t,this.height=e,this.texture.image.width=t,this.texture.image.height=e,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.width=t.width,this.height=t.height,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.depthTexture=t.depthTexture,this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),d.prototype=Object.assign(Object.create(p.prototype),{constructor:d,isWebGLMultisampleRenderTarget:!0,copy:function(t){return p.prototype.copy.call(this,t),this.samples=t.samples,this}});var ja=new c,ka=new f,Wa=new c(0,0,0),qa=new c(1,1,1),Xa=new c,Ya=new c,Ja=new c;Object.assign(f.prototype,{isMatrix4:!0,set:function(t,e,n,r,i,a,o,s,c,l,h,u,p,d,f,m){var g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=h,g[14]=u,g[3]=p,g[7]=d,g[11]=f,g[15]=m,this},identity:function(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this},clone:function(){return(new f).fromArray(this.elements)},copy:function(t){var e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this},copyPosition:function(t){var e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this},extractBasis:function(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this},makeBasis:function(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this},extractRotation:function(t){var e=this.elements,n=t.elements,r=1/ja.setFromMatrixColumn(t,0).length(),i=1/ja.setFromMatrixColumn(t,1).length(),a=1/ja.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this},makeRotationFromEuler:function(t){t&&t.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");var e=this.elements,n=t.x,r=t.y,i=t.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),h=Math.sin(i);if("XYZ"===t.order){var u=a*l,p=a*h,d=o*l,f=o*h;e[0]=s*l,e[4]=-s*h,e[8]=c,e[1]=p+d*c,e[5]=u-f*c,e[9]=-o*s,e[2]=f-u*c,e[6]=d+p*c,e[10]=a*s}else if("YXZ"===t.order){var m=s*l,g=s*h,v=c*l,y=c*h;e[0]=m+y*o,e[4]=v*o-g,e[8]=a*c,e[1]=a*h,e[5]=a*l,e[9]=-o,e[2]=g*o-v,e[6]=y+m*o,e[10]=a*s}else if("ZXY"===t.order)m=s*l,g=s*h,v=c*l,y=c*h,e[0]=m-y*o,e[4]=-a*h,e[8]=v+g*o,e[1]=g+v*o,e[5]=a*l,e[9]=y-m*o,e[2]=-a*c,e[6]=o,e[10]=a*s;else if("ZYX"===t.order)u=a*l,p=a*h,d=o*l,f=o*h,e[0]=s*l,e[4]=d*c-p,e[8]=u*c+f,e[1]=s*h,e[5]=f*c+u,e[9]=p*c-d,e[2]=-c,e[6]=o*s,e[10]=a*s;else if("YZX"===t.order){var x=a*s,b=a*c,w=o*s,_=o*c;e[0]=s*l,e[4]=_-x*h,e[8]=w*h+b,e[1]=h,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=b*h+w,e[10]=x-_*h}else"XZY"===t.order&&(x=a*s,b=a*c,w=o*s,_=o*c,e[0]=s*l,e[4]=-h,e[8]=c*l,e[1]=x*h+_,e[5]=a*l,e[9]=b*h-w,e[2]=w*h-b,e[6]=o*l,e[10]=_*h+x);return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this},makeRotationFromQuaternion:function(t){return this.compose(Wa,t,qa)},lookAt:function(t,e,n){var r=this.elements;return Ja.subVectors(t,e),0===Ja.lengthSq()&&(Ja.z=1),Ja.normalize(),Xa.crossVectors(n,Ja),0===Xa.lengthSq()&&(1===Math.abs(n.z)?Ja.x+=1e-4:Ja.z+=1e-4,Ja.normalize(),Xa.crossVectors(n,Ja)),Xa.normalize(),Ya.crossVectors(Ja,Xa),r[0]=Xa.x,r[4]=Ya.x,r[8]=Ja.x,r[1]=Xa.y,r[5]=Ya.y,r[9]=Ja.y,r[2]=Xa.z,r[6]=Ya.z,r[10]=Ja.z,this},multiply:function(t,e){return void 0!==e?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(t,e)):this.multiplyMatrices(this,t)},premultiply:function(t){return this.multiplyMatrices(t,this)},multiplyMatrices:function(t,e){var n=t.elements,r=e.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],h=n[5],u=n[9],p=n[13],d=n[2],f=n[6],m=n[10],g=n[14],v=n[3],y=n[7],x=n[11],b=n[15],w=r[0],_=r[4],M=r[8],S=r[12],T=r[1],E=r[5],A=r[9],L=r[13],R=r[2],P=r[6],C=r[10],O=r[14],D=r[3],N=r[7],I=r[11],z=r[15];return i[0]=a*w+o*T+s*R+c*D,i[4]=a*_+o*E+s*P+c*N,i[8]=a*M+o*A+s*C+c*I,i[12]=a*S+o*L+s*O+c*z,i[1]=l*w+h*T+u*R+p*D,i[5]=l*_+h*E+u*P+p*N,i[9]=l*M+h*A+u*C+p*I,i[13]=l*S+h*L+u*O+p*z,i[2]=d*w+f*T+m*R+g*D,i[6]=d*_+f*E+m*P+g*N,i[10]=d*M+f*A+m*C+g*I,i[14]=d*S+f*L+m*O+g*z,i[3]=v*w+y*T+x*R+b*D,i[7]=v*_+y*E+x*P+b*N,i[11]=v*M+y*A+x*C+b*I,i[15]=v*S+y*L+x*O+b*z,this},multiplyScalar:function(t){var e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this},applyToBufferAttribute:function(t){for(var e=0,n=t.count;e<n;e++)ja.x=t.getX(e),ja.y=t.getY(e),ja.z=t.getZ(e),ja.applyMatrix4(this),t.setXYZ(e,ja.x,ja.y,ja.z);return t},determinant:function(){var t=this.elements,e=t[0],n=t[4],r=t[8],i=t[12],a=t[1],o=t[5],s=t[9],c=t[13],l=t[2],h=t[6],u=t[10],p=t[14];return t[3]*(+i*s*h-r*c*h-i*o*u+n*c*u+r*o*p-n*s*p)+t[7]*(+e*s*p-e*c*u+i*a*u-r*a*p+r*c*l-i*s*l)+t[11]*(+e*c*h-e*o*p-i*a*h+n*a*p+i*o*l-n*c*l)+t[15]*(-r*o*l-e*s*h+e*o*u+r*a*h-n*a*u+n*s*l)},transpose:function(){var t,e=this.elements;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this},setPosition:function(t,e,n){var r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this},getInverse:function(t,e){var n=this.elements,r=t.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],h=r[6],u=r[7],p=r[8],d=r[9],f=r[10],m=r[11],g=r[12],v=r[13],y=r[14],x=r[15],b=d*y*u-v*f*u+v*h*m-l*y*m-d*h*x+l*f*x,w=g*f*u-p*y*u-g*h*m+c*y*m+p*h*x-c*f*x,_=p*v*u-g*d*u+g*l*m-c*v*m-p*l*x+c*d*x,M=g*d*h-p*v*h-g*l*f+c*v*f+p*l*y-c*d*y,S=i*b+a*w+o*_+s*M;if(0===S){var T="THREE.Matrix4: .getInverse() can't invert matrix, determinant is 0";if(!0===e)throw new Error(T);return console.warn(T),this.identity()}var E=1/S;return n[0]=b*E,n[1]=(v*f*s-d*y*s-v*o*m+a*y*m+d*o*x-a*f*x)*E,n[2]=(l*y*s-v*h*s+v*o*u-a*y*u-l*o*x+a*h*x)*E,n[3]=(d*h*s-l*f*s-d*o*u+a*f*u+l*o*m-a*h*m)*E,n[4]=w*E,n[5]=(p*y*s-g*f*s+g*o*m-i*y*m-p*o*x+i*f*x)*E,n[6]=(g*h*s-c*y*s-g*o*u+i*y*u+c*o*x-i*h*x)*E,n[7]=(c*f*s-p*h*s+p*o*u-i*f*u-c*o*m+i*h*m)*E,n[8]=_*E,n[9]=(g*d*s-p*v*s-g*a*m+i*v*m+p*a*x-i*d*x)*E,n[10]=(c*v*s-g*l*s+g*a*u-i*v*u-c*a*x+i*l*x)*E,n[11]=(p*l*s-c*d*s-p*a*u+i*d*u+c*a*m-i*l*m)*E,n[12]=M*E,n[13]=(p*v*o-g*d*o+g*a*f-i*v*f-p*a*y+i*d*y)*E,n[14]=(g*l*o-c*v*o-g*a*h+i*v*h+c*a*y-i*l*y)*E,n[15]=(c*d*o-p*l*o+p*a*h-i*d*h-c*a*f+i*l*f)*E,this},scale:function(t){var e=this.elements,n=t.x,r=t.y,i=t.z;return e[0]*=n,e[4]*=r,e[8]*=i,e[1]*=n,e[5]*=r,e[9]*=i,e[2]*=n,e[6]*=r,e[10]*=i,e[3]*=n,e[7]*=r,e[11]*=i,this},getMaxScaleOnAxis:function(){var t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))},makeTranslation:function(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this},makeRotationX:function(t){var e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this},makeRotationY:function(t){var e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this},makeRotationZ:function(t){var e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this},makeRotationAxis:function(t,e){var n=Math.cos(e),r=Math.sin(e),i=1-n,a=t.x,o=t.y,s=t.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this},makeScale:function(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this},makeShear:function(t,e,n){return this.set(1,e,n,0,t,1,n,0,t,e,1,0,0,0,0,1),this},compose:function(t,e,n){var r=this.elements,i=e._x,a=e._y,o=e._z,s=e._w,c=i+i,l=a+a,h=o+o,u=i*c,p=i*l,d=i*h,f=a*l,m=a*h,g=o*h,v=s*c,y=s*l,x=s*h,b=n.x,w=n.y,_=n.z;return r[0]=(1-(f+g))*b,r[1]=(p+x)*b,r[2]=(d-y)*b,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(u+g))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(d+y)*_,r[9]=(m-v)*_,r[10]=(1-(u+f))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this},decompose:function(t,e,n){var r=this.elements,i=ja.set(r[0],r[1],r[2]).length(),a=ja.set(r[4],r[5],r[6]).length(),o=ja.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),t.x=r[12],t.y=r[13],t.z=r[14],ka.copy(this);var s=1/i,c=1/a,l=1/o;return ka.elements[0]*=s,ka.elements[1]*=s,ka.elements[2]*=s,ka.elements[4]*=c,ka.elements[5]*=c,ka.elements[6]*=c,ka.elements[8]*=l,ka.elements[9]*=l,ka.elements[10]*=l,e.setFromRotationMatrix(ka),n.x=i,n.y=a,n.z=o,this},makePerspective:function(t,e,n,r,i,a){void 0===a&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");var o=this.elements,s=2*i/(e-t),c=2*i/(n-r),l=(e+t)/(e-t),h=(n+r)/(n-r),u=-(a+i)/(a-i),p=-2*a*i/(a-i);return o[0]=s,o[4]=0,o[8]=l,o[12]=0,o[1]=0,o[5]=c,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this},makeOrthographic:function(t,e,n,r,i,a){var o=this.elements,s=1/(e-t),c=1/(n-r),l=1/(a-i),h=(e+t)*s,u=(n+r)*c,p=(a+i)*l;return o[0]=2*s,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*l,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this},equals:function(t){for(var e=this.elements,n=t.elements,r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0},fromArray:function(t,e){void 0===e&&(e=0);for(var n=0;n<16;n++)this.elements[n]=t[n+e];return this
},toArray:function(t,e){void 0===t&&(t=[]),void 0===e&&(e=0);var n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}});var Za=new f,Qa=new o;m.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"],m.DefaultOrder="XYZ",Object.defineProperties(m.prototype,{x:{get:function(){return this._x},set:function(t){this._x=t,this._onChangeCallback()}},y:{get:function(){return this._y},set:function(t){this._y=t,this._onChangeCallback()}},z:{get:function(){return this._z},set:function(t){this._z=t,this._onChangeCallback()}},order:{get:function(){return this._order},set:function(t){this._order=t,this._onChangeCallback()}}}),Object.assign(m.prototype,{isEuler:!0,set:function(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._order=r||this._order,this._onChangeCallback(),this},clone:function(){return new this.constructor(this._x,this._y,this._z,this._order)},copy:function(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this},setFromRotationMatrix:function(e,n,r){var i=t.clamp,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],h=a[5],u=a[9],p=a[2],d=a[6],f=a[10];return"XYZ"===(n=n||this._order)?(this._y=Math.asin(i(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,h),this._z=0)):"YXZ"===n?(this._x=Math.asin(-i(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,o),this._z=0)):"ZXY"===n?(this._x=Math.asin(i(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,o))):"ZYX"===n?(this._y=Math.asin(-i(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,h))):"YZX"===n?(this._z=Math.asin(i(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(c,f))):"XZY"===n?(this._z=Math.asin(-i(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-u,f),this._y=0)):console.warn("THREE.Euler: .setFromRotationMatrix() given unsupported order: "+n),this._order=n,!1!==r&&this._onChangeCallback(),this},setFromQuaternion:function(t,e,n){return Za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Za,e,n)},setFromVector3:function(t,e){return this.set(t.x,t.y,t.z,e||this._order)},reorder:function(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)},equals:function(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order},fromArray:function(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t},toVector3:function(t){return t?t.set(this._x,this._y,this._z):new c(this._x,this._y,this._z)},_onChange:function(t){return this._onChangeCallback=t,this},_onChangeCallback:function(){}}),Object.assign(g.prototype,{set:function(t){this.mask=1<<t|0},enable:function(t){this.mask|=1<<t|0},enableAll:function(){this.mask=-1},toggle:function(t){this.mask^=1<<t|0},disable:function(t){this.mask&=~(1<<t|0)},disableAll:function(){this.mask=0},test:function(t){return 0!=(this.mask&t.mask)}});var Ka=0,$a=new c,to=new o,eo=new f,no=new c,ro=new c,io=new c,ao=new o,oo=new c(1,0,0),so=new c(0,1,0),co=new c(0,0,1),lo={type:"added"},ho={type:"removed"};v.DefaultUp=new c(0,1,0),v.DefaultMatrixAutoUpdate=!0,v.prototype=Object.assign(Object.create(n.prototype),{constructor:v,isObject3D:!0,onBeforeRender:function(){},onAfterRender:function(){},applyMatrix:function(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)},applyQuaternion:function(t){return this.quaternion.premultiply(t),this},setRotationFromAxisAngle:function(t,e){this.quaternion.setFromAxisAngle(t,e)},setRotationFromEuler:function(t){this.quaternion.setFromEuler(t,!0)},setRotationFromMatrix:function(t){this.quaternion.setFromRotationMatrix(t)},setRotationFromQuaternion:function(t){this.quaternion.copy(t)},rotateOnAxis:function(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this},rotateOnWorldAxis:function(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this},rotateX:function(t){return this.rotateOnAxis(oo,t)},rotateY:function(t){return this.rotateOnAxis(so,t)},rotateZ:function(t){return this.rotateOnAxis(co,t)},translateOnAxis:function(t,e){return $a.copy(t).applyQuaternion(this.quaternion),this.position.add($a.multiplyScalar(e)),this},translateX:function(t){return this.translateOnAxis(oo,t)},translateY:function(t){return this.translateOnAxis(so,t)},translateZ:function(t){return this.translateOnAxis(co,t)},localToWorld:function(t){return t.applyMatrix4(this.matrixWorld)},worldToLocal:function(t){return t.applyMatrix4(eo.getInverse(this.matrixWorld))},lookAt:function(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);var r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?eo.lookAt(ro,no,this.up):eo.lookAt(no,ro,this.up),this.quaternion.setFromRotationMatrix(eo),r&&(eo.extractRotation(r.matrixWorld),to.setFromRotationMatrix(eo),this.quaternion.premultiply(to.inverse()))},add:function(t){if(arguments.length>1){for(var e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(lo)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)},remove:function(t){if(arguments.length>1){for(var e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}var n=this.children.indexOf(t);return-1!==n&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(ho)),this},attach:function(t){return this.updateWorldMatrix(!0,!1),eo.getInverse(this.matrixWorld),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),eo.multiply(t.parent.matrixWorld)),t.applyMatrix(eo),t.updateWorldMatrix(!1,!1),this.add(t),this},getObjectById:function(t){return this.getObjectByProperty("id",t)},getObjectByName:function(t){return this.getObjectByProperty("name",t)},getObjectByProperty:function(t,e){if(this[t]===e)return this;for(var n=0,r=this.children.length;n<r;n++){var i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}},getWorldPosition:function(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),t=new c),this.updateMatrixWorld(!0),t.setFromMatrixPosition(this.matrixWorld)},getWorldQuaternion:function(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),t=new o),this.updateMatrixWorld(!0),this.matrixWorld.decompose(ro,t,io),t},getWorldScale:function(t){return void 0===t&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),t=new c),this.updateMatrixWorld(!0),this.matrixWorld.decompose(ro,ao,t),t},getWorldDirection:function(t){void 0===t&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),t=new c),this.updateMatrixWorld(!0);var e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()},raycast:function(){},traverse:function(t){t(this);for(var e=this.children,n=0,r=e.length;n<r;n++)e[n].traverse(t)},traverseVisible:function(t){if(!1!==this.visible){t(this);for(var e=this.children,n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}},traverseAncestors:function(t){var e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))},updateMatrix:function(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0},updateMatrixWorld:function(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);for(var e=this.children,n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)},updateWorldMatrix:function(t,e){var n=this.parent;if(!0===t&&null!==n&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e)for(var r=this.children,i=0,a=r.length;i<a;i++)r[i].updateWorldMatrix(!1,!0)},toJSON:function(t){function e(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}function n(t){var e=[];for(var n in t){var r=t[n];delete r.metadata,e.push(r)}return e}var r=void 0===t||"string"==typeof t,i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});var a={};if(a.uuid=this.uuid,a.type=this.type,""!==this.name&&(a.name=this.name),!0===this.castShadow&&(a.castShadow=!0),!0===this.receiveShadow&&(a.receiveShadow=!0),!1===this.visible&&(a.visible=!1),!1===this.frustumCulled&&(a.frustumCulled=!1),0!==this.renderOrder&&(a.renderOrder=this.renderOrder),"{}"!==JSON.stringify(this.userData)&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),!1===this.matrixAutoUpdate&&(a.matrixAutoUpdate=!1),this.isMesh&&0!==this.drawMode&&(a.drawMode=this.drawMode),this.isMesh||this.isLine||this.isPoints){a.geometry=e(t.geometries,this.geometry);var o=this.geometry.parameters;if(void 0!==o&&void 0!==o.shapes){var s=o.shapes;if(Array.isArray(s))for(var c=0,l=s.length;c<l;c++){var h=s[c];e(t.shapes,h)}else e(t.shapes,s)}}if(void 0!==this.material)if(Array.isArray(this.material)){var u=[];for(c=0,l=this.material.length;c<l;c++)u.push(e(t.materials,this.material[c]));a.material=u}else a.material=e(t.materials,this.material);if(this.children.length>0)for(a.children=[],c=0;c<this.children.length;c++)a.children.push(this.children[c].toJSON(t).object);if(r){var p=n(t.geometries),d=n(t.materials),f=n(t.textures),m=n(t.images);s=n(t.shapes),p.length>0&&(i.geometries=p),d.length>0&&(i.materials=d),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),s.length>0&&(i.shapes=s)}return i.object=a,i},clone:function(t){return(new this.constructor).copy(this,t)},copy:function(t,e){if(void 0===e&&(e=!0),this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(var n=0;n<t.children.length;n++){var r=t.children[n];this.add(r.clone())}return this}}),y.prototype=Object.assign(Object.create(v.prototype),{constructor:y,isScene:!0,copy:function(t,e){return v.prototype.copy.call(this,t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.fog&&(this.fog=t.fog.clone()),null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.autoUpdate=t.autoUpdate,this.matrixAutoUpdate=t.matrixAutoUpdate,this},toJSON:function(t){var e=v.prototype.toJSON.call(this,t);return null!==this.background&&(e.object.background=this.background.toJSON(t)),null!==this.fog&&(e.object.fog=this.fog.toJSON()),e},dispose:function(){this.dispatchEvent({type:"dispose"})}});var uo=[new c,new c,new c,new c,new c,new c,new c,new c],po=new c,fo=new c,mo=new c,go=new c,vo=new c,yo=new c,xo=new c,bo=new c,wo=new c,_o=new c,Mo=new c;Object.assign(x.prototype,{isBox3:!0,set:function(t,e){return this.min.copy(t),this.max.copy(e),this},setFromArray:function(t){for(var e=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0,s=0,c=t.length;s<c;s+=3){var l=t[s],h=t[s+1],u=t[s+2];l<e&&(e=l),h<n&&(n=h),u<r&&(r=u),l>i&&(i=l),h>a&&(a=h),u>o&&(o=u)}return this.min.set(e,n,r),this.max.set(i,a,o),this},setFromBufferAttribute:function(t){for(var e=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0,s=0,c=t.count;s<c;s++){var l=t.getX(s),h=t.getY(s),u=t.getZ(s);l<e&&(e=l),h<n&&(n=h),u<r&&(r=u),l>i&&(i=l),h>a&&(a=h),u>o&&(o=u)}return this.min.set(e,n,r),this.max.set(i,a,o),this},setFromPoints:function(t){this.makeEmpty();for(var e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this},setFromCenterAndSize:function(t,e){var n=po.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this},setFromObject:function(t){return this.makeEmpty(),this.expandByObject(t)},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.min.copy(t.min),this.max.copy(t.max),this},makeEmpty:function(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this},isEmpty:function(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z},getCenter:function(t){return void 0===t&&(console.warn("THREE.Box3: .getCenter() target is now required"),t=new c),this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)},getSize:function(t){return void 0===t&&(console.warn("THREE.Box3: .getSize() target is now required"),t=new c),this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)},expandByPoint:function(t){return this.min.min(t),this.max.max(t),this},expandByVector:function(t){return this.min.sub(t),this.max.add(t),this},expandByScalar:function(t){return this.min.addScalar(-t),this.max.addScalar(t),this},expandByObject:function(t){var e,n;t.updateWorldMatrix(!1,!1);var r=t.geometry;if(void 0!==r)if(r.isGeometry){var i=r.vertices;for(e=0,n=i.length;e<n;e++)po.copy(i[e]),po.applyMatrix4(t.matrixWorld),this.expandByPoint(po)}else if(r.isBufferGeometry){var a=r.attributes.position;if(void 0!==a)for(e=0,n=a.count;e<n;e++)po.fromBufferAttribute(a,e).applyMatrix4(t.matrixWorld),this.expandByPoint(po)}var o=t.children;for(e=0,n=o.length;e<n;e++)this.expandByObject(o[e]);return this},containsPoint:function(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)},containsBox:function(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z},getParameter:function(t,e){return void 0===e&&(console.warn("THREE.Box3: .getParameter() target is now required"),e=new c),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))},intersectsBox:function(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)},intersectsSphere:function(t){return this.clampPoint(t.center,po),po.distanceToSquared(t.center)<=t.radius*t.radius},intersectsPlane:function(t){var e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant},intersectsTriangle:function(t){if(this.isEmpty())return!1;this.getCenter(bo),wo.subVectors(this.max,bo),fo.subVectors(t.a,bo),mo.subVectors(t.b,bo),go.subVectors(t.c,bo),vo.subVectors(mo,fo),yo.subVectors(go,mo),xo.subVectors(fo,go);var e=[0,-vo.z,vo.y,0,-yo.z,yo.y,0,-xo.z,xo.y,vo.z,0,-vo.x,yo.z,0,-yo.x,xo.z,0,-xo.x,-vo.y,vo.x,0,-yo.y,yo.x,0,-xo.y,xo.x,0];return!!b(e,fo,mo,go,wo)&&!!b(e=[1,0,0,0,1,0,0,0,1],fo,mo,go,wo)&&(_o.crossVectors(vo,yo),b(e=[_o.x,_o.y,_o.z],fo,mo,go,wo))},clampPoint:function(t,e){return void 0===e&&(console.warn("THREE.Box3: .clampPoint() target is now required"),e=new c),e.copy(t).clamp(this.min,this.max)},distanceToPoint:function(t){return po.copy(t).clamp(this.min,this.max).sub(t).length()},getBoundingSphere:function(t){return void 0===t&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(t.center),t.radius=.5*this.getSize(po).length(),t},intersect:function(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this},union:function(t){return this.min.min(t.min),this.max.max(t.max),this},applyMatrix4:function(t){return this.isEmpty()||(uo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),uo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),uo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),uo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),uo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),uo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),uo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),uo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(uo)),this},translate:function(t){return this.min.add(t),this.max.add(t),this},equals:function(t){return t.min.equals(this.min)&&t.max.equals(this.max)}});var So=new x;Object.assign(_.prototype,{set:function(t,e){return this.center.copy(t),this.radius=e,this},setFromPoints:function(t,e){var n=this.center;void 0!==e?n.copy(e):So.setFromPoints(t).getCenter(n);for(var r=0,i=0,a=t.length;i<a;i++)r=Math.max(r,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(r),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.center.copy(t.center),this.radius=t.radius,this},empty:function(){return this.radius<=0},containsPoint:function(t){return t.distanceToSquared(this.center)<=this.radius*this.radius},distanceToPoint:function(t){return t.distanceTo(this.center)-this.radius},intersectsSphere:function(t){var e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e},intersectsBox:function(t){return t.intersectsSphere(this)},intersectsPlane:function(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius},clampPoint:function(t,e){var n=this.center.distanceToSquared(t);return void 0===e&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),e=new c),e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e},getBoundingBox:function(t){return void 0===t&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),t=new x),t.set(this.center,this.center),t.expandByScalar(this.radius),t},applyMatrix4:function(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this},translate:function(t){return this.center.add(t),this},equals:function(t){return t.center.equals(this.center)&&t.radius===this.radius}});var To=new c,Eo=new c,Ao=new c,Lo=new c,Ro=new c,Po=new c,Co=new c;Object.assign(S.prototype,{set:function(t,e){return this.origin.copy(t),this.direction.copy(e),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this},at:function(t,e){return void 0===e&&(console.warn("THREE.Ray: .at() target is now required"),e=new c),e.copy(this.direction).multiplyScalar(t).add(this.origin)},lookAt:function(t){return this.direction.copy(t).sub(this.origin).normalize(),this},recast:function(t){return this.origin.copy(this.at(t,To)),this},closestPointToPoint:function(t,e){void 0===e&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),e=new c),e.subVectors(t,this.origin);var n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.direction).multiplyScalar(n).add(this.origin)},distanceToPoint:function(t){return Math.sqrt(this.distanceSqToPoint(t))},distanceSqToPoint:function(t){var e=To.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(To.copy(this.direction).multiplyScalar(e).add(this.origin),To.distanceToSquared(t))},distanceSqToSegment:function(t,e,n,r){Eo.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(Eo);var i,a,o,s,c=.5*t.distanceTo(e),l=-this.direction.dot(Ao),h=Lo.dot(this.direction),u=-Lo.dot(Ao),p=Lo.lengthSq(),d=Math.abs(1-l*l);if(d>0)if(a=l*h-u,s=c*d,(i=l*u-h)>=0)if(a>=-s)if(a<=s){var f=1/d;o=(i*=f)*(i+l*(a*=f)+2*h)+a*(l*i+a+2*u)+p}else a=c,o=-(i=Math.max(0,-(l*a+h)))*i+a*(a+2*u)+p;else a=-c,o=-(i=Math.max(0,-(l*a+h)))*i+a*(a+2*u)+p;else a<=-s?o=-(i=Math.max(0,-(-l*c+h)))*i+(a=i>0?-c:Math.min(Math.max(-c,-u),c))*(a+2*u)+p:a<=s?(i=0,o=(a=Math.min(Math.max(-c,-u),c))*(a+2*u)+p):o=-(i=Math.max(0,-(l*c+h)))*i+(a=i>0?c:Math.min(Math.max(-c,-u),c))*(a+2*u)+p;else a=l>0?-c:c,o=-(i=Math.max(0,-(l*a+h)))*i+a*(a+2*u)+p;return n&&n.copy(this.direction).multiplyScalar(i).add(this.origin),r&&r.copy(Ao).multiplyScalar(a).add(Eo),o},intersectSphere:function(t,e){To.subVectors(t.center,this.origin);var n=To.dot(this.direction),r=To.dot(To)-n*n,i=t.radius*t.radius;if(r>i)return null;var a=Math.sqrt(i-r),o=n-a,s=n+a;return o<0&&s<0?null:o<0?this.at(s,e):this.at(o,e)},intersectsSphere:function(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius},distanceToPlane:function(t){var e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;var n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null},intersectPlane:function(t,e){var n=this.distanceToPlane(t);return null===n?null:this.at(n,e)},intersectsPlane:function(t){var e=t.distanceToPoint(this.origin);return 0===e||t.normal.dot(this.direction)*e<0},intersectBox:function(t,e){var n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),l>=0?(i=(t.min.y-u.y)*l,a=(t.max.y-u.y)*l):(i=(t.max.y-u.y)*l,a=(t.min.y-u.y)*l),n>a||i>r?null:((i>n||n!=n)&&(n=i),(a<r||r!=r)&&(r=a),h>=0?(o=(t.min.z-u.z)*h,s=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,s=(t.min.z-u.z)*h),n>s||o>r?null:((o>n||n!=n)&&(n=o),(s<r||r!=r)&&(r=s),r<0?null:this.at(n>=0?n:r,e)))},intersectsBox:function(t){return null!==this.intersectBox(t,To)},intersectTriangle:function(t,e,n,r,i){Ro.subVectors(e,t),Po.subVectors(n,t),Co.crossVectors(Ro,Po);var a,o=this.direction.dot(Co);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Lo.subVectors(this.origin,t);var s=a*this.direction.dot(Po.crossVectors(Lo,Po));if(s<0)return null;var c=a*this.direction.dot(Ro.cross(Lo));if(c<0)return null;if(s+c>o)return null;var l=-a*Lo.dot(Co);return l<0?null:this.at(l/o,i)},applyMatrix4:function(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this},equals:function(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}});var Oo=new c,Do=new c,No=new c,Io=new c,zo=new c,Bo=new c,Fo=new c,Go=new c,Uo=new c,Ho=new c;Object.assign(T,{getNormal:function(t,e,n,r){void 0===r&&(console.warn("THREE.Triangle: .getNormal() target is now required"),r=new c),r.subVectors(n,e),Oo.subVectors(t,e),r.cross(Oo);var i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)},getBarycoord:function(t,e,n,r,i){Oo.subVectors(r,e),Do.subVectors(n,e),No.subVectors(t,e);var a=Oo.dot(Oo),o=Oo.dot(Do),s=Oo.dot(No),l=Do.dot(Do),h=Do.dot(No),u=a*l-o*o;if(void 0===i&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),i=new c),0===u)return i.set(-2,-1,-1);var p=1/u,d=(l*s-o*h)*p,f=(a*h-o*s)*p;return i.set(1-d-f,f,d)},containsPoint:function(t,e,n,r){return T.getBarycoord(t,e,n,r,Io),Io.x>=0&&Io.y>=0&&Io.x+Io.y<=1},getUV:function(t,e,n,r,i,a,o,s){return this.getBarycoord(t,e,n,r,Io),s.set(0,0),s.addScaledVector(i,Io.x),s.addScaledVector(a,Io.y),s.addScaledVector(o,Io.z),s},isFrontFacing:function(t,e,n,r){return Oo.subVectors(n,e),Do.subVectors(t,e),Oo.cross(Do).dot(r)<0}}),Object.assign(T.prototype,{set:function(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this},setFromPointsAndIndices:function(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this},getArea:function(){return Oo.subVectors(this.c,this.b),Do.subVectors(this.a,this.b),.5*Oo.cross(Do).length()},getMidpoint:function(t){return void 0===t&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),t=new c),t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)},getNormal:function(t){return T.getNormal(this.a,this.b,this.c,t)},getPlane:function(t){return void 0===t&&(console.warn("THREE.Triangle: .getPlane() target is now required"),t=new c),t.setFromCoplanarPoints(this.a,this.b,this.c)},getBarycoord:function(t,e){return T.getBarycoord(t,this.a,this.b,this.c,e)},getUV:function(t,e,n,r,i){return T.getUV(t,this.a,this.b,this.c,e,n,r,i)},containsPoint:function(t){return T.containsPoint(t,this.a,this.b,this.c)},isFrontFacing:function(t){return T.isFrontFacing(this.a,this.b,this.c,t)},intersectsBox:function(t){return t.intersectsTriangle(this)},closestPointToPoint:function(t,e){void 0===e&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),e=new c);var n,r,i=this.a,a=this.b,o=this.c;zo.subVectors(a,i),Bo.subVectors(o,i),Go.subVectors(t,i);var s=zo.dot(Go),l=Bo.dot(Go);if(s<=0&&l<=0)return e.copy(i);Uo.subVectors(t,a);var h=zo.dot(Uo),u=Bo.dot(Uo);if(h>=0&&u<=h)return e.copy(a);var p=s*u-h*l;if(p<=0&&s>=0&&h<=0)return n=s/(s-h),e.copy(i).addScaledVector(zo,n);Ho.subVectors(t,o);var d=zo.dot(Ho),f=Bo.dot(Ho);if(f>=0&&d<=f)return e.copy(o);var m=d*l-s*f;if(m<=0&&l>=0&&f<=0)return r=l/(l-f),e.copy(i).addScaledVector(Bo,r);var g=h*f-d*u;if(g<=0&&u-h>=0&&d-f>=0)return Fo.subVectors(o,a),r=(u-h)/(u-h+(d-f)),e.copy(a).addScaledVector(Fo,r);var v=1/(g+m+p);return n=m*v,r=p*v,e.copy(i).addScaledVector(zo,n).addScaledVector(Bo,r)},equals:function(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}});var Vo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jo={h:0,s:0,l:0},ko={h:0,s:0,l:0};Object.assign(E.prototype,{isColor:!0,r:1,g:1,b:1,set:function(t){return t&&t.isColor?this.copy(t):"number"==typeof t?this.setHex(t):"string"==typeof t&&this.setStyle(t),this},setScalar:function(t){return this.r=t,this.g=t,this.b=t,this},setHex:function(t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,this},setRGB:function(t,e,n){return this.r=t,this.g=e,this.b=n,this},setHSL:function(e,n,r){if(e=t.euclideanModulo(e,1),n=t.clamp(n,0,1),r=t.clamp(r,0,1),0===n)this.r=this.g=this.b=r;else{var i=r<=.5?r*(1+n):r+n-r*n,a=2*r-i;this.r=A(a,i,e+1/3),this.g=A(a,i,e),this.b=A(a,i,e-1/3)}return this},setStyle:function(t){function e(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}var n;if(n=/^((?:rgb|hsl)a?)\(\s*([^\)]*)\)/.exec(t)){var r,i=n[1],a=n[2];switch(i){case"rgb":case"rgba":if(r=/^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,e(r[5]),this;if(r=/^(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,e(r[5]),this;break;case"hsl":case"hsla":if(r=/^([0-9]*\.?[0-9]+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(a)){var o=parseFloat(r[1])/360,s=parseInt(r[2],10)/100,c=parseInt(r[3],10)/100;return e(r[5]),this.setHSL(o,s,c)}}}else if(n=/^\#([A-Fa-f0-9]+)$/.exec(t)){var l,h=(l=n[1]).length;if(3===h)return this.r=parseInt(l.charAt(0)+l.charAt(0),16)/255,this.g=parseInt(l.charAt(1)+l.charAt(1),16)/255,this.b=parseInt(l.charAt(2)+l.charAt(2),16)/255,this;if(6===h)return this.r=parseInt(l.charAt(0)+l.charAt(1),16)/255,this.g=parseInt(l.charAt(2)+l.charAt(3),16)/255,this.b=parseInt(l.charAt(4)+l.charAt(5),16)/255,this}return t&&t.length>0&&(void 0!==(l=Vo[t])?this.setHex(l):console.warn("THREE.Color: Unknown color "+t)),this},clone:function(){return new this.constructor(this.r,this.g,this.b)},copy:function(t){return this.r=t.r,this.g=t.g,this.b=t.b,this},copyGammaToLinear:function(t,e){return void 0===e&&(e=2),this.r=Math.pow(t.r,e),this.g=Math.pow(t.g,e),this.b=Math.pow(t.b,e),this},copyLinearToGamma:function(t,e){void 0===e&&(e=2);var n=e>0?1/e:1;return this.r=Math.pow(t.r,n),this.g=Math.pow(t.g,n),this.b=Math.pow(t.b,n),this},convertGammaToLinear:function(t){return this.copyGammaToLinear(this,t),this},convertLinearToGamma:function(t){return this.copyLinearToGamma(this,t),this},copySRGBToLinear:function(t){return this.r=L(t.r),this.g=L(t.g),this.b=L(t.b),this},copyLinearToSRGB:function(t){return this.r=R(t.r),this.g=R(t.g),this.b=R(t.b),this},convertSRGBToLinear:function(){return this.copySRGBToLinear(this),this},convertLinearToSRGB:function(){return this.copyLinearToSRGB(this),this},getHex:function(){return 255*this.r<<16^255*this.g<<8^255*this.b<<0},getHexString:function(){return("000000"+this.getHex().toString(16)).slice(-6)},getHSL:function(t){
void 0===t&&(console.warn("THREE.Color: .getHSL() target is now required"),t={h:0,s:0,l:0});var e,n,r=this.r,i=this.g,a=this.b,o=Math.max(r,i,a),s=Math.min(r,i,a),c=(s+o)/2;if(s===o)e=0,n=0;else{var l=o-s;switch(n=c<=.5?l/(o+s):l/(2-o-s),o){case r:e=(i-a)/l+(i<a?6:0);break;case i:e=(a-r)/l+2;break;case a:e=(r-i)/l+4}e/=6}return t.h=e,t.s=n,t.l=c,t},getStyle:function(){return"rgb("+(255*this.r|0)+","+(255*this.g|0)+","+(255*this.b|0)+")"},offsetHSL:function(t,e,n){return this.getHSL(jo),jo.h+=t,jo.s+=e,jo.l+=n,this.setHSL(jo.h,jo.s,jo.l),this},add:function(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this},addColors:function(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this},addScalar:function(t){return this.r+=t,this.g+=t,this.b+=t,this},sub:function(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this},multiply:function(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this},multiplyScalar:function(t){return this.r*=t,this.g*=t,this.b*=t,this},lerp:function(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this},lerpHSL:function(e,n){this.getHSL(jo),e.getHSL(ko);var r=t.lerp(jo.h,ko.h,n),i=t.lerp(jo.s,ko.s,n),a=t.lerp(jo.l,ko.l,n);return this.setHSL(r,i,a),this},equals:function(t){return t.r===this.r&&t.g===this.g&&t.b===this.b},fromArray:function(t,e){return void 0===e&&(e=0),this.r=t[e],this.g=t[e+1],this.b=t[e+2],this},toArray:function(t,e){return void 0===t&&(t=[]),void 0===e&&(e=0),t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t},toJSON:function(){return this.getHex()}}),Object.assign(P.prototype,{clone:function(){return(new this.constructor).copy(this)},copy:function(t){this.a=t.a,this.b=t.b,this.c=t.c,this.normal.copy(t.normal),this.color.copy(t.color),this.materialIndex=t.materialIndex;for(var e=0,n=t.vertexNormals.length;e<n;e++)this.vertexNormals[e]=t.vertexNormals[e].clone();for(e=0,n=t.vertexColors.length;e<n;e++)this.vertexColors[e]=t.vertexColors[e].clone();return this}});var Wo=0;C.prototype=Object.assign(Object.create(n.prototype),{constructor:C,isMaterial:!0,onBeforeCompile:function(){},setValues:function(t){if(void 0!==t)for(var e in t){var n=t[e];if(void 0!==n)if("shading"!==e){var r=this[e];void 0!==r?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n:console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.")}else console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===n;else console.warn("THREE.Material: '"+e+"' parameter is undefined.")}},toJSON:function(t){function e(t){var e=[];for(var n in t){var r=t[n];delete r.metadata,e.push(r)}return e}var n=void 0===t||"string"==typeof t;n&&(t={textures:{},images:{}});var r={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};if(r.uuid=this.uuid,r.type=this.type,""!==this.name&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),void 0!==this.roughness&&(r.roughness=this.roughness),void 0!==this.metalness&&(r.metalness=this.metalness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),void 0!==this.shininess&&(r.shininess=this.shininess),void 0!==this.clearcoat&&(r.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,r.reflectivity=this.reflectivity,r.refractionRatio=this.refractionRatio,void 0!==this.combine&&(r.combine=this.combine),void 0!==this.envMapIntensity&&(r.envMapIntensity=this.envMapIntensity)),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.size&&(r.size=this.size),void 0!==this.sizeAttenuation&&(r.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(r.blending=this.blending),!0===this.flatShading&&(r.flatShading=this.flatShading),0!==this.side&&(r.side=this.side),0!==this.vertexColors&&(r.vertexColors=this.vertexColors),this.opacity<1&&(r.opacity=this.opacity),!0===this.transparent&&(r.transparent=this.transparent),r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.stencilWrite=this.stencilWrite,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilMask=this.stencilMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,this.rotation&&0!==this.rotation&&(r.rotation=this.rotation),!0===this.polygonOffset&&(r.polygonOffset=!0),0!==this.polygonOffsetFactor&&(r.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&1!==this.linewidth&&(r.linewidth=this.linewidth),void 0!==this.dashSize&&(r.dashSize=this.dashSize),void 0!==this.gapSize&&(r.gapSize=this.gapSize),void 0!==this.scale&&(r.scale=this.scale),!0===this.dithering&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),!0===this.premultipliedAlpha&&(r.premultipliedAlpha=this.premultipliedAlpha),!0===this.wireframe&&(r.wireframe=this.wireframe),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(r.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(r.wireframeLinejoin=this.wireframeLinejoin),!0===this.morphTargets&&(r.morphTargets=!0),!0===this.morphNormals&&(r.morphNormals=!0),!0===this.skinning&&(r.skinning=!0),!1===this.visible&&(r.visible=!1),!1===this.toneMapped&&(r.toneMapped=!1),"{}"!==JSON.stringify(this.userData)&&(r.userData=this.userData),n){var i=e(t.textures),a=e(t.images);i.length>0&&(r.textures=i),a.length>0&&(r.images=a)}return r},clone:function(){return(new this.constructor).copy(this)},copy:function(t){this.name=t.name,this.fog=t.fog,this.lights=t.lights,this.blending=t.blending,this.side=t.side,this.flatShading=t.flatShading,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWrite=t.stencilWrite,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilMask=t.stencilMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.premultipliedAlpha=t.premultipliedAlpha,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this.clipShadows=t.clipShadows,this.clipIntersection=t.clipIntersection;var e=t.clippingPlanes,n=null;if(null!==e){var r=e.length;n=new Array(r);for(var i=0;i!==r;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.shadowSide=t.shadowSide,this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),O.prototype=Object.create(C.prototype),O.prototype.constructor=O,O.prototype.isMeshBasicMaterial=!0,O.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this},Object.defineProperty(D.prototype,"needsUpdate",{set:function(t){!0===t&&this.version++}}),Object.assign(D.prototype,{isBufferAttribute:!0,onUploadCallback:function(){},setArray:function(t){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");return this.count=void 0!==t?t.length/this.itemSize:0,this.array=t,this},setDynamic:function(t){return this.dynamic=t,this},copy:function(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.dynamic=t.dynamic,this},copyAt:function(t,e,n){t*=this.itemSize,n*=e.itemSize;for(var r=0,i=this.itemSize;r<i;r++)this.array[t+r]=e.array[n+r];return this},copyArray:function(t){return this.array.set(t),this},copyColorsArray:function(t){for(var e=this.array,n=0,r=0,i=t.length;r<i;r++){var a=t[r];void 0===a&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",r),a=new E),e[n++]=a.r,e[n++]=a.g,e[n++]=a.b}return this},copyVector2sArray:function(t){for(var e=this.array,n=0,r=0,i=t.length;r<i;r++){var o=t[r];void 0===o&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",r),o=new a),e[n++]=o.x,e[n++]=o.y}return this},copyVector3sArray:function(t){for(var e=this.array,n=0,r=0,i=t.length;r<i;r++){var a=t[r];void 0===a&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",r),a=new c),e[n++]=a.x,e[n++]=a.y,e[n++]=a.z}return this},copyVector4sArray:function(t){for(var e=this.array,n=0,r=0,i=t.length;r<i;r++){var a=t[r];void 0===a&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",r),a=new u),e[n++]=a.x,e[n++]=a.y,e[n++]=a.z,e[n++]=a.w}return this},set:function(t,e){return void 0===e&&(e=0),this.array.set(t,e),this},getX:function(t){return this.array[t*this.itemSize]},setX:function(t,e){return this.array[t*this.itemSize]=e,this},getY:function(t){return this.array[t*this.itemSize+1]},setY:function(t,e){return this.array[t*this.itemSize+1]=e,this},getZ:function(t){return this.array[t*this.itemSize+2]},setZ:function(t,e){return this.array[t*this.itemSize+2]=e,this},getW:function(t){return this.array[t*this.itemSize+3]},setW:function(t,e){return this.array[t*this.itemSize+3]=e,this},setXY:function(t,e,n){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this},setXYZ:function(t,e,n,r){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this},setXYZW:function(t,e,n,r,i){return t*=this.itemSize,this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=i,this},onUpload:function(t){return this.onUploadCallback=t,this},clone:function(){return new this.constructor(this.array,this.itemSize).copy(this)},toJSON:function(){return{itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized}}}),N.prototype=Object.create(D.prototype),N.prototype.constructor=N,I.prototype=Object.create(D.prototype),I.prototype.constructor=I,z.prototype=Object.create(D.prototype),z.prototype.constructor=z,B.prototype=Object.create(D.prototype),B.prototype.constructor=B,F.prototype=Object.create(D.prototype),F.prototype.constructor=F,G.prototype=Object.create(D.prototype),G.prototype.constructor=G,U.prototype=Object.create(D.prototype),U.prototype.constructor=U,H.prototype=Object.create(D.prototype),H.prototype.constructor=H,V.prototype=Object.create(D.prototype),V.prototype.constructor=V,Object.assign(j.prototype,{computeGroups:function(t){for(var e,n=[],r=void 0,i=t.faces,a=0;a<i.length;a++){var o=i[a];o.materialIndex!==r&&(r=o.materialIndex,void 0!==e&&(e.count=3*a-e.start,n.push(e)),e={start:3*a,materialIndex:r})}void 0!==e&&(e.count=3*a-e.start,n.push(e)),this.groups=n},fromGeometry:function(t){var e,n=t.faces,r=t.vertices,i=t.faceVertexUvs,o=i[0]&&i[0].length>0,s=i[1]&&i[1].length>0,c=t.morphTargets,l=c.length;if(l>0){e=[];for(var h=0;h<l;h++)e[h]={name:c[h].name,data:[]};this.morphTargets.position=e}var u,p=t.morphNormals,d=p.length;if(d>0){for(u=[],h=0;h<d;h++)u[h]={name:p[h].name,data:[]};this.morphTargets.normal=u}var f=t.skinIndices,m=t.skinWeights,g=f.length===r.length,v=m.length===r.length;for(r.length>0&&0===n.length&&console.error("THREE.DirectGeometry: Faceless geometries are not supported."),h=0;h<n.length;h++){var y=n[h];this.vertices.push(r[y.a],r[y.b],r[y.c]);var x=y.vertexNormals;if(3===x.length)this.normals.push(x[0],x[1],x[2]);else{var b=y.normal;this.normals.push(b,b,b)}var w,_=y.vertexColors;if(3===_.length)this.colors.push(_[0],_[1],_[2]);else{var M=y.color;this.colors.push(M,M,M)}!0===o&&(void 0!==(w=i[0][h])?this.uvs.push(w[0],w[1],w[2]):(console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv ",h),this.uvs.push(new a,new a,new a))),!0===s&&(void 0!==(w=i[1][h])?this.uvs2.push(w[0],w[1],w[2]):(console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv2 ",h),this.uvs2.push(new a,new a,new a)));for(var S=0;S<l;S++){var T=c[S].vertices;e[S].data.push(T[y.a],T[y.b],T[y.c])}for(S=0;S<d;S++){var E=p[S].vertexNormals[h];u[S].data.push(E.a,E.b,E.c)}g&&this.skinIndices.push(f[y.a],f[y.b],f[y.c]),v&&this.skinWeights.push(m[y.a],m[y.b],m[y.c])}return this.computeGroups(t),this.verticesNeedUpdate=t.verticesNeedUpdate,this.normalsNeedUpdate=t.normalsNeedUpdate,this.colorsNeedUpdate=t.colorsNeedUpdate,this.uvsNeedUpdate=t.uvsNeedUpdate,this.groupsNeedUpdate=t.groupsNeedUpdate,null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),this}});var qo=1,Xo=new f,Yo=new v,Jo=new c,Zo=new x,Qo=new x,Ko=new c;W.prototype=Object.assign(Object.create(n.prototype),{constructor:W,isBufferGeometry:!0,getIndex:function(){return this.index},setIndex:function(t){Array.isArray(t)?this.index=new(k(t)>65535?U:F)(t,1):this.index=t},addAttribute:function(t,e){return e&&e.isBufferAttribute||e&&e.isInterleavedBufferAttribute?"index"===t?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):(this.attributes[t]=e,this):(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.addAttribute(t,new D(arguments[1],arguments[2])))},getAttribute:function(t){return this.attributes[t]},removeAttribute:function(t){return delete this.attributes[t],this},addGroup:function(t,e,n){this.groups.push({start:t,count:e,materialIndex:void 0!==n?n:0})},clearGroups:function(){this.groups=[]},setDrawRange:function(t,e){this.drawRange.start=t,this.drawRange.count=e},applyMatrix:function(t){var e=this.attributes.position;void 0!==e&&(t.applyToBufferAttribute(e),e.needsUpdate=!0);var n=this.attributes.normal;void 0!==n&&((new l).getNormalMatrix(t).applyToBufferAttribute(n),n.needsUpdate=!0);var r=this.attributes.tangent;return void 0!==r&&((new l).getNormalMatrix(t).applyToBufferAttribute(r),r.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this},rotateX:function(t){return Xo.makeRotationX(t),this.applyMatrix(Xo),this},rotateY:function(t){return Xo.makeRotationY(t),this.applyMatrix(Xo),this},rotateZ:function(t){return Xo.makeRotationZ(t),this.applyMatrix(Xo),this},translate:function(t,e,n){return Xo.makeTranslation(t,e,n),this.applyMatrix(Xo),this},scale:function(t,e,n){return Xo.makeScale(t,e,n),this.applyMatrix(Xo),this},lookAt:function(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix(Yo.matrix),this},center:function(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this},setFromObject:function(t){var e=t.geometry;if(t.isPoints||t.isLine){var n=new H(3*e.vertices.length,3),r=new H(3*e.colors.length,3);if(this.addAttribute("position",n.copyVector3sArray(e.vertices)),this.addAttribute("color",r.copyColorsArray(e.colors)),e.lineDistances&&e.lineDistances.length===e.vertices.length){var i=new H(e.lineDistances.length,1);this.addAttribute("lineDistance",i.copyArray(e.lineDistances))}null!==e.boundingSphere&&(this.boundingSphere=e.boundingSphere.clone()),null!==e.boundingBox&&(this.boundingBox=e.boundingBox.clone())}else t.isMesh&&e&&e.isGeometry&&this.fromGeometry(e);return this},setFromPoints:function(t){for(var e=[],n=0,r=t.length;n<r;n++){var i=t[n];e.push(i.x,i.y,i.z||0)}return this.addAttribute("position",new H(e,3)),this},updateFromObject:function(t){var e,n=t.geometry;if(t.isMesh){var r=n.__directGeometry;if(!0===n.elementsNeedUpdate&&(r=void 0,n.elementsNeedUpdate=!1),void 0===r)return this.fromGeometry(n);r.verticesNeedUpdate=n.verticesNeedUpdate,r.normalsNeedUpdate=n.normalsNeedUpdate,r.colorsNeedUpdate=n.colorsNeedUpdate,r.uvsNeedUpdate=n.uvsNeedUpdate,r.groupsNeedUpdate=n.groupsNeedUpdate,n.verticesNeedUpdate=!1,n.normalsNeedUpdate=!1,n.colorsNeedUpdate=!1,n.uvsNeedUpdate=!1,n.groupsNeedUpdate=!1,n=r}return!0===n.verticesNeedUpdate&&(void 0!==(e=this.attributes.position)&&(e.copyVector3sArray(n.vertices),e.needsUpdate=!0),n.verticesNeedUpdate=!1),!0===n.normalsNeedUpdate&&(void 0!==(e=this.attributes.normal)&&(e.copyVector3sArray(n.normals),e.needsUpdate=!0),n.normalsNeedUpdate=!1),!0===n.colorsNeedUpdate&&(void 0!==(e=this.attributes.color)&&(e.copyColorsArray(n.colors),e.needsUpdate=!0),n.colorsNeedUpdate=!1),n.uvsNeedUpdate&&(void 0!==(e=this.attributes.uv)&&(e.copyVector2sArray(n.uvs),e.needsUpdate=!0),n.uvsNeedUpdate=!1),n.lineDistancesNeedUpdate&&(void 0!==(e=this.attributes.lineDistance)&&(e.copyArray(n.lineDistances),e.needsUpdate=!0),n.lineDistancesNeedUpdate=!1),n.groupsNeedUpdate&&(n.computeGroups(t.geometry),this.groups=n.groups,n.groupsNeedUpdate=!1),this},fromGeometry:function(t){return t.__directGeometry=(new j).fromGeometry(t),this.fromDirectGeometry(t.__directGeometry)},fromDirectGeometry:function(t){var e=new Float32Array(3*t.vertices.length);if(this.addAttribute("position",new D(e,3).copyVector3sArray(t.vertices)),t.normals.length>0){var n=new Float32Array(3*t.normals.length);this.addAttribute("normal",new D(n,3).copyVector3sArray(t.normals))}if(t.colors.length>0){var r=new Float32Array(3*t.colors.length);this.addAttribute("color",new D(r,3).copyColorsArray(t.colors))}if(t.uvs.length>0){var i=new Float32Array(2*t.uvs.length);this.addAttribute("uv",new D(i,2).copyVector2sArray(t.uvs))}if(t.uvs2.length>0){var a=new Float32Array(2*t.uvs2.length);this.addAttribute("uv2",new D(a,2).copyVector2sArray(t.uvs2))}for(var o in this.groups=t.groups,t.morphTargets){for(var s=[],c=t.morphTargets[o],l=0,h=c.length;l<h;l++){var u=c[l],p=new H(3*u.data.length,3);p.name=u.name,s.push(p.copyVector3sArray(u.data))}this.morphAttributes[o]=s}if(t.skinIndices.length>0){var d=new H(4*t.skinIndices.length,4);this.addAttribute("skinIndex",d.copyVector4sArray(t.skinIndices))}if(t.skinWeights.length>0){var f=new H(4*t.skinWeights.length,4);this.addAttribute("skinWeight",f.copyVector4sArray(t.skinWeights))}return null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),this},computeBoundingBox:function(){null===this.boundingBox&&(this.boundingBox=new x);var t=this.attributes.position,e=this.morphAttributes.position;if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(var n=0,r=e.length;n<r;n++){var i=e[n];Zo.setFromBufferAttribute(i),this.boundingBox.expandByPoint(Zo.min),this.boundingBox.expandByPoint(Zo.max)}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox: Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)},computeBoundingSphere:function(){null===this.boundingSphere&&(this.boundingSphere=new _);var t=this.attributes.position,e=this.morphAttributes.position;if(t){var n=this.boundingSphere.center;if(Zo.setFromBufferAttribute(t),e)for(var r=0,i=e.length;r<i;r++){var a=e[r];Qo.setFromBufferAttribute(a),Zo.expandByPoint(Qo.min),Zo.expandByPoint(Qo.max)}Zo.getCenter(n);var o=0;for(r=0,i=t.count;r<i;r++)Ko.fromBufferAttribute(t,r),o=Math.max(o,n.distanceToSquared(Ko));if(e)for(r=0,i=e.length;r<i;r++)for(var s=0,c=(a=e[r]).count;s<c;s++)Ko.fromBufferAttribute(a,s),o=Math.max(o,n.distanceToSquared(Ko));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}},computeFaceNormals:function(){},computeVertexNormals:function(){var t=this.index,e=this.attributes;if(e.position){var n=e.position.array;if(void 0===e.normal)this.addAttribute("normal",new D(new Float32Array(n.length),3));else for(var r=e.normal.array,i=0,a=r.length;i<a;i++)r[i]=0;var o,s,l,h=e.normal.array,u=new c,p=new c,d=new c,f=new c,m=new c;if(t){var g=t.array;for(i=0,a=t.count;i<a;i+=3)o=3*g[i+0],s=3*g[i+1],l=3*g[i+2],u.fromArray(n,o),p.fromArray(n,s),d.fromArray(n,l),f.subVectors(d,p),m.subVectors(u,p),f.cross(m),h[o]+=f.x,h[o+1]+=f.y,h[o+2]+=f.z,h[s]+=f.x,h[s+1]+=f.y,h[s+2]+=f.z,h[l]+=f.x,h[l+1]+=f.y,h[l+2]+=f.z}else for(i=0,a=n.length;i<a;i+=9)u.fromArray(n,i),p.fromArray(n,i+3),d.fromArray(n,i+6),f.subVectors(d,p),m.subVectors(u,p),f.cross(m),h[i]=f.x,h[i+1]=f.y,h[i+2]=f.z,h[i+3]=f.x,h[i+4]=f.y,h[i+5]=f.z,h[i+6]=f.x,h[i+7]=f.y,h[i+8]=f.z;this.normalizeNormals(),e.normal.needsUpdate=!0}},merge:function(t,e){if(t&&t.isBufferGeometry){void 0===e&&(e=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));var n=this.attributes;for(var r in n)if(void 0!==t.attributes[r])for(var i=n[r].array,a=t.attributes[r],o=a.array,s=a.itemSize*e,c=Math.min(o.length,i.length-s),l=0,h=s;l<c;l++,h++)i[h]=o[l];return this}console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",t)},normalizeNormals:function(){for(var t=this.attributes.normal,e=0,n=t.count;e<n;e++)Ko.x=t.getX(e),Ko.y=t.getY(e),Ko.z=t.getZ(e),Ko.normalize(),t.setXYZ(e,Ko.x,Ko.y,Ko.z)},toNonIndexed:function(){function t(t,e){for(var n=t.array,r=t.itemSize,i=new n.constructor(e.length*r),a=0,o=0,s=0,c=e.length;s<c;s++){a=e[s]*r;for(var l=0;l<r;l++)i[o++]=n[a++]}return new D(i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): Geometry is already non-indexed."),this;var e=new W,n=this.index.array,r=this.attributes;for(var i in r){var a=t(r[i],n);e.addAttribute(i,a)}var o=this.morphAttributes;for(i in o){for(var s=[],c=o[i],l=0,h=c.length;l<h;l++)a=t(c[l],n),s.push(a);e.morphAttributes[i]=s}for(var u=this.groups,p=(l=0,u.length);l<p;l++){var d=u[l];e.addGroup(d.start,d.count,d.materialIndex)}return e},toJSON:function(){var t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){var e=this.parameters;for(var n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};var r=this.index;null!==r&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});var i=this.attributes;for(var n in i){var a=(p=i[n]).toJSON();""!==p.name&&(a.name=p.name),t.data.attributes[n]=a}var o={},s=!1;for(var n in this.morphAttributes){for(var c=this.morphAttributes[n],l=[],h=0,u=c.length;h<u;h++){var p;a=(p=c[h]).toJSON(),""!==p.name&&(a.name=p.name),l.push(a)}l.length>0&&(o[n]=l,s=!0)}s&&(t.data.morphAttributes=o);var d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));var f=this.boundingSphere;return null!==f&&(t.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),t},clone:function(){return(new W).copy(this)},copy:function(t){var e,n,r;this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.name=t.name;var i=t.index;null!==i&&this.setIndex(i.clone());var a=t.attributes;for(e in a){var o=a[e];this.addAttribute(e,o.clone())}var s=t.morphAttributes;for(e in s){var c=[],l=s[e];for(n=0,r=l.length;n<r;n++)c.push(l[n].clone());this.morphAttributes[e]=c}var h=t.groups;for(n=0,r=h.length;n<r;n++){var u=h[n];this.addGroup(u.start,u.count,u.materialIndex)}var p=t.boundingBox;null!==p&&(this.boundingBox=p.clone());var d=t.boundingSphere;return null!==d&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this},dispose:function(){this.dispatchEvent({type:"dispose"})}});var $o=new f,ts=new S,es=new _,ns=new c,rs=new c,is=new c,as=new c,os=new c,ss=new c,cs=new c,ls=new c,hs=new c,us=new a,ps=new a,ds=new a,fs=new c,ms=new c;q.prototype=Object.assign(Object.create(v.prototype),{constructor:q,isMesh:!0,setDrawMode:function(t){this.drawMode=t},copy:function(t){return v.prototype.copy.call(this,t),this.drawMode=t.drawMode,void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this},updateMorphTargets:function(){var t,e,n,r=this.geometry;if(r.isBufferGeometry){var i=r.morphAttributes,a=Object.keys(i);if(a.length>0){var o=i[a[0]];if(void 0!==o)for(this.morphTargetInfluences=[],this.morphTargetDictionary={},t=0,e=o.length;t<e;t++)n=o[t].name||String(t),this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=t}}else{var s=r.morphTargets;void 0!==s&&s.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}},raycast:function(t,e){var n,r=this.geometry,i=this.material,o=this.matrixWorld;if(void 0!==i&&(null===r.boundingSphere&&r.computeBoundingSphere(),es.copy(r.boundingSphere),es.applyMatrix4(o),!1!==t.ray.intersectsSphere(es)&&($o.getInverse(o),ts.copy(t.ray).applyMatrix4($o),null===r.boundingBox||!1!==ts.intersectsBox(r.boundingBox))))if(r.isBufferGeometry){var s,c,l,h,u,p,d,f,m,g=r.index,v=r.attributes.position,y=r.morphAttributes.position,x=r.attributes.uv,b=r.attributes.uv2,w=r.groups,_=r.drawRange;if(null!==g)if(Array.isArray(i))for(h=0,p=w.length;h<p;h++)for(m=i[(f=w[h]).materialIndex],u=Math.max(f.start,_.start),d=Math.min(f.start+f.count,_.start+_.count);u<d;u+=3)s=g.getX(u),c=g.getX(u+1),l=g.getX(u+2),(n=Y(this,m,t,ts,v,y,x,b,s,c,l))&&(n.faceIndex=Math.floor(u/3),n.face.materialIndex=f.materialIndex,e.push(n));else for(h=Math.max(0,_.start),p=Math.min(g.count,_.start+_.count);h<p;h+=3)s=g.getX(h),c=g.getX(h+1),l=g.getX(h+2),(n=Y(this,i,t,ts,v,y,x,b,s,c,l))&&(n.faceIndex=Math.floor(h/3),e.push(n));else if(void 0!==v)if(Array.isArray(i))for(h=0,p=w.length;h<p;h++)for(m=i[(f=w[h]).materialIndex],u=Math.max(f.start,_.start),d=Math.min(f.start+f.count,_.start+_.count);u<d;u+=3)(n=Y(this,m,t,ts,v,y,x,b,s=u,c=u+1,l=u+2))&&(n.faceIndex=Math.floor(u/3),n.face.materialIndex=f.materialIndex,e.push(n));else for(h=Math.max(0,_.start),p=Math.min(v.count,_.start+_.count);h<p;h+=3)(n=Y(this,i,t,ts,v,y,x,b,s=h,c=h+1,l=h+2))&&(n.faceIndex=Math.floor(h/3),e.push(n))}else if(r.isGeometry){var M,S,E,A,L=Array.isArray(i),R=r.vertices,P=r.faces,C=r.faceVertexUvs[0];C.length>0&&(A=C);for(var O=0,D=P.length;O<D;O++){var N=P[O],I=L?i[N.materialIndex]:i;if(void 0!==I&&(M=R[N.a],S=R[N.b],E=R[N.c],n=X(this,I,t,ts,M,S,E,fs))){if(A&&A[O]){var z=A[O];us.copy(z[0]),ps.copy(z[1]),ds.copy(z[2]),n.uv=T.getUV(fs,M,S,E,us,ps,ds,new a)}n.face=N,n.faceIndex=O,e.push(n)}}}},clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}});var gs=0,vs=new f,ys=new v,xs=new c;J.prototype=Object.assign(Object.create(n.prototype),{constructor:J,isGeometry:!0,applyMatrix:function(t){for(var e=(new l).getNormalMatrix(t),n=0,r=this.vertices.length;n<r;n++)this.vertices[n].applyMatrix4(t);for(n=0,r=this.faces.length;n<r;n++){var i=this.faces[n];i.normal.applyMatrix3(e).normalize();for(var a=0,o=i.vertexNormals.length;a<o;a++)i.vertexNormals[a].applyMatrix3(e).normalize()}return null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this.verticesNeedUpdate=!0,this.normalsNeedUpdate=!0,this},rotateX:function(t){return vs.makeRotationX(t),this.applyMatrix(vs),this},rotateY:function(t){return vs.makeRotationY(t),this.applyMatrix(vs),this},rotateZ:function(t){return vs.makeRotationZ(t),this.applyMatrix(vs),this},translate:function(t,e,n){return vs.makeTranslation(t,e,n),this.applyMatrix(vs),this},scale:function(t,e,n){return vs.makeScale(t,e,n),this.applyMatrix(vs),this},lookAt:function(t){return ys.lookAt(t),ys.updateMatrix(),this.applyMatrix(ys.matrix),this},fromBufferGeometry:function(t){function e(t,e,r,i){var o=void 0===l?[]:[n.colors[t].clone(),n.colors[e].clone(),n.colors[r].clone()],p=new P(t,e,r,void 0===s?[]:[(new c).fromArray(s,3*t),(new c).fromArray(s,3*e),(new c).fromArray(s,3*r)],o,i);n.faces.push(p),void 0!==h&&n.faceVertexUvs[0].push([(new a).fromArray(h,2*t),(new a).fromArray(h,2*e),(new a).fromArray(h,2*r)]),void 0!==u&&n.faceVertexUvs[1].push([(new a).fromArray(u,2*t),(new a).fromArray(u,2*e),(new a).fromArray(u,2*r)])}var n=this,r=null!==t.index?t.index.array:void 0,i=t.attributes,o=i.position.array,s=void 0!==i.normal?i.normal.array:void 0,l=void 0!==i.color?i.color.array:void 0,h=void 0!==i.uv?i.uv.array:void 0,u=void 0!==i.uv2?i.uv2.array:void 0;void 0!==u&&(this.faceVertexUvs[1]=[]);for(var p=0;p<o.length;p+=3)n.vertices.push((new c).fromArray(o,p)),void 0!==l&&n.colors.push((new E).fromArray(l,p));var d=t.groups;if(d.length>0)for(p=0;p<d.length;p++)for(var f=d[p],m=f.start,g=m,v=m+f.count;g<v;g+=3)void 0!==r?e(r[g],r[g+1],r[g+2],f.materialIndex):e(g,g+1,g+2,f.materialIndex);else if(void 0!==r)for(p=0;p<r.length;p+=3)e(r[p],r[p+1],r[p+2]);else for(p=0;p<o.length/3;p+=3)e(p,p+1,p+2);return this.computeFaceNormals(),null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this},center:function(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this},normalize:function(){this.computeBoundingSphere();var t=this.boundingSphere.center,e=this.boundingSphere.radius,n=0===e?1:1/e,r=new f;return r.set(n,0,0,-n*t.x,0,n,0,-n*t.y,0,0,n,-n*t.z,0,0,0,1),this.applyMatrix(r),
this},computeFaceNormals:function(){for(var t=new c,e=new c,n=0,r=this.faces.length;n<r;n++){var i=this.faces[n],a=this.vertices[i.a],o=this.vertices[i.b],s=this.vertices[i.c];t.subVectors(s,o),e.subVectors(a,o),t.cross(e),t.normalize(),i.normal.copy(t)}},computeVertexNormals:function(t){var e,n,r,i,a,o;for(void 0===t&&(t=!0),o=new Array(this.vertices.length),e=0,n=this.vertices.length;e<n;e++)o[e]=new c;if(t){var s,l,h,u=new c,p=new c;for(r=0,i=this.faces.length;r<i;r++)a=this.faces[r],s=this.vertices[a.a],l=this.vertices[a.b],h=this.vertices[a.c],u.subVectors(h,l),p.subVectors(s,l),u.cross(p),o[a.a].add(u),o[a.b].add(u),o[a.c].add(u)}else for(this.computeFaceNormals(),r=0,i=this.faces.length;r<i;r++)o[(a=this.faces[r]).a].add(a.normal),o[a.b].add(a.normal),o[a.c].add(a.normal);for(e=0,n=this.vertices.length;e<n;e++)o[e].normalize();for(r=0,i=this.faces.length;r<i;r++){var d=(a=this.faces[r]).vertexNormals;3===d.length?(d[0].copy(o[a.a]),d[1].copy(o[a.b]),d[2].copy(o[a.c])):(d[0]=o[a.a].clone(),d[1]=o[a.b].clone(),d[2]=o[a.c].clone())}this.faces.length>0&&(this.normalsNeedUpdate=!0)},computeFlatVertexNormals:function(){var t,e,n;for(this.computeFaceNormals(),t=0,e=this.faces.length;t<e;t++){var r=(n=this.faces[t]).vertexNormals;3===r.length?(r[0].copy(n.normal),r[1].copy(n.normal),r[2].copy(n.normal)):(r[0]=n.normal.clone(),r[1]=n.normal.clone(),r[2]=n.normal.clone())}this.faces.length>0&&(this.normalsNeedUpdate=!0)},computeMorphNormals:function(){var t,e,n,r,i;for(n=0,r=this.faces.length;n<r;n++)for((i=this.faces[n]).__originalFaceNormal?i.__originalFaceNormal.copy(i.normal):i.__originalFaceNormal=i.normal.clone(),i.__originalVertexNormals||(i.__originalVertexNormals=[]),t=0,e=i.vertexNormals.length;t<e;t++)i.__originalVertexNormals[t]?i.__originalVertexNormals[t].copy(i.vertexNormals[t]):i.__originalVertexNormals[t]=i.vertexNormals[t].clone();var a=new J;for(a.faces=this.faces,t=0,e=this.morphTargets.length;t<e;t++){if(!this.morphNormals[t]){this.morphNormals[t]={},this.morphNormals[t].faceNormals=[],this.morphNormals[t].vertexNormals=[];var o=this.morphNormals[t].faceNormals,s=this.morphNormals[t].vertexNormals;for(n=0,r=this.faces.length;n<r;n++)l=new c,h={a:new c,b:new c,c:new c},o.push(l),s.push(h)}var l,h,u=this.morphNormals[t];for(a.vertices=this.morphTargets[t].vertices,a.computeFaceNormals(),a.computeVertexNormals(),n=0,r=this.faces.length;n<r;n++)i=this.faces[n],l=u.faceNormals[n],h=u.vertexNormals[n],l.copy(i.normal),h.a.copy(i.vertexNormals[0]),h.b.copy(i.vertexNormals[1]),h.c.copy(i.vertexNormals[2])}for(n=0,r=this.faces.length;n<r;n++)(i=this.faces[n]).normal=i.__originalFaceNormal,i.vertexNormals=i.__originalVertexNormals},computeBoundingBox:function(){null===this.boundingBox&&(this.boundingBox=new x),this.boundingBox.setFromPoints(this.vertices)},computeBoundingSphere:function(){null===this.boundingSphere&&(this.boundingSphere=new _),this.boundingSphere.setFromPoints(this.vertices)},merge:function(t,e,n){if(t&&t.isGeometry){var r,i=this.vertices.length,a=this.vertices,o=t.vertices,s=this.faces,c=t.faces,h=this.colors,u=t.colors;void 0===n&&(n=0),void 0!==e&&(r=(new l).getNormalMatrix(e));for(var p=0,d=o.length;p<d;p++){var f=o[p].clone();void 0!==e&&f.applyMatrix4(e),a.push(f)}for(p=0,d=u.length;p<d;p++)h.push(u[p].clone());for(p=0,d=c.length;p<d;p++){var m,g,v,y=c[p],x=y.vertexNormals,b=y.vertexColors;(m=new P(y.a+i,y.b+i,y.c+i)).normal.copy(y.normal),void 0!==r&&m.normal.applyMatrix3(r).normalize();for(var w=0,_=x.length;w<_;w++)g=x[w].clone(),void 0!==r&&g.applyMatrix3(r).normalize(),m.vertexNormals.push(g);for(m.color.copy(y.color),w=0,_=b.length;w<_;w++)v=b[w],m.vertexColors.push(v.clone());m.materialIndex=y.materialIndex+n,s.push(m)}for(p=0,d=t.faceVertexUvs.length;p<d;p++){var M=t.faceVertexUvs[p];for(void 0===this.faceVertexUvs[p]&&(this.faceVertexUvs[p]=[]),w=0,_=M.length;w<_;w++){for(var S=M[w],T=[],E=0,A=S.length;E<A;E++)T.push(S[E].clone());this.faceVertexUvs[p].push(T)}}}else console.error("THREE.Geometry.merge(): geometry not an instance of THREE.Geometry.",t)},mergeMesh:function(t){t&&t.isMesh?(t.matrixAutoUpdate&&t.updateMatrix(),this.merge(t.geometry,t.matrix)):console.error("THREE.Geometry.mergeMesh(): mesh not an instance of THREE.Mesh.",t)},mergeVertices:function(){var t,e,n,r,i,a,o,s,c={},l=[],h=[],u=Math.pow(10,4);for(n=0,r=this.vertices.length;n<r;n++)t=this.vertices[n],void 0===c[e=Math.round(t.x*u)+"_"+Math.round(t.y*u)+"_"+Math.round(t.z*u)]?(c[e]=n,l.push(this.vertices[n]),h[n]=l.length-1):h[n]=h[c[e]];var p=[];for(n=0,r=this.faces.length;n<r;n++){(i=this.faces[n]).a=h[i.a],i.b=h[i.b],i.c=h[i.c],a=[i.a,i.b,i.c];for(var d=0;d<3;d++)if(a[d]===a[(d+1)%3]){p.push(n);break}}for(n=p.length-1;n>=0;n--){var f=p[n];for(this.faces.splice(f,1),o=0,s=this.faceVertexUvs.length;o<s;o++)this.faceVertexUvs[o].splice(f,1)}var m=this.vertices.length-l.length;return this.vertices=l,m},setFromPoints:function(t){this.vertices=[];for(var e=0,n=t.length;e<n;e++){var r=t[e];this.vertices.push(new c(r.x,r.y,r.z||0))}return this},sortFacesByMaterialIndex:function(){for(var t=this.faces,e=t.length,n=0;n<e;n++)t[n]._id=n;t.sort(function(t,e){return t.materialIndex-e.materialIndex});var r,i,a=this.faceVertexUvs[0],o=this.faceVertexUvs[1];for(a&&a.length===e&&(r=[]),o&&o.length===e&&(i=[]),n=0;n<e;n++){var s=t[n]._id;r&&r.push(a[s]),i&&i.push(o[s])}r&&(this.faceVertexUvs[0]=r),i&&(this.faceVertexUvs[1]=i)},toJSON:function(){function t(t,e,n){return n?t|1<<e:t&~(1<<e)}function e(t){var e=t.x.toString()+t.y.toString()+t.z.toString();return void 0!==p[e]||(p[e]=u.length/3,u.push(t.x,t.y,t.z)),p[e]}function n(t){var e=t.r.toString()+t.g.toString()+t.b.toString();return void 0!==f[e]||(f[e]=d.length,d.push(t.getHex())),f[e]}function r(t){var e=t.x.toString()+t.y.toString();return void 0!==g[e]||(g[e]=m.length/2,m.push(t.x,t.y)),g[e]}var i={metadata:{version:4.5,type:"Geometry",generator:"Geometry.toJSON"}};if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),void 0!==this.parameters){var a=this.parameters;for(var o in a)void 0!==a[o]&&(i[o]=a[o]);return i}for(var s=[],c=0;c<this.vertices.length;c++){var l=this.vertices[c];s.push(l.x,l.y,l.z)}var h=[],u=[],p={},d=[],f={},m=[],g={};for(c=0;c<this.faces.length;c++){var v=this.faces[c],y=void 0!==this.faceVertexUvs[0][c],x=v.normal.length()>0,b=v.vertexNormals.length>0,w=1!==v.color.r||1!==v.color.g||1!==v.color.b,_=v.vertexColors.length>0,M=0;if(M=t(M,0,0),M=t(M,1,!0),M=t(M,2,!1),M=t(M,3,y),M=t(M,4,x),M=t(M,5,b),M=t(M,6,w),M=t(M,7,_),h.push(M),h.push(v.a,v.b,v.c),h.push(v.materialIndex),y){var S=this.faceVertexUvs[0][c];h.push(r(S[0]),r(S[1]),r(S[2]))}if(x&&h.push(e(v.normal)),b){var T=v.vertexNormals;h.push(e(T[0]),e(T[1]),e(T[2]))}if(w&&h.push(n(v.color)),_){var E=v.vertexColors;h.push(n(E[0]),n(E[1]),n(E[2]))}}return i.data={},i.data.vertices=s,i.data.normals=u,d.length>0&&(i.data.colors=d),m.length>0&&(i.data.uvs=[m]),i.data.faces=h,i},clone:function(){return(new J).copy(this)},copy:function(t){var e,n,r,i,a,o;this.vertices=[],this.colors=[],this.faces=[],this.faceVertexUvs=[[]],this.morphTargets=[],this.morphNormals=[],this.skinWeights=[],this.skinIndices=[],this.lineDistances=[],this.boundingBox=null,this.boundingSphere=null,this.name=t.name;var s=t.vertices;for(e=0,n=s.length;e<n;e++)this.vertices.push(s[e].clone());var c=t.colors;for(e=0,n=c.length;e<n;e++)this.colors.push(c[e].clone());var l=t.faces;for(e=0,n=l.length;e<n;e++)this.faces.push(l[e].clone());for(e=0,n=t.faceVertexUvs.length;e<n;e++){var h=t.faceVertexUvs[e];for(void 0===this.faceVertexUvs[e]&&(this.faceVertexUvs[e]=[]),r=0,i=h.length;r<i;r++){var u=h[r],p=[];for(a=0,o=u.length;a<o;a++){var d=u[a];p.push(d.clone())}this.faceVertexUvs[e].push(p)}}var f=t.morphTargets;for(e=0,n=f.length;e<n;e++){var m={};if(m.name=f[e].name,void 0!==f[e].vertices)for(m.vertices=[],r=0,i=f[e].vertices.length;r<i;r++)m.vertices.push(f[e].vertices[r].clone());if(void 0!==f[e].normals)for(m.normals=[],r=0,i=f[e].normals.length;r<i;r++)m.normals.push(f[e].normals[r].clone());this.morphTargets.push(m)}var g=t.morphNormals;for(e=0,n=g.length;e<n;e++){var v={};if(void 0!==g[e].vertexNormals)for(v.vertexNormals=[],r=0,i=g[e].vertexNormals.length;r<i;r++){var y=g[e].vertexNormals[r],x={};x.a=y.a.clone(),x.b=y.b.clone(),x.c=y.c.clone(),v.vertexNormals.push(x)}if(void 0!==g[e].faceNormals)for(v.faceNormals=[],r=0,i=g[e].faceNormals.length;r<i;r++)v.faceNormals.push(g[e].faceNormals[r].clone());this.morphNormals.push(v)}var b=t.skinWeights;for(e=0,n=b.length;e<n;e++)this.skinWeights.push(b[e].clone());var w=t.skinIndices;for(e=0,n=w.length;e<n;e++)this.skinIndices.push(w[e].clone());var _=t.lineDistances;for(e=0,n=_.length;e<n;e++)this.lineDistances.push(_[e]);var M=t.boundingBox;null!==M&&(this.boundingBox=M.clone());var S=t.boundingSphere;return null!==S&&(this.boundingSphere=S.clone()),this.elementsNeedUpdate=t.elementsNeedUpdate,this.verticesNeedUpdate=t.verticesNeedUpdate,this.uvsNeedUpdate=t.uvsNeedUpdate,this.normalsNeedUpdate=t.normalsNeedUpdate,this.colorsNeedUpdate=t.colorsNeedUpdate,this.lineDistancesNeedUpdate=t.lineDistancesNeedUpdate,this.groupsNeedUpdate=t.groupsNeedUpdate,this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),Z.prototype=Object.create(J.prototype),Z.prototype.constructor=Z,Q.prototype=Object.create(W.prototype),Q.prototype.constructor=Q;var bs={clone:K,merge:$};tt.prototype=Object.create(C.prototype),tt.prototype.constructor=tt,tt.prototype.isShaderMaterial=!0,tt.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=K(t.uniforms),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.lights=t.lights,this.clipping=t.clipping,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this.extensions=t.extensions,this},tt.prototype.toJSON=function(t){var e=C.prototype.toJSON.call(this,t);for(var n in e.uniforms={},this.uniforms){var r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;var i={};for(var a in this.extensions)!0===this.extensions[a]&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e},et.prototype=Object.assign(Object.create(v.prototype),{constructor:et,isCamera:!0,copy:function(t,e){return v.prototype.copy.call(this,t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this},getWorldDirection:function(t){void 0===t&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),t=new c),this.updateMatrixWorld(!0);var e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()},updateMatrixWorld:function(t){v.prototype.updateMatrixWorld.call(this,t),this.matrixWorldInverse.getInverse(this.matrixWorld)},clone:function(){return(new this.constructor).copy(this)}}),nt.prototype=Object.assign(Object.create(et.prototype),{constructor:nt,isPerspectiveCamera:!0,copy:function(t,e){return et.prototype.copy.call(this,t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this},setFocalLength:function(e){var n=.5*this.getFilmHeight()/e;this.fov=2*t.RAD2DEG*Math.atan(n),this.updateProjectionMatrix()},getFocalLength:function(){var e=Math.tan(.5*t.DEG2RAD*this.fov);return.5*this.getFilmHeight()/e},getEffectiveFOV:function(){return 2*t.RAD2DEG*Math.atan(Math.tan(.5*t.DEG2RAD*this.fov)/this.zoom)},getFilmWidth:function(){return this.filmGauge*Math.min(this.aspect,1)},getFilmHeight:function(){return this.filmGauge/Math.max(this.aspect,1)},setViewOffset:function(t,e,n,r,i,a){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()},clearViewOffset:function(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()},updateProjectionMatrix:function(){var e=this.near,n=e*Math.tan(.5*t.DEG2RAD*this.fov)/this.zoom,r=2*n,i=this.aspect*r,a=-.5*i,o=this.view;if(null!==this.view&&this.view.enabled){var s=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/s,n-=o.offsetY*r/c,i*=o.width/s,r*=o.height/c}var l=this.filmOffset;0!==l&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,n,n-r,e,this.far),this.projectionMatrixInverse.getInverse(this.projectionMatrix)},toJSON:function(t){var e=v.prototype.toJSON.call(this,t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}),rt.prototype=Object.create(v.prototype),rt.prototype.constructor=rt,it.prototype=Object.create(p.prototype),it.prototype.constructor=it,it.prototype.isWebGLRenderTargetCube=!0,it.prototype.fromEquirectangularTexture=function(t,e){this.texture.type=e.type,this.texture.format=e.format,this.texture.encoding=e.encoding;var n=new y,r={uniforms:{tEquirect:{value:null}},vertexShader:["varying vec3 vWorldDirection;","vec3 transformDirection( in vec3 dir, in mat4 matrix ) {","\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );","}","void main() {","\tvWorldDirection = transformDirection( position, modelMatrix );","\t#include <begin_vertex>","\t#include <project_vertex>","}"].join("\n"),fragmentShader:["uniform sampler2D tEquirect;","varying vec3 vWorldDirection;","#define RECIPROCAL_PI 0.31830988618","#define RECIPROCAL_PI2 0.15915494","void main() {","\tvec3 direction = normalize( vWorldDirection );","\tvec2 sampleUV;","\tsampleUV.y = asin( clamp( direction.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;","\tsampleUV.x = atan( direction.z, direction.x ) * RECIPROCAL_PI2 + 0.5;","\tgl_FragColor = texture2D( tEquirect, sampleUV );","}"].join("\n")},i=new tt({type:"CubemapFromEquirect",uniforms:K(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=e;var a=new q(new Q(5,5,5),i);n.add(a);var o=new rt(1,10,1);return o.renderTarget=this,o.renderTarget.texture.name="CubeCameraTexture",o.update(t,n),a.geometry.dispose(),a.material.dispose(),this},at.prototype=Object.create(h.prototype),at.prototype.constructor=at,at.prototype.isDataTexture=!0;var ws=new c,_s=new c,Ms=new l;Object.assign(ot.prototype,{isPlane:!0,set:function(t,e){return this.normal.copy(t),this.constant=e,this},setComponents:function(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this},setFromNormalAndCoplanarPoint:function(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this},setFromCoplanarPoints:function(t,e,n){var r=ws.subVectors(n,e).cross(_s.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.normal.copy(t.normal),this.constant=t.constant,this},normalize:function(){var t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this},negate:function(){return this.constant*=-1,this.normal.negate(),this},distanceToPoint:function(t){return this.normal.dot(t)+this.constant},distanceToSphere:function(t){return this.distanceToPoint(t.center)-t.radius},projectPoint:function(t,e){return void 0===e&&(console.warn("THREE.Plane: .projectPoint() target is now required"),e=new c),e.copy(this.normal).multiplyScalar(-this.distanceToPoint(t)).add(t)},intersectLine:function(t,e){void 0===e&&(console.warn("THREE.Plane: .intersectLine() target is now required"),e=new c);var n=t.delta(ws),r=this.normal.dot(n);if(0===r)return 0===this.distanceToPoint(t.start)?e.copy(t.start):void 0;var i=-(t.start.dot(this.normal)+this.constant)/r;return i<0||i>1?void 0:e.copy(n).multiplyScalar(i).add(t.start)},intersectsLine:function(t){var e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0},intersectsBox:function(t){return t.intersectsPlane(this)},intersectsSphere:function(t){return t.intersectsPlane(this)},coplanarPoint:function(t){return void 0===t&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),t=new c),t.copy(this.normal).multiplyScalar(-this.constant)},applyMatrix4:function(t,e){var n=e||Ms.getNormalMatrix(t),r=this.coplanarPoint(ws).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this},translate:function(t){return this.constant-=t.dot(this.normal),this},equals:function(t){return t.normal.equals(this.normal)&&t.constant===this.constant}});var Ss=new _,Ts=new c;Object.assign(st.prototype,{set:function(t,e,n,r,i,a){var o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){for(var e=this.planes,n=0;n<6;n++)e[n].copy(t.planes[n]);return this},setFromMatrix:function(t){var e=this.planes,n=t.elements,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],h=n[7],u=n[8],p=n[9],d=n[10],f=n[11],m=n[12],g=n[13],v=n[14],y=n[15];return e[0].setComponents(o-r,h-s,f-u,y-m).normalize(),e[1].setComponents(o+r,h+s,f+u,y+m).normalize(),e[2].setComponents(o+i,h+c,f+p,y+g).normalize(),e[3].setComponents(o-i,h-c,f-p,y-g).normalize(),e[4].setComponents(o-a,h-l,f-d,y-v).normalize(),e[5].setComponents(o+a,h+l,f+d,y+v).normalize(),this},intersectsObject:function(t){var e=t.geometry;return null===e.boundingSphere&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)},intersectsSprite:function(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)},intersectsSphere:function(t){for(var e=this.planes,n=t.center,r=-t.radius,i=0;i<6;i++)if(e[i].distanceToPoint(n)<r)return!1;return!0},intersectsBox:function(t){for(var e=this.planes,n=0;n<6;n++){var r=e[n];if(Ts.x=r.normal.x>0?t.max.x:t.min.x,Ts.y=r.normal.y>0?t.max.y:t.min.y,Ts.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ts)<0)return!1}return!0},containsPoint:function(t){for(var e=this.planes,n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}});var Es={alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef ALPHATEST\n\tif ( diffuseColor.a < ALPHATEST ) discard;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",begin_vertex:"vec3 transformed = vec3( position );",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\treturn vec2( -1.04, 1.04 ) * a004 + r.zw;\n}\nfloat punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n#if defined ( PHYSICALLY_CORRECT_LIGHTS )\n\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\tif( cutoffDistance > 0.0 ) {\n\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t}\n\treturn distanceFalloff;\n#else\n\tif( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\treturn pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t}\n\treturn 1.0;\n#endif\n}\nvec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );\n\treturn ( 1.0 - specularColor ) * fresnel + specularColor;\n}\nvec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {\n\tfloat fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );\n\tvec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;\n\treturn Fr * fresnel + F0;\n}\nfloat G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\tfloat gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\treturn 1.0 / ( gl * gv );\n}\nfloat G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\nvec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( incidentLight.direction + viewDir );\n\tfloat dotNL = saturate( dot( normal, incidentLight.direction ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\tfloat D = D_GGX( alpha, dotNH );\n\treturn F * ( G * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE  = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS  = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\nvec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\treturn specularColor * brdf.x + brdf.y;\n}\nvoid BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\tvec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );\n\tvec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n\tvec3 FssEss = F * brdf.x + brdf.y;\n\tfloat Ess = brdf.x + brdf.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\nfloat G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );\n\tfloat dotNH = saturate( dot( geometry.normal, halfDir ) );\n\tfloat dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, dotLH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n}\nfloat GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {\n\treturn ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );\n}\nfloat BlinnExponentToGGXRoughness( const in float blinnExponent ) {\n\treturn sqrt( 2.0 / ( blinnExponent + 2.0 ) );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie(float roughness, float NoH) {\n\tfloat invAlpha  = 1.0 / roughness;\n\tfloat cos2h = NoH * NoH;\n\tfloat sin2h = max(1.0 - cos2h, 0.0078125);\treturn (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);\n}\nfloat V_Neubelt(float NoV, float NoL) {\n\treturn saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));\n}\nvec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {\n\tvec3 N = geometry.normal;\n\tvec3 V = geometry.viewDir;\n\tvec3 H = normalize( V + L );\n\tfloat dotNH = saturate( dot( N, H ) );\n\treturn specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );\n}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vUv );\n\t\tvec2 dSTdy = dFdy( vUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy ) {\n\t\tvec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );\n\t\tvec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 );\n\t\tfDet *= ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vViewPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vViewPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\t#if ! defined( STANDARD ) && ! defined( PHONG ) && ! defined( MATCAP )\n\t\tvarying vec3 vViewPosition;\n\t#endif\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0 && ! defined( STANDARD ) && ! defined( PHONG ) && ! defined( MATCAP )\n\tvarying vec3 vViewPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0 && ! defined( STANDARD ) && ! defined( PHONG ) && ! defined( MATCAP )\n\tvViewPosition = - mvPosition.xyz;\n#endif",color_fragment:"#ifdef USE_COLOR\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#ifdef USE_COLOR\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#ifdef USE_COLOR\n\tvarying vec3 vColor;\n#endif",color_vertex:"#ifdef USE_COLOR\n\tvColor.xyz = color.xyz;\n#endif",
common:"#define PI 3.14159265359\n#define PI2 6.28318530718\n#define PI_HALF 1.5707963267949\n#define RECIPROCAL_PI 0.31830988618\n#define RECIPROCAL_PI2 0.15915494\n#define LOG2 1.442695\n#define EPSILON 1e-6\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#define whiteComplement(a) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract(sin(sn) * c);\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\nstruct GeometricContext {\n\tvec3 position;\n\tvec3 normal;\n\tvec3 viewDir;\n#ifdef CLEARCOAT\n\tvec3 clearcoatNormal;\n#endif\n};\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nvec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\tfloat distance = dot( planeNormal, point - pointOnPlane );\n\treturn - distance * planeNormal + point;\n}\nfloat sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn sign( dot( point - pointOnPlane, planeNormal ) );\n}\nvec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {\n\treturn lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat linearToRelativeLuminance( const in vec3 color ) {\n\tvec3 weights = vec3( 0.2126, 0.7152, 0.0722 );\n\treturn dot( weights, color.rgb );\n}",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n#define cubeUV_textureSize (1024.0)\nint getFaceFromDirection(vec3 direction) {\n\tvec3 absDirection = abs(direction);\n\tint face = -1;\n\tif( absDirection.x > absDirection.z ) {\n\t\tif(absDirection.x > absDirection.y )\n\t\t\tface = direction.x > 0.0 ? 0 : 3;\n\t\telse\n\t\t\tface = direction.y > 0.0 ? 1 : 4;\n\t}\n\telse {\n\t\tif(absDirection.z > absDirection.y )\n\t\t\tface = direction.z > 0.0 ? 2 : 5;\n\t\telse\n\t\t\tface = direction.y > 0.0 ? 1 : 4;\n\t}\n\treturn face;\n}\n#define cubeUV_maxLods1  (log2(cubeUV_textureSize*0.25) - 1.0)\n#define cubeUV_rangeClamp (exp2((6.0 - 1.0) * 2.0))\nvec2 MipLevelInfo( vec3 vec, float roughnessLevel, float roughness ) {\n\tfloat scale = exp2(cubeUV_maxLods1 - roughnessLevel);\n\tfloat dxRoughness = dFdx(roughness);\n\tfloat dyRoughness = dFdy(roughness);\n\tvec3 dx = dFdx( vec * scale * dxRoughness );\n\tvec3 dy = dFdy( vec * scale * dyRoughness );\n\tfloat d = max( dot( dx, dx ), dot( dy, dy ) );\n\td = clamp(d, 1.0, cubeUV_rangeClamp);\n\tfloat mipLevel = 0.5 * log2(d);\n\treturn vec2(floor(mipLevel), fract(mipLevel));\n}\n#define cubeUV_maxLods2 (log2(cubeUV_textureSize*0.25) - 2.0)\n#define cubeUV_rcpTextureSize (1.0 / cubeUV_textureSize)\nvec2 getCubeUV(vec3 direction, float roughnessLevel, float mipLevel) {\n\tmipLevel = roughnessLevel > cubeUV_maxLods2 - 3.0 ? 0.0 : mipLevel;\n\tfloat a = 16.0 * cubeUV_rcpTextureSize;\n\tvec2 exp2_packed = exp2( vec2( roughnessLevel, mipLevel ) );\n\tvec2 rcp_exp2_packed = vec2( 1.0 ) / exp2_packed;\n\tfloat powScale = exp2_packed.x * exp2_packed.y;\n\tfloat scale = rcp_exp2_packed.x * rcp_exp2_packed.y * 0.25;\n\tfloat mipOffset = 0.75*(1.0 - rcp_exp2_packed.y) * rcp_exp2_packed.x;\n\tbool bRes = mipLevel == 0.0;\n\tscale =  bRes && (scale < a) ? a : scale;\n\tvec3 r;\n\tvec2 offset;\n\tint face = getFaceFromDirection(direction);\n\tfloat rcpPowScale = 1.0 / powScale;\n\tif( face == 0) {\n\t\tr = vec3(direction.x, -direction.z, direction.y);\n\t\toffset = vec2(0.0+mipOffset,0.75 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? a : offset.y;\n\t}\n\telse if( face == 1) {\n\t\tr = vec3(direction.y, direction.x, direction.z);\n\t\toffset = vec2(scale+mipOffset, 0.75 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? a : offset.y;\n\t}\n\telse if( face == 2) {\n\t\tr = vec3(direction.z, direction.x, direction.y);\n\t\toffset = vec2(2.0*scale+mipOffset, 0.75 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? a : offset.y;\n\t}\n\telse if( face == 3) {\n\t\tr = vec3(direction.x, direction.z, direction.y);\n\t\toffset = vec2(0.0+mipOffset,0.5 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? 0.0 : offset.y;\n\t}\n\telse if( face == 4) {\n\t\tr = vec3(direction.y, direction.x, -direction.z);\n\t\toffset = vec2(scale+mipOffset, 0.5 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? 0.0 : offset.y;\n\t}\n\telse {\n\t\tr = vec3(direction.z, -direction.x, direction.y);\n\t\toffset = vec2(2.0*scale+mipOffset, 0.5 * rcpPowScale);\n\t\toffset.y = bRes && (offset.y < 2.0*a) ? 0.0 : offset.y;\n\t}\n\tr = normalize(r);\n\tfloat texelOffset = 0.5 * cubeUV_rcpTextureSize;\n\tvec2 s = ( r.yz / abs( r.x ) + vec2( 1.0 ) ) * 0.5;\n\tvec2 base = offset + vec2( texelOffset );\n\treturn base + s * ( scale - 2.0 * texelOffset );\n}\n#define cubeUV_maxLods3 (log2(cubeUV_textureSize*0.25) - 3.0)\nvec4 textureCubeUV( sampler2D envMap, vec3 reflectedDirection, float roughness ) {\n\tfloat roughnessVal = roughness* cubeUV_maxLods3;\n\tfloat r1 = floor(roughnessVal);\n\tfloat r2 = r1 + 1.0;\n\tfloat t = fract(roughnessVal);\n\tvec2 mipInfo = MipLevelInfo(reflectedDirection, r1, roughness);\n\tfloat s = mipInfo.y;\n\tfloat level0 = mipInfo.x;\n\tfloat level1 = level0 + 1.0;\n\tlevel1 = level1 > 5.0 ? 5.0 : level1;\n\tlevel0 += min( floor( s + 0.5 ), 5.0 );\n\tvec2 uv_10 = getCubeUV(reflectedDirection, r1, level0);\n\tvec4 color10 = envMapTexelToLinear(texture2D(envMap, uv_10));\n\tvec2 uv_20 = getCubeUV(reflectedDirection, r2, level0);\n\tvec4 color20 = envMapTexelToLinear(texture2D(envMap, uv_20));\n\tvec4 result = mix(color10, color20, t);\n\treturn vec4(result.rgb, 1.0);\n}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = normalMatrix * objectNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = normalMatrix * objectTangent;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, uv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vUv );\n\temissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",encodings_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",encodings_pars_fragment:"\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 GammaToLinear( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );\n}\nvec4 LinearToGamma( in vec4 value, in float gammaFactor ) {\n\treturn vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );\n}\nvec4 sRGBToLinear( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 RGBEToLinear( in vec4 value ) {\n\treturn vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );\n}\nvec4 LinearToRGBE( in vec4 value ) {\n\tfloat maxComponent = max( max( value.r, value.g ), value.b );\n\tfloat fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );\n\treturn vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );\n}\nvec4 RGBMToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * value.a * maxRange, 1.0 );\n}\nvec4 LinearToRGBM( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat M = clamp( maxRGB / maxRange, 0.0, 1.0 );\n\tM = ceil( M * 255.0 ) / 255.0;\n\treturn vec4( value.rgb / ( M * maxRange ), M );\n}\nvec4 RGBDToLinear( in vec4 value, in float maxRange ) {\n\treturn vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );\n}\nvec4 LinearToRGBD( in vec4 value, in float maxRange ) {\n\tfloat maxRGB = max( value.r, max( value.g, value.b ) );\n\tfloat D = max( maxRange / maxRGB, 1.0 );\n\tD = min( floor( D ) / 255.0, 1.0 );\n\treturn vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );\n}\nconst mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );\nvec4 LinearToLogLuv( in vec4 value )  {\n\tvec3 Xp_Y_XYZp = cLogLuvM * value.rgb;\n\tXp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );\n\tvec4 vResult;\n\tvResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;\n\tfloat Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;\n\tvResult.w = fract( Le );\n\tvResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;\n\treturn vResult;\n}\nconst mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );\nvec4 LogLuvToLinear( in vec4 value ) {\n\tfloat Le = value.z * 255.0 + value.w;\n\tvec3 Xp_Y_XYZp;\n\tXp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );\n\tXp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;\n\tXp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;\n\tvec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;\n\treturn vec4( max( vRGB, 0.0 ), 1.0 );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToVertex = normalize( vWorldPosition - cameraPosition );\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#elif defined( ENVMAP_TYPE_EQUIREC )\n\t\tvec2 sampleUV;\n\t\treflectVec = normalize( reflectVec );\n\t\tsampleUV.y = asin( clamp( reflectVec.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\t\tsampleUV.x = atan( reflectVec.z, reflectVec.x ) * RECIPROCAL_PI2 + 0.5;\n\t\tvec4 envColor = texture2D( envMap, sampleUV );\n\t#elif defined( ENVMAP_TYPE_SPHERE )\n\t\treflectVec = normalize( reflectVec );\n\t\tvec3 reflectView = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz + vec3( 0.0, 0.0, 1.0 ) );\n\t\tvec4 envColor = texture2D( envMap, reflectView.xy * 0.5 + 0.5 );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\tenvColor = envMapTexelToLinear( envColor );\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\tuniform int maxMipLevel;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#if defined( USE_ENVMAP )\n\t#ifdef ENVMAP_MODE_REFRACTION\n\t\tuniform float refractionRatio;\n\t#endif\n\tvec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {\n\t\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, queryVec, 1.0 );\n\t\t#else\n\t\t\tvec4 envMapColor = vec4( 0.0 );\n\t\t#endif\n\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t}\n\tfloat getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {\n\t\tfloat maxMIPLevelScalar = float( maxMIPLevel );\n\t\tfloat sigma = PI * roughness * roughness / ( 1.0 + roughness );\n\t\tfloat desiredMIPLevel = maxMIPLevelScalar + log2( sigma );\n\t\treturn clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );\n\t}\n\tvec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t  vec3 reflectVec = reflect( -viewDir, normal );\n\t\t  reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t#else\n\t\t  vec3 reflectVec = refract( -viewDir, normal, refractionRatio );\n\t\t#endif\n\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\tfloat specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );\n\t\t#ifdef ENVMAP_TYPE_CUBE\n\t\t\tvec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\t\tvec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, queryReflectVec, roughness );\n\t\t#elif defined( ENVMAP_TYPE_EQUIREC )\n\t\t\tvec2 sampleUV;\n\t\t\tsampleUV.y = asin( clamp( reflectVec.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\t\t\tsampleUV.x = atan( reflectVec.z, reflectVec.x ) * RECIPROCAL_PI2 + 0.5;\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = texture2DLodEXT( envMap, sampleUV, specularMIPLevel );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = texture2D( envMap, sampleUV, specularMIPLevel );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#elif defined( ENVMAP_TYPE_SPHERE )\n\t\t\tvec3 reflectView = normalize( ( viewMatrix * vec4( reflectVec, 0.0 ) ).xyz + vec3( 0.0,0.0,1.0 ) );\n\t\t\t#ifdef TEXTURE_LOD_EXT\n\t\t\t\tvec4 envMapColor = texture2DLodEXT( envMap, reflectView.xy * 0.5 + 0.5, specularMIPLevel );\n\t\t\t#else\n\t\t\t\tvec4 envMapColor = texture2D( envMap, reflectView.xy * 0.5 + 0.5, specularMIPLevel );\n\t\t\t#endif\n\t\t\tenvMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n\t\t#endif\n\t\treturn envMapColor.rgb * envMapIntensity;\n\t}\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tfogDepth = -mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float fogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, fogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float fogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef TOON\n\tuniform sampler2D gradientMap;\n\tvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\t\tfloat dotNL = dot( normal, lightDirection );\n\t\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t\t#ifdef USE_GRADIENTMAP\n\t\t\treturn texture2D( gradientMap, coord ).rgb;\n\t\t#else\n\t\t\treturn ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );\n\t\t#endif\n\t}\n#endif",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\treflectedLight.indirectDiffuse += PI * texture2D( lightMap, vUv2 ).xyz * lightMapIntensity;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_vertex:"vec3 diffuse = vec3( 1.0 );\nGeometricContext geometry;\ngeometry.position = mvPosition.xyz;\ngeometry.normal = normalize( transformedNormal );\ngeometry.viewDir = normalize( -mvPosition.xyz );\nGeometricContext backGeometry;\nbackGeometry.position = geometry.position;\nbackGeometry.normal = -geometry.normal;\nbackGeometry.viewDir = geometry.viewDir;\nvLightFront = vec3( 0.0 );\nvIndirectFront = vec3( 0.0 );\n#ifdef DOUBLE_SIDED\n\tvLightBack = vec3( 0.0 );\n\tvIndirectBack = vec3( 0.0 );\n#endif\nIncidentLight directLight;\nfloat dotNL;\nvec3 directLightColor_Diffuse;\n#if NUM_POINT_LIGHTS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tgetPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tgetSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n#endif\n#if NUM_DIR_LIGHTS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tgetDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );\n\t\tdotNL = dot( geometry.normal, directLight.direction );\n\t\tdirectLightColor_Diffuse = PI * directLight.color;\n\t\tvLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n\t\t#endif\n\t}\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\tvIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );\n\t\t#endif\n\t}\n#endif",lights_pars_begin:"uniform vec3 ambientLightColor;\nuniform vec3 lightProbe[ 9 ];\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {\n\tvec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treturn irradiance;\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tint shadow;\n\t\tfloat shadowBias;\n\t\tfloat shadowRadius;\n\t\tvec2 shadowMapSize;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tdirectLight.color = directionalLight.color;\n\t\tdirectLight.direction = directionalLight.direction;\n\t\tdirectLight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tint shadow;\n\t\tfloat shadowBias;\n\t\tfloat shadowRadius;\n\t\tvec2 shadowMapSize;\n\t\tfloat shadowCameraNear;\n\t\tfloat shadowCameraFar;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n\t\tvec3 lVector = pointLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tdirectLight.color = pointLight.color;\n\t\tdirectLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );\n\t\tdirectLight.visible = ( directLight.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t\tint shadow;\n\t\tfloat shadowBias;\n\t\tfloat shadowRadius;\n\t\tvec2 shadowMapSize;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight  ) {\n\t\tvec3 lVector = spotLight.position - geometry.position;\n\t\tdirectLight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tfloat angleCos = dot( directLight.direction, spotLight.direction );\n\t\tif ( angleCos > spotLight.coneCos ) {\n\t\t\tfloat spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\t\tdirectLight.color = spotLight.color;\n\t\t\tdirectLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tdirectLight.visible = true;\n\t\t} else {\n\t\t\tdirectLight.color = vec3( 0.0 );\n\t\t\tdirectLight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {\n\t\tfloat dotNL = dot( geometry.normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tirradiance *= PI;\n\t\t#endif\n\t\treturn irradiance;\n\t}\n#endif",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\nstruct BlinnPhongMaterial {\n\tvec3\tdiffuseColor;\n\tvec3\tspecularColor;\n\tfloat\tspecularShininess;\n\tfloat\tspecularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\t#ifdef TOON\n\t\tvec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;\n\t#else\n\t\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\t\tvec3 irradiance = dotNL * directLight.color;\n\t#endif\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\treflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong\n#define Material_LightProbeLOD( material )\t(0)",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nmaterial.specularRoughness = clamp( roughnessFactor, 0.04, 1.0 );\n#ifdef REFLECTIVITY\n\tmaterial.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );\n#endif\n#ifdef CLEARCOAT\n\tmaterial.clearcoat = saturate( clearcoat );\tmaterial.clearcoatRoughness = clamp( clearcoatRoughness, 0.04, 1.0 );\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheen;\n#endif",
lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3\tdiffuseColor;\n\tfloat\tspecularRoughness;\n\tvec3\tspecularColor;\n#ifdef CLEARCOAT\n\tfloat clearcoat;\n\tfloat clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tvec3 sheenColor;\n#endif\n};\n#define MAXIMUM_SPECULAR_COEFFICIENT 0.16\n#define DEFAULT_SPECULAR_COEFFICIENT 0.04\nfloat clearcoatDHRApprox( const in float roughness, const in float dotNL ) {\n\treturn DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometry.normal;\n\t\tvec3 viewDir = geometry.viewDir;\n\t\tvec3 position = geometry.position;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.specularRoughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\tirradiance *= PI;\n\t#endif\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = ccDotNL * directLight.color;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tccIrradiance *= PI;\n\t\t#endif\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t\treflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(\n\t\t\tmaterial.specularRoughness,\n\t\t\tdirectLight.direction,\n\t\t\tgeometry,\n\t\t\tmaterial.sheenColor\n\t\t);\n\t#else\n\t\treflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);\n\t#endif\n\treflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef CLEARCOAT\n\t\tfloat ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n\t\tfloat ccDotNL = ccDotNV;\n\t\tfloat clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n\t#else\n\t\tfloat clearcoatDHR = 0.0;\n\t#endif\n\tfloat clearcoatInv = 1.0 - clearcoatDHR;\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\tBRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );\n\treflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;\n\treflectedLight.indirectDiffuse += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nGeometricContext geometry;\ngeometry.position = - vViewPosition;\ngeometry.normal = normal;\ngeometry.viewDir = normalize( vViewPosition );\n#ifdef CLEARCOAT\n\tgeometry.clearcoatNormal = clearcoatNormal;\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointDirectLightIrradiance( pointLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tdirectLight.color *= all( bvec2( pointLight.shadow, directLight.visible ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotDirectLightIrradiance( spotLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tdirectLight.color *= all( bvec2( spotLight.shadow, directLight.visible ) ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectLight.color *= all( bvec2( directionalLight.shadow, directLight.visible ) ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n\t}\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\tirradiance += getLightProbeIrradiance( lightProbe, geometry );\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n\t\t}\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec3 lightMapIrradiance = texture2D( lightMap, vUv2 ).xyz * lightMapIntensity;\n\t\t#ifndef PHYSICALLY_CORRECT_LIGHTS\n\t\t\tlightMapIrradiance *= PI;\n\t\t#endif\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\tradiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );\n\t#ifdef CLEARCOAT\n\t\tclearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t#else\n\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\tgl_Position.z *= gl_Position.w;\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 texelColor = texture2D( map, vUv );\n\ttexelColor = mapTexelToLinear( texelColor );\n\tdiffuseColor *= texelColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#ifdef USE_MAP\n\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\tvec4 mapTexel = texture2D( map, uv );\n\tdiffuseColor *= mapTexelToLinear( mapTexel );\n#endif",map_particle_pars_fragment:"#ifdef USE_MAP\n\tuniform mat3 uvTransform;\n\tuniform sampler2D map;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal += ( morphNormal0 - normal ) * morphTargetInfluences[ 0 ];\n\tobjectNormal += ( morphNormal1 - normal ) * morphTargetInfluences[ 1 ];\n\tobjectNormal += ( morphNormal2 - normal ) * morphTargetInfluences[ 2 ];\n\tobjectNormal += ( morphNormal3 - normal ) * morphTargetInfluences[ 3 ];\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\t#ifndef USE_MORPHNORMALS\n\tuniform float morphTargetInfluences[ 8 ];\n\t#else\n\tuniform float morphTargetInfluences[ 4 ];\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed += ( morphTarget0 - position ) * morphTargetInfluences[ 0 ];\n\ttransformed += ( morphTarget1 - position ) * morphTargetInfluences[ 1 ];\n\ttransformed += ( morphTarget2 - position ) * morphTargetInfluences[ 2 ];\n\ttransformed += ( morphTarget3 - position ) * morphTargetInfluences[ 3 ];\n\t#ifndef USE_MORPHNORMALS\n\ttransformed += ( morphTarget4 - position ) * morphTargetInfluences[ 4 ];\n\ttransformed += ( morphTarget5 - position ) * morphTargetInfluences[ 5 ];\n\ttransformed += ( morphTarget6 - position ) * morphTargetInfluences[ 6 ];\n\ttransformed += ( morphTarget7 - position ) * morphTargetInfluences[ 7 ];\n\t#endif\n#endif",normal_fragment_begin:"#ifdef FLAT_SHADED\n\tvec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );\n\tvec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t#endif\n\t#ifdef USE_TANGENT\n\t\tvec3 tangent = normalize( vTangent );\n\t\tvec3 bitangent = normalize( vBitangent );\n\t\t#ifdef DOUBLE_SIDED\n\t\t\ttangent = tangent * ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t\t\tbitangent = bitangent * ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t\t#endif\n\t#endif\n#endif\nvec3 geometryNormal = normal;",normal_fragment_maps:"#ifdef OBJECTSPACE_NORMALMAP\n\tnormal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( TANGENTSPACE_NORMALMAP )\n\t#ifdef USE_TANGENT\n\t\tmat3 vTBN = mat3( tangent, bitangent, normal );\n\t\tvec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t\tmapN.xy = normalScale * mapN.xy;\n\t\tnormal = normalize( vTBN * mapN );\n\t#else\n\t\tnormal = perturbNormal2Arb( -vViewPosition, normal, normalScale, normalMap );\n\t#endif\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd() );\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )\n\tvec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec2 normalScale, in sampler2D normalMap ) {\n\t\tvec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );\n\t\tvec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );\n\t\tvec2 st0 = dFdx( vUv.st );\n\t\tvec2 st1 = dFdy( vUv.st );\n\t\tfloat scale = sign( st1.t * st0.s - st0.t * st1.s );\n\t\tvec3 S = normalize( ( q0 * st1.t - q1 * st0.t ) * scale );\n\t\tvec3 T = normalize( ( - q0 * st1.s + q1 * st0.s ) * scale );\n\t\tvec3 N = normalize( surf_norm );\n\t\tvec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t\tmapN.xy *= normalScale;\n\t\t#ifdef DOUBLE_SIDED\n\t\t\tvec3 NfromST = cross( S, T );\n\t\t\tif( dot( NfromST, N ) > 0.0 ) {\n\t\t\t\tS *= -1.0;\n\t\t\t\tT *= -1.0;\n\t\t\t}\n\t\t#else\n\t\t\tmapN.xy *= ( float( gl_FrontFacing ) * 2.0 - 1.0 );\n\t\t#endif\n\t\tmat3 tsn = mat3( S, T, N );\n\t\treturn normalize( tsn * mapN );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef CLEARCOAT\n\tvec3 clearcoatNormal = geometryNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );\n\t\tvec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n\t\tmapN.xy = clearcoatNormalScale * mapN.xy;\n\t\tclearcoatNormal = normalize( vTBN * mapN );\n\t#else\n\t\tclearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatNormalScale, clearcoatNormalMap );\n\t#endif\n#endif",clearcoat_normalmap_pars_fragment:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256.,  256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec4 encodeHalfRGBA ( vec2 v ) {\n\tvec4 encoded = vec4( 0.0 );\n\tconst vec2 offset = vec2( 1.0 / 255.0, 0.0 );\n\tencoded.xy = vec2( v.x, fract( v.x * 255.0 ) );\n\tencoded.xy = encoded.xy - ( encoded.yy * offset );\n\tencoded.zw = vec2( v.y, fract( v.y * 255.0 ) );\n\tencoded.zw = encoded.zw - ( encoded.ww * offset );\n\treturn encoded;\n}\nvec2 decodeHalfRGBA( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {\n\treturn linearClipZ * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn (( near + viewZ ) * far ) / (( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * invClipZ - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn decodeHalfRGBA( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat texture2DShadowLerp( sampler2D depths, vec2 size, vec2 uv, float compare ) {\n\t\tconst vec2 offset = vec2( 0.0, 1.0 );\n\t\tvec2 texelSize = vec2( 1.0 ) / size;\n\t\tvec2 centroidUV = ( floor( uv * size - 0.5 ) + 0.5 ) * texelSize;\n\t\tfloat lb = texture2DCompare( depths, centroidUV + texelSize * offset.xx, compare );\n\t\tfloat lt = texture2DCompare( depths, centroidUV + texelSize * offset.xy, compare );\n\t\tfloat rb = texture2DCompare( depths, centroidUV + texelSize * offset.yx, compare );\n\t\tfloat rt = texture2DCompare( depths, centroidUV + texelSize * offset.yy, compare );\n\t\tvec2 f = fract( uv * size + 0.5 );\n\t\tfloat a = mix( lb, lt, f.y );\n\t\tfloat b = mix( rb, rt, f.y );\n\t\tfloat c = mix( a, b, f.x );\n\t\treturn c;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );\n\t\tbool inFrustum = all( inFrustumVec );\n\t\tbvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );\n\t\tbool frustumTest = all( frustumTestVec );\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tshadow = (\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * worldPosition;\n\t}\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tvSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * worldPosition;\n\t}\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * worldPosition;\n\t}\n\t#endif\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLight directionalLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tshadow *= bool( directionalLight.shadow ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLight spotLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tshadow *= bool( spotLight.shadow ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n\t}\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLight pointLight;\n\t#pragma unroll_loop\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tshadow *= bool( pointLight.shadow ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\t#ifdef BONE_TEXTURE\n\t\tuniform highp sampler2D boneTexture;\n\t\tuniform int boneTextureSize;\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tfloat j = i * 4.0;\n\t\t\tfloat x = mod( j, float( boneTextureSize ) );\n\t\t\tfloat y = floor( j / float( boneTextureSize ) );\n\t\t\tfloat dx = 1.0 / float( boneTextureSize );\n\t\t\tfloat dy = 1.0 / float( boneTextureSize );\n\t\t\ty = dy * ( y + 0.5 );\n\t\t\tvec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );\n\t\t\tvec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );\n\t\t\tvec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );\n\t\t\tvec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );\n\t\t\tmat4 bone = mat4( v1, v2, v3, v4 );\n\t\t\treturn bone;\n\t\t}\n\t#else\n\t\tuniform mat4 boneMatrices[ MAX_BONES ];\n\t\tmat4 getBoneMatrix( const in float i ) {\n\t\t\tmat4 bone = boneMatrices[ int(i) ];\n\t\t\treturn bone;\n\t\t}\n\t#endif\n#endif",
skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix  = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n\t#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nuniform float toneMappingWhitePoint;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn toneMappingExposure * color;\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\n#define Uncharted2Helper( x ) max( ( ( x * ( 0.15 * x + 0.10 * 0.50 ) + 0.20 * 0.02 ) / ( x * ( 0.15 * x + 0.50 ) + 0.20 * 0.30 ) ) - 0.02 / 0.30, vec3( 0.0 ) )\nvec3 Uncharted2ToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( Uncharted2Helper( color ) / Uncharted2Helper( vec3( toneMappingWhitePoint ) ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( ( color * ( 2.51 * color + 0.03 ) ) / ( color * ( 2.43 * color + 0.59 ) + 0.14 ) );\n}",uv_pars_fragment:"#ifdef USE_UV\n\tvarying vec2 vUv;\n#endif",uv_pars_vertex:"#ifdef USE_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif",uv_vertex:"#ifdef USE_UV\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n#endif",uv2_pars_fragment:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvarying vec2 vUv2;\n#endif",uv2_pars_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tattribute vec2 uv2;\n\tvarying vec2 vUv2;\n#endif",uv2_vertex:"#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n\tvUv2 = uv2;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )\n\tvec4 worldPosition = modelMatrix * vec4( transformed, 1.0 );\n#endif",background_frag:"uniform sampler2D t2D;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <logdepthbuf_fragment>\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - gl_FragCoord.z ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( gl_FragCoord.z );\n\t#endif\n}",depth_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV;\n\tsampleUV.y = asin( clamp( direction.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\tsampleUV.x = atan( direction.z, direction.x ) * RECIPROCAL_PI2 + 0.5;\n\tvec4 texColor = texture2D( tEquirect, sampleUV );\n\tgl_FragColor = mapTexelToLinear( texColor );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <premultiplied_alpha_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <color_vertex>\n\tvLineDistance = scale * lineDistance;\n\tvec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\treflectedLight.indirectDiffuse += texture2D( lightMap, vUv2 ).xyz * lightMapIntensity;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <premultiplied_alpha_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",meshbasic_vert:"#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_ENVMAP\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"uniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <fog_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <emissivemap_fragment>\n\treflectedLight.indirectDiffuse = getAmbientLightIrradiance( ambientLightColor );\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;\n\t#else\n\t\treflectedLight.indirectDiffuse += vIndirectFront;\n\t#endif\n\t#include <lightmap_fragment>\n\treflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );\n\t#ifdef DOUBLE_SIDED\n\t\treflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;\n\t#else\n\t\treflectedLight.directDiffuse = vLightFront;\n\t#endif\n\treflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n\tvarying vec3 vLightBack;\n\tvarying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <lights_lambert_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t\tmatcapColor = matcapTexelToLinear( matcapColor );\n\t#else\n\t\tvec4 matcapColor = vec4( 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <premultiplied_alpha_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#ifndef FLAT_SHADED\n\t\tvNormal = normalize( transformedNormal );\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define REFLECTIVITY\n\t#define CLEARCOAT\n\t#define TRANSPARENCY\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef TRANSPARENCY\n\tuniform float transparency;\n#endif\n#ifdef REFLECTIVITY\n\tuniform float reflectivity;\n#endif\n#ifdef CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheen;\n#endif\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <bsdfs>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <lights_physical_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_normalmap_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#ifdef TRANSPARENCY\n\t\tdiffuseColor.a *= saturate( 1. - transparency + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) );\n\t#endif\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <uv2_vertex>\n\t#include <color_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",normal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n}",normal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvarying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <premultiplied_alpha_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <color_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <fog_fragment>\n}",shadow_vert:"#include <fog_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\tgl_FragColor = vec4( outgoingLight, diffuseColor.a );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}"},As={common:{diffuse:{value:new E(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new l},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new a(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{
gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new E(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{},shadow:{},shadowBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{},shadow:{},shadowBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{},shadow:{},shadowBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}}},points:{diffuse:{value:new E(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},uvTransform:{value:new l}},sprite:{diffuse:{value:new E(15658734)},opacity:{value:1},center:{value:new a(.5,.5)},rotation:{value:0},map:{value:null},uvTransform:{value:new l}}},Ls={basic:{uniforms:$([As.common,As.specularmap,As.envmap,As.aomap,As.lightmap,As.fog]),vertexShader:Es.meshbasic_vert,fragmentShader:Es.meshbasic_frag},lambert:{uniforms:$([As.common,As.specularmap,As.envmap,As.aomap,As.lightmap,As.emissivemap,As.fog,As.lights,{emissive:{value:new E(0)}}]),vertexShader:Es.meshlambert_vert,fragmentShader:Es.meshlambert_frag},phong:{uniforms:$([As.common,As.specularmap,As.envmap,As.aomap,As.lightmap,As.emissivemap,As.bumpmap,As.normalmap,As.displacementmap,As.gradientmap,As.fog,As.lights,{emissive:{value:new E(0)},specular:{value:new E(1118481)},shininess:{value:30}}]),vertexShader:Es.meshphong_vert,fragmentShader:Es.meshphong_frag},standard:{uniforms:$([As.common,As.envmap,As.aomap,As.lightmap,As.emissivemap,As.bumpmap,As.normalmap,As.displacementmap,As.roughnessmap,As.metalnessmap,As.fog,As.lights,{emissive:{value:new E(0)},roughness:{value:.5},metalness:{value:.5},envMapIntensity:{value:1}}]),vertexShader:Es.meshphysical_vert,fragmentShader:Es.meshphysical_frag},matcap:{uniforms:$([As.common,As.bumpmap,As.normalmap,As.displacementmap,As.fog,{matcap:{value:null}}]),vertexShader:Es.meshmatcap_vert,fragmentShader:Es.meshmatcap_frag},points:{uniforms:$([As.points,As.fog]),vertexShader:Es.points_vert,fragmentShader:Es.points_frag},dashed:{uniforms:$([As.common,As.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Es.linedashed_vert,fragmentShader:Es.linedashed_frag},depth:{uniforms:$([As.common,As.displacementmap]),vertexShader:Es.depth_vert,fragmentShader:Es.depth_frag},normal:{uniforms:$([As.common,As.bumpmap,As.normalmap,As.displacementmap,{opacity:{value:1}}]),vertexShader:Es.normal_vert,fragmentShader:Es.normal_frag},sprite:{uniforms:$([As.sprite,As.fog]),vertexShader:Es.sprite_vert,fragmentShader:Es.sprite_frag},background:{uniforms:{uvTransform:{value:new l},t2D:{value:null}},vertexShader:Es.background_vert,fragmentShader:Es.background_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Es.cube_vert,fragmentShader:Es.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Es.equirect_vert,fragmentShader:Es.equirect_frag},distanceRGBA:{uniforms:$([As.common,As.displacementmap,{referencePosition:{value:new c},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Es.distanceRGBA_vert,fragmentShader:Es.distanceRGBA_frag},shadow:{uniforms:$([As.lights,As.fog,{color:{value:new E(0)},opacity:{value:1}}]),vertexShader:Es.shadow_vert,fragmentShader:Es.shadow_frag}};Ls.physical={uniforms:$([Ls.standard.uniforms,{transparency:{value:0},clearcoat:{value:0},clearcoatRoughness:{value:0},sheen:{value:new E(0)},clearcoatNormalScale:{value:new a(1,1)},clearcoatNormalMap:{value:null}}]),vertexShader:Es.meshphysical_vert,fragmentShader:Es.meshphysical_frag},ht.prototype=Object.create(J.prototype),ht.prototype.constructor=ht,ut.prototype=Object.create(W.prototype),ut.prototype.constructor=ut,Mt.prototype=Object.create(h.prototype),Mt.prototype.constructor=Mt,Mt.prototype.isCubeTexture=!0,Object.defineProperty(Mt.prototype,"images",{get:function(){return this.image},set:function(t){this.image=t}}),St.prototype=Object.create(h.prototype),St.prototype.constructor=St,St.prototype.isDataTexture2DArray=!0,Tt.prototype=Object.create(h.prototype),Tt.prototype.constructor=Tt,Tt.prototype.isDataTexture3D=!0;var Rs=new h,Ps=new St,Cs=new Tt,Os=new Mt,Ds=[],Ns=[],Is=new Float32Array(16),zs=new Float32Array(9),Bs=new Float32Array(4);ae.prototype.updateCache=function(t){var e=this.cache;t instanceof Float32Array&&e.length!==t.length&&(this.cache=new Float32Array(t.length)),Lt(e,t)},oe.prototype.setValue=function(t,e,n){for(var r=this.seq,i=0,a=r.length;i!==a;++i){var o=r[i];o.setValue(t,e[o.id],n)}};var Fs=/([\w\d_]+)(\])?(\[|\.)?/g;le.prototype.setValue=function(t,e,n,r){var i=this.map[e];void 0!==i&&i.setValue(t,n,r)},le.prototype.setOptional=function(t,e,n){var r=e[n];void 0!==r&&this.setValue(t,n,r)},le.upload=function(t,e,n,r){for(var i=0,a=e.length;i!==a;++i){var o=e[i],s=n[o.id];!1!==s.needsUpdate&&o.setValue(t,s.value,r)}},le.seqWithValue=function(t,e){for(var n=[],r=0,i=t.length;r!==i;++r){var a=t[r];a.id in e&&n.push(a)}return n};var Gs=0,Us=0;Oe.prototype=Object.create(C.prototype),Oe.prototype.constructor=Oe,Oe.prototype.isMeshDepthMaterial=!0,Oe.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.depthPacking=t.depthPacking,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this},De.prototype=Object.create(C.prototype),De.prototype.constructor=De,De.prototype.isMeshDistanceMaterial=!0,De.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this},Fe.prototype=Object.assign(Object.create(v.prototype),{constructor:Fe,isGroup:!0}),Ge.prototype=Object.assign(Object.create(nt.prototype),{constructor:Ge,isArrayCamera:!0});var Hs,Vs=new c,js=new c;Object.assign(He.prototype,n.prototype),Object.assign(Ve.prototype,n.prototype),Object.assign(ke.prototype,{isFogExp2:!0,clone:function(){return new ke(this.color,this.density)},toJSON:function(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}),Object.assign(We.prototype,{isFog:!0,clone:function(){return new We(this.color,this.near,this.far)},toJSON:function(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}),Object.defineProperty(qe.prototype,"needsUpdate",{set:function(t){!0===t&&this.version++}}),Object.assign(qe.prototype,{isInterleavedBuffer:!0,onUploadCallback:function(){},setArray:function(t){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");return this.count=void 0!==t?t.length/this.stride:0,this.array=t,this},setDynamic:function(t){return this.dynamic=t,this},copy:function(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.dynamic=t.dynamic,this},copyAt:function(t,e,n){t*=this.stride,n*=e.stride;for(var r=0,i=this.stride;r<i;r++)this.array[t+r]=e.array[n+r];return this},set:function(t,e){return void 0===e&&(e=0),this.array.set(t,e),this},clone:function(){return(new this.constructor).copy(this)},onUpload:function(t){return this.onUploadCallback=t,this}}),Object.defineProperties(Xe.prototype,{count:{get:function(){return this.data.count}},array:{get:function(){return this.data.array}}}),Object.assign(Xe.prototype,{isInterleavedBufferAttribute:!0,setX:function(t,e){return this.data.array[t*this.data.stride+this.offset]=e,this},setY:function(t,e){return this.data.array[t*this.data.stride+this.offset+1]=e,this},setZ:function(t,e){return this.data.array[t*this.data.stride+this.offset+2]=e,this},setW:function(t,e){return this.data.array[t*this.data.stride+this.offset+3]=e,this},getX:function(t){return this.data.array[t*this.data.stride+this.offset]},getY:function(t){return this.data.array[t*this.data.stride+this.offset+1]},getZ:function(t){return this.data.array[t*this.data.stride+this.offset+2]},getW:function(t){return this.data.array[t*this.data.stride+this.offset+3]},setXY:function(t,e,n){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this},setXYZ:function(t,e,n,r){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this},setXYZW:function(t,e,n,r,i){return t=t*this.data.stride+this.offset,this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=i,this}}),Ye.prototype=Object.create(C.prototype),Ye.prototype.constructor=Ye,Ye.prototype.isSpriteMaterial=!0,Ye.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.map=t.map,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this};var ks=new c,Ws=new c,qs=new c,Xs=new a,Ys=new a,Js=new f,Zs=new c,Qs=new c,Ks=new c,$s=new a,tc=new a,ec=new a;Je.prototype=Object.assign(Object.create(v.prototype),{constructor:Je,isSprite:!0,raycast:function(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Js.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&Ws.multiplyScalar(-qs.z);var n,r,i=this.material.rotation;0!==i&&(r=Math.cos(i),n=Math.sin(i));var o=this.center;Ze(Zs.set(-.5,-.5,0),qs,o,Ws,n,r),Ze(Qs.set(.5,-.5,0),qs,o,Ws,n,r),Ze(Ks.set(.5,.5,0),qs,o,Ws,n,r),$s.set(0,0),tc.set(1,0),ec.set(1,1);var s=t.ray.intersectTriangle(Zs,Qs,Ks,!1,ks);if(null!==s||(Ze(Qs.set(-.5,.5,0),qs,o,Ws,n,r),tc.set(0,1),null!==(s=t.ray.intersectTriangle(Zs,Ks,Qs,!1,ks)))){var c=t.ray.origin.distanceTo(ks);c<t.near||c>t.far||e.push({distance:c,point:ks.clone(),uv:T.getUV(ks,Zs,Qs,Ks,$s,tc,ec,new a),face:null,object:this})}},clone:function(){return new this.constructor(this.material).copy(this)},copy:function(t){return v.prototype.copy.call(this,t),void 0!==t.center&&this.center.copy(t.center),this}});var nc=new c,rc=new c;Qe.prototype=Object.assign(Object.create(v.prototype),{constructor:Qe,isLOD:!0,copy:function(t){v.prototype.copy.call(this,t,!1);for(var e=t.levels,n=0,r=e.length;n<r;n++){var i=e[n];this.addLevel(i.object.clone(),i.distance)}return this},addLevel:function(t,e){void 0===e&&(e=0),e=Math.abs(e);for(var n=this.levels,r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,object:t}),this.add(t),this},getObjectForDistance:function(t){for(var e=this.levels,n=1,r=e.length;n<r&&!(t<e[n].distance);n++);return e[n-1].object},raycast:function(t,e){nc.setFromMatrixPosition(this.matrixWorld);var n=t.ray.origin.distanceTo(nc);this.getObjectForDistance(n).raycast(t,e)},update:function(t){var e=this.levels;if(e.length>1){nc.setFromMatrixPosition(t.matrixWorld),rc.setFromMatrixPosition(this.matrixWorld);var n=nc.distanceTo(rc);e[0].object.visible=!0;for(var r=1,i=e.length;r<i&&n>=e[r].distance;r++)e[r-1].object.visible=!1,e[r].object.visible=!0;for(;r<i;r++)e[r].object.visible=!1}},toJSON:function(t){var e=v.prototype.toJSON.call(this,t);e.object.levels=[];for(var n=this.levels,r=0,i=n.length;r<i;r++){var a=n[r];e.object.levels.push({object:a.object.uuid,distance:a.distance})}return e}}),Ke.prototype=Object.assign(Object.create(q.prototype),{constructor:Ke,isSkinnedMesh:!0,bind:function(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.getInverse(e)},pose:function(){this.skeleton.pose()},normalizeSkinWeights:function(){for(var t=new u,e=this.geometry.attributes.skinWeight,n=0,r=e.count;n<r;n++){t.x=e.getX(n),t.y=e.getY(n),t.z=e.getZ(n),t.w=e.getW(n);var i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}},updateMatrixWorld:function(t){q.prototype.updateMatrixWorld.call(this,t),"attached"===this.bindMode?this.bindMatrixInverse.getInverse(this.matrixWorld):"detached"===this.bindMode?this.bindMatrixInverse.getInverse(this.bindMatrix):console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)},clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}});var ic=new f,ac=new f;Object.assign($e.prototype,{calculateInverses:function(){this.boneInverses=[];for(var t=0,e=this.bones.length;t<e;t++){var n=new f;this.bones[t]&&n.getInverse(this.bones[t].matrixWorld),this.boneInverses.push(n)}},pose:function(){var t,e,n;for(e=0,n=this.bones.length;e<n;e++)(t=this.bones[e])&&t.matrixWorld.getInverse(this.boneInverses[e]);for(e=0,n=this.bones.length;e<n;e++)(t=this.bones[e])&&(t.parent&&t.parent.isBone?(t.matrix.getInverse(t.parent.matrixWorld),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))},update:function(){for(var t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture,i=0,a=t.length;i<a;i++){var o=t[i]?t[i].matrixWorld:ac;ic.multiplyMatrices(o,e[i]),ic.toArray(n,16*i)}void 0!==r&&(r.needsUpdate=!0)},clone:function(){return new $e(this.bones,this.boneInverses)},getBoneByName:function(t){for(var e=0,n=this.bones.length;e<n;e++){var r=this.bones[e];if(r.name===t)return r}}}),tn.prototype=Object.assign(Object.create(v.prototype),{constructor:tn,isBone:!0}),en.prototype=Object.create(C.prototype),en.prototype.constructor=en,en.prototype.isLineBasicMaterial=!0,en.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this};var oc=new c,sc=new c,cc=new f,lc=new S,hc=new _;nn.prototype=Object.assign(Object.create(v.prototype),{constructor:nn,isLine:!0,computeLineDistances:function(){var t=this.geometry;if(t.isBufferGeometry)if(null===t.index){for(var e=t.attributes.position,n=[0],r=1,i=e.count;r<i;r++)oc.fromBufferAttribute(e,r-1),sc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=oc.distanceTo(sc);t.addAttribute("lineDistance",new H(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else if(t.isGeometry){var a=t.vertices;for((n=t.lineDistances)[0]=0,r=1,i=a.length;r<i;r++)n[r]=n[r-1],n[r]+=a[r-1].distanceTo(a[r])}return this},raycast:function(t,e){var n=t.linePrecision,r=this.geometry,i=this.matrixWorld;if(null===r.boundingSphere&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(i),hc.radius+=n,!1!==t.ray.intersectsSphere(hc)){cc.getInverse(i),lc.copy(t.ray).applyMatrix4(cc);var a=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,s=new c,l=new c,h=new c,u=new c,p=this&&this.isLineSegments?2:1;if(r.isBufferGeometry){var d=r.index,f=r.attributes.position.array;if(null!==d)for(var m=d.array,g=0,v=m.length-1;g<v;g+=p){var y=m[g],x=m[g+1];s.fromArray(f,3*y),l.fromArray(f,3*x),lc.distanceSqToSegment(s,l,u,h)>o||(u.applyMatrix4(this.matrixWorld),(_=t.ray.origin.distanceTo(u))<t.near||_>t.far||e.push({distance:_,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this}))}else for(g=0,v=f.length/3-1;g<v;g+=p)s.fromArray(f,3*g),l.fromArray(f,3*g+3),lc.distanceSqToSegment(s,l,u,h)>o||(u.applyMatrix4(this.matrixWorld),(_=t.ray.origin.distanceTo(u))<t.near||_>t.far||e.push({distance:_,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this}))}else if(r.isGeometry){var b=r.vertices,w=b.length;for(g=0;g<w-1;g+=p){var _;lc.distanceSqToSegment(b[g],b[g+1],u,h)>o||(u.applyMatrix4(this.matrixWorld),(_=t.ray.origin.distanceTo(u))<t.near||_>t.far||e.push({distance:_,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this}))}}}},clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}});var uc=new c,pc=new c;rn.prototype=Object.assign(Object.create(nn.prototype),{constructor:rn,isLineSegments:!0,computeLineDistances:function(){var t=this.geometry;if(t.isBufferGeometry)if(null===t.index){for(var e=t.attributes.position,n=[],r=0,i=e.count;r<i;r+=2)uc.fromBufferAttribute(e,r),pc.fromBufferAttribute(e,r+1),n[r]=0===r?0:n[r-1],n[r+1]=n[r]+uc.distanceTo(pc);t.addAttribute("lineDistance",new H(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else if(t.isGeometry){var a=t.vertices;for(n=t.lineDistances,r=0,i=a.length;r<i;r+=2)uc.copy(a[r]),pc.copy(a[r+1]),n[r]=0===r?0:n[r-1],n[r+1]=n[r]+uc.distanceTo(pc)}return this}}),an.prototype=Object.assign(Object.create(nn.prototype),{constructor:an,isLineLoop:!0}),on.prototype=Object.create(C.prototype),on.prototype.constructor=on,on.prototype.isPointsMaterial=!0,on.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.map=t.map,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.morphTargets=t.morphTargets,this};var dc=new f,fc=new S,mc=new _,gc=new c;sn.prototype=Object.assign(Object.create(v.prototype),{constructor:sn,isPoints:!0,raycast:function(t,e){var n=this.geometry,r=this.matrixWorld,i=t.params.Points.threshold;if(null===n.boundingSphere&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(r),mc.radius+=i,!1!==t.ray.intersectsSphere(mc)){dc.getInverse(r),fc.copy(t.ray).applyMatrix4(dc);var a=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a;if(n.isBufferGeometry){var s=n.index,c=n.attributes.position.array;if(null!==s)for(var l=s.array,h=0,u=l.length;h<u;h++){var p=l[h];gc.fromArray(c,3*p),cn(gc,p,o,r,t,e,this)}else{h=0;for(var d=c.length/3;h<d;h++)gc.fromArray(c,3*h),cn(gc,h,o,r,t,e,this)}}else{var f=n.vertices;for(h=0,d=f.length;h<d;h++)cn(f[h],h,o,r,t,e,this)}}},updateMorphTargets:function(){var t,e,n,r=this.geometry;if(r.isBufferGeometry){var i=r.morphAttributes,a=Object.keys(i);if(a.length>0){var o=i[a[0]];if(void 0!==o)for(this.morphTargetInfluences=[],this.morphTargetDictionary={},t=0,e=o.length;t<e;t++)n=o[t].name||String(t),this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=t}}else{var s=r.morphTargets;void 0!==s&&s.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}},clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}}),ln.prototype=Object.assign(Object.create(h.prototype),{constructor:ln,isVideoTexture:!0,update:function(){var t=this.image;t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}),hn.prototype=Object.create(h.prototype),hn.prototype.constructor=hn,hn.prototype.isCompressedTexture=!0,un.prototype=Object.create(h.prototype),un.prototype.constructor=un,un.prototype.isCanvasTexture=!0,pn.prototype=Object.create(h.prototype),pn.prototype.constructor=pn,pn.prototype.isDepthTexture=!0,dn.prototype=Object.create(W.prototype),dn.prototype.constructor=dn,fn.prototype=Object.create(J.prototype),fn.prototype.constructor=fn,mn.prototype=Object.create(W.prototype),mn.prototype.constructor=mn,gn.prototype=Object.create(J.prototype),gn.prototype.constructor=gn,vn.prototype=Object.create(W.prototype),vn.prototype.constructor=vn,yn.prototype=Object.create(J.prototype),yn.prototype.constructor=yn,xn.prototype=Object.create(vn.prototype),xn.prototype.constructor=xn,bn.prototype=Object.create(J.prototype),bn.prototype.constructor=bn,wn.prototype=Object.create(vn.prototype),wn.prototype.constructor=wn,_n.prototype=Object.create(J.prototype),_n.prototype.constructor=_n,Mn.prototype=Object.create(vn.prototype),Mn.prototype.constructor=Mn,Sn.prototype=Object.create(J.prototype),Sn.prototype.constructor=Sn,Tn.prototype=Object.create(vn.prototype),Tn.prototype.constructor=Tn,En.prototype=Object.create(J.prototype),En.prototype.constructor=En,An.prototype=Object.create(W.prototype),An.prototype.constructor=An,An.prototype.toJSON=function(){var t=W.prototype.toJSON.call(this);return t.path=this.parameters.path.toJSON(),t},Ln.prototype=Object.create(J.prototype),Ln.prototype.constructor=Ln,Rn.prototype=Object.create(W.prototype),Rn.prototype.constructor=Rn,Pn.prototype=Object.create(J.prototype),Pn.prototype.constructor=Pn,Cn.prototype=Object.create(W.prototype),Cn.prototype.constructor=Cn;var vc=function(t,e,n){n=n||2;var r,i,a,o,s,c,l,h=e&&e.length,u=h?e[0]*n:t.length,p=On(t,0,u,n,!0),d=[];if(!p||p.next===p.prev)return d;if(h&&(p=function(t,e,n,r){var i,a,o,s,c,l=[];for(i=0,a=e.length;i<a;i++)o=e[i]*r,s=i<a-1?e[i+1]*r:t.length,(c=On(t,o,s,r,!1))===c.next&&(c.steiner=!0),l.push(Vn(c));for(l.sort(Gn),i=0;i<l.length;i++)Un(l[i],n),n=Dn(n,n.next);return n}(t,e,p,n)),t.length>80*n){r=a=t[0],i=o=t[1];for(var f=n;f<u;f+=n)(s=t[f])<r&&(r=s),(c=t[f+1])<i&&(i=c),s>a&&(a=s),c>o&&(o=c);l=0!==(l=Math.max(a-r,o-i))?1/l:0}return Nn(p,d,n,r,i,l),d},yc={area:function(t){for(var e=t.length,n=0,r=e-1,i=0;i<e;r=i++)n+=t[r].x*t[i].y-t[i].x*t[r].y;return.5*n},isClockWise:function(t){return yc.area(t)<0},triangulateShape:function(t,e){var n=[],r=[],i=[];$n(t),tr(n,t);var a=t.length;e.forEach($n);for(var o=0;o<e.length;o++)r.push(a),a+=e[o].length,tr(n,e[o]);var s=vc(n,r);for(o=0;o<s.length;o+=3)i.push(s.slice(o,o+3));return i}};er.prototype=Object.create(J.prototype),er.prototype.constructor=er,er.prototype.toJSON=function(){var t=J.prototype.toJSON.call(this);return rr(this.parameters.shapes,this.parameters.options,t)},nr.prototype=Object.create(W.prototype),nr.prototype.constructor=nr,nr.prototype.toJSON=function(){var t=W.prototype.toJSON.call(this);return rr(this.parameters.shapes,this.parameters.options,t)};var xc={generateTopUV:function(t,e,n,r,i){var o=e[3*n],s=e[3*n+1],c=e[3*r],l=e[3*r+1],h=e[3*i],u=e[3*i+1];return[new a(o,s),new a(c,l),new a(h,u)]},generateSideWallUV:function(t,e,n,r,i,o){var s=e[3*n],c=e[3*n+1],l=e[3*n+2],h=e[3*r],u=e[3*r+1],p=e[3*r+2],d=e[3*i],f=e[3*i+1],m=e[3*i+2],g=e[3*o],v=e[3*o+1],y=e[3*o+2];return Math.abs(c-u)<.01?[new a(s,1-l),new a(h,1-p),new a(d,1-m),new a(g,1-y)]:[new a(c,1-l),new a(u,1-p),new a(f,1-m),new a(v,1-y)]}};ir.prototype=Object.create(J.prototype),ir.prototype.constructor=ir,ar.prototype=Object.create(nr.prototype),ar.prototype.constructor=ar,or.prototype=Object.create(J.prototype),or.prototype.constructor=or,sr.prototype=Object.create(W.prototype),sr.prototype.constructor=sr,cr.prototype=Object.create(J.prototype),cr.prototype.constructor=cr,lr.prototype=Object.create(W.prototype),lr.prototype.constructor=lr,hr.prototype=Object.create(J.prototype),hr.prototype.constructor=hr,ur.prototype=Object.create(W.prototype),ur.prototype.constructor=ur,pr.prototype=Object.create(J.prototype),pr.prototype.constructor=pr,pr.prototype.toJSON=function(){var t=J.prototype.toJSON.call(this);return fr(this.parameters.shapes,t)},dr.prototype=Object.create(W.prototype),dr.prototype.constructor=dr,dr.prototype.toJSON=function(){var t=W.prototype.toJSON.call(this);return fr(this.parameters.shapes,t)},mr.prototype=Object.create(W.prototype),mr.prototype.constructor=mr,gr.prototype=Object.create(J.prototype),gr.prototype.constructor=gr,vr.prototype=Object.create(W.prototype),vr.prototype.constructor=vr,yr.prototype=Object.create(gr.prototype),yr.prototype.constructor=yr,xr.prototype=Object.create(vr.prototype),xr.prototype.constructor=xr,br.prototype=Object.create(J.prototype),br.prototype.constructor=br,wr.prototype=Object.create(W.prototype),wr.prototype.constructor=wr;var bc=Object.freeze({WireframeGeometry:dn,ParametricGeometry:fn,ParametricBufferGeometry:mn,TetrahedronGeometry:yn,TetrahedronBufferGeometry:xn,OctahedronGeometry:bn,OctahedronBufferGeometry:wn,IcosahedronGeometry:_n,IcosahedronBufferGeometry:Mn,DodecahedronGeometry:Sn,DodecahedronBufferGeometry:Tn,PolyhedronGeometry:gn,PolyhedronBufferGeometry:vn,TubeGeometry:En,TubeBufferGeometry:An,TorusKnotGeometry:Ln,TorusKnotBufferGeometry:Rn,TorusGeometry:Pn,TorusBufferGeometry:Cn,TextGeometry:ir,TextBufferGeometry:ar,SphereGeometry:or,SphereBufferGeometry:sr,RingGeometry:cr,RingBufferGeometry:lr,PlaneGeometry:ht,PlaneBufferGeometry:ut,LatheGeometry:hr,LatheBufferGeometry:ur,ShapeGeometry:pr,ShapeBufferGeometry:dr,ExtrudeGeometry:er,ExtrudeBufferGeometry:nr,EdgesGeometry:mr,ConeGeometry:yr,ConeBufferGeometry:xr,CylinderGeometry:gr,CylinderBufferGeometry:vr,CircleGeometry:br,CircleBufferGeometry:wr,BoxGeometry:Z,BoxBufferGeometry:Q});_r.prototype=Object.create(C.prototype),_r.prototype.constructor=_r,_r.prototype.isShadowMaterial=!0,_r.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this},Mr.prototype=Object.create(tt.prototype),Mr.prototype.constructor=Mr,Mr.prototype.isRawShaderMaterial=!0,Sr.prototype=Object.create(C.prototype),Sr.prototype.constructor=Sr,Sr.prototype.isMeshStandardMaterial=!0,Sr.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this},Tr.prototype=Object.create(Sr.prototype),Tr.prototype.constructor=Tr,Tr.prototype.isMeshPhysicalMaterial=!0,Tr.prototype.copy=function(t){return Sr.prototype.copy.call(this,t),this.defines={STANDARD:"",PHYSICAL:""},this.reflectivity=t.reflectivity,this.clearcoat=t.clearcoat,this.clearcoatRoughness=t.clearcoatRoughness,t.sheen?this.sheen=(this.sheen||new E).copy(t.sheen):this.sheen=null,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.transparency=t.transparency,this},Er.prototype=Object.create(C.prototype),Er.prototype.constructor=Er,Er.prototype.isMeshPhongMaterial=!0,Er.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this},Ar.prototype=Object.create(Er.prototype),Ar.prototype.constructor=Ar,Ar.prototype.isMeshToonMaterial=!0,Ar.prototype.copy=function(t){return Er.prototype.copy.call(this,t),this.gradientMap=t.gradientMap,this},Lr.prototype=Object.create(C.prototype),Lr.prototype.constructor=Lr,Lr.prototype.isMeshNormalMaterial=!0,Lr.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this},Rr.prototype=Object.create(C.prototype),Rr.prototype.constructor=Rr,Rr.prototype.isMeshLambertMaterial=!0,Rr.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this},Pr.prototype=Object.create(C.prototype),Pr.prototype.constructor=Pr,Pr.prototype.isMeshMatcapMaterial=!0,Pr.prototype.copy=function(t){return C.prototype.copy.call(this,t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.skinning=t.skinning,this.morphTargets=t.morphTargets,this.morphNormals=t.morphNormals,this},Cr.prototype=Object.create(en.prototype),Cr.prototype.constructor=Cr,Cr.prototype.isLineDashedMaterial=!0,Cr.prototype.copy=function(t){return en.prototype.copy.call(this,t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this};var wc=Object.freeze({ShadowMaterial:_r,SpriteMaterial:Ye,RawShaderMaterial:Mr,ShaderMaterial:tt,PointsMaterial:on,MeshPhysicalMaterial:Tr,MeshStandardMaterial:Sr,MeshPhongMaterial:Er,MeshToonMaterial:Ar,MeshNormalMaterial:Lr,MeshLambertMaterial:Rr,MeshDepthMaterial:Oe,MeshDistanceMaterial:De,MeshBasicMaterial:O,MeshMatcapMaterial:Pr,LineDashedMaterial:Cr,LineBasicMaterial:en,Material:C}),_c={arraySlice:function(t,e,n){return _c.isTypedArray(t)?new t.constructor(t.subarray(e,void 0!==n?n:t.length)):t.slice(e,n)},convertArray:function(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)},isTypedArray:function(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)},getKeyframeOrder:function(t){for(var e=t.length,n=new Array(e),r=0;r!==e;++r)n[r]=r;return n.sort(function(e,n){return t[e]-t[n]}),n},sortedArray:function(t,e,n){
for(var r=t.length,i=new t.constructor(r),a=0,o=0;o!==r;++a)for(var s=n[a]*e,c=0;c!==e;++c)i[o++]=t[s+c];return i},flattenJSON:function(t,e,n,r){for(var i=1,a=t[0];void 0!==a&&void 0===a[r];)a=t[i++];if(void 0!==a){var o=a[r];if(void 0!==o)if(Array.isArray(o))do{void 0!==(o=a[r])&&(e.push(a.time),n.push.apply(n,o)),a=t[i++]}while(void 0!==a);else if(void 0!==o.toArray)do{void 0!==(o=a[r])&&(e.push(a.time),o.toArray(n,n.length)),a=t[i++]}while(void 0!==a);else do{void 0!==(o=a[r])&&(e.push(a.time),n.push(o)),a=t[i++]}while(void 0!==a)}}};Object.assign(Or.prototype,{evaluate:function(t){var e=this.parameterPositions,n=this._cachedIndex,r=e[n],i=e[n-1];t:{e:{var a;n:{r:if(!(t<r)){for(var o=n+2;;){if(void 0===r){if(t<i)break r;return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,t,i)}if(n===o)break;if(i=r,t<(r=e[++n]))break e}a=e.length;break n}if(t>=i)break t;var s=e[1];for(t<s&&(n=2,i=s),o=n-2;;){if(void 0===i)return this._cachedIndex=0,this.beforeStart_(0,t,r);if(n===o)break;if(r=i,t>=(i=e[--n-1]))break e}a=n,n=0}for(;n<a;){var c=n+a>>>1;t<e[c]?a=c:n=c+1}if(r=e[n],void 0===(i=e[n-1]))return this._cachedIndex=0,this.beforeStart_(0,t,r);if(void 0===r)return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,i,t)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,t,r)},settings:null,DefaultSettings_:{},getSettings_:function(){return this.settings||this.DefaultSettings_},copySampleValue_:function(t){for(var e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=t*r,a=0;a!==r;++a)e[a]=n[i+a];return e},interpolate_:function(){throw new Error("call to abstract method")},intervalChanged_:function(){}}),Object.assign(Or.prototype,{beforeStart_:Or.prototype.copySampleValue_,afterEnd_:Or.prototype.copySampleValue_}),Dr.prototype=Object.assign(Object.create(Or.prototype),{constructor:Dr,DefaultSettings_:{endingStart:2400,endingEnd:2400},intervalChanged_:function(t,e,n){var r=this.parameterPositions,i=t-2,a=t+1,o=r[i],s=r[a];if(void 0===o)switch(this.getSettings_().endingStart){case 2401:i=t,o=2*e-n;break;case 2402:o=e+r[i=r.length-2]-r[i+1];break;default:i=t,o=n}if(void 0===s)switch(this.getSettings_().endingEnd){case 2401:a=t,s=2*n-e;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=t-1,s=e}var c=.5*(n-e),l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l},interpolate_:function(t,e,n,r){for(var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=t*o,c=s-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(r-e),f=d*d,m=f*d,g=-u*m+2*u*f-u*d,v=(1+u)*m+(-1.5-2*u)*f+(-.5+u)*d+1,y=(-1-p)*m+(1.5+p)*f+.5*d,x=p*m-p*f,b=0;b!==o;++b)i[b]=g*a[l+b]+v*a[c+b]+y*a[s+b]+x*a[h+b];return i}}),Nr.prototype=Object.assign(Object.create(Or.prototype),{constructor:Nr,interpolate_:function(t,e,n,r){for(var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=t*o,c=s-o,l=(n-e)/(r-e),h=1-l,u=0;u!==o;++u)i[u]=a[c+u]*h+a[s+u]*l;return i}}),Ir.prototype=Object.assign(Object.create(Or.prototype),{constructor:Ir,interpolate_:function(t){return this.copySampleValue_(t-1)}}),Object.assign(zr,{toJSON:function(t){var e,n=t.constructor;if(void 0!==n.toJSON)e=n.toJSON(t);else{e={name:t.name,times:_c.convertArray(t.times,Array),values:_c.convertArray(t.values,Array)};var r=t.getInterpolation();r!==t.DefaultInterpolation&&(e.interpolation=r)}return e.type=t.ValueTypeName,e}}),Object.assign(zr.prototype,{constructor:zr,TimeBufferType:Float32Array,ValueBufferType:Float32Array,DefaultInterpolation:2301,InterpolantFactoryMethodDiscrete:function(t){return new Ir(this.times,this.values,this.getValueSize(),t)},InterpolantFactoryMethodLinear:function(t){return new Nr(this.times,this.values,this.getValueSize(),t)},InterpolantFactoryMethodSmooth:function(t){return new Dr(this.times,this.values,this.getValueSize(),t)},setInterpolation:function(t){var e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){var n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this},getInterpolation:function(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}},getValueSize:function(){return this.values.length/this.times.length},shift:function(t){if(0!==t)for(var e=this.times,n=0,r=e.length;n!==r;++n)e[n]+=t;return this},scale:function(t){if(1!==t)for(var e=this.times,n=0,r=e.length;n!==r;++n)e[n]*=t;return this},trim:function(t,e){for(var n=this.times,r=n.length,i=0,a=r-1;i!==r&&n[i]<t;)++i;for(;-1!==a&&n[a]>e;)--a;if(++a,0!==i||a!==r){i>=a&&(i=(a=Math.max(a,1))-1);var o=this.getValueSize();this.times=_c.arraySlice(n,i,a),this.values=_c.arraySlice(this.values,i*o,a*o)}return this},validate:function(){var t=!0,e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);var n=this.times,r=this.values,i=n.length;0===i&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);for(var a=null,o=0;o!==i;o++){var s=n[o];if("number"==typeof s&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,s),t=!1;break}if(null!==a&&a>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,s,a),t=!1;break}a=s}if(void 0!==r&&_c.isTypedArray(r)){o=0;for(var c=r.length;o!==c;++o){var l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t},optimize:function(){for(var t=this.times,e=this.values,n=this.getValueSize(),r=2302===this.getInterpolation(),i=1,a=t.length-1,o=1;o<a;++o){var s=!1,c=t[o];if(c!==t[o+1]&&(1!==o||c!==c[0]))if(r)s=!0;else for(var l=o*n,h=l-n,u=l+n,p=0;p!==n;++p){var d=e[l+p];if(d!==e[h+p]||d!==e[u+p]){s=!0;break}}if(s){if(o!==i){t[i]=t[o];var f=o*n,m=i*n;for(p=0;p!==n;++p)e[m+p]=e[f+p]}++i}}if(a>0){for(t[i]=t[a],f=a*n,m=i*n,p=0;p!==n;++p)e[m+p]=e[f+p];++i}return i!==t.length&&(this.times=_c.arraySlice(t,0,i),this.values=_c.arraySlice(e,0,i*n)),this},clone:function(){var t=_c.arraySlice(this.times,0),e=_c.arraySlice(this.values,0),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}),Br.prototype=Object.assign(Object.create(zr.prototype),{constructor:Br,ValueTypeName:"bool",ValueBufferType:Array,DefaultInterpolation:2300,InterpolantFactoryMethodLinear:void 0,InterpolantFactoryMethodSmooth:void 0}),Fr.prototype=Object.assign(Object.create(zr.prototype),{constructor:Fr,ValueTypeName:"color"}),Gr.prototype=Object.assign(Object.create(zr.prototype),{constructor:Gr,ValueTypeName:"number"}),Ur.prototype=Object.assign(Object.create(Or.prototype),{constructor:Ur,interpolate_:function(t,e,n,r){for(var i=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=t*s,l=(n-e)/(r-e),h=c+s;c!==h;c+=4)o.slerpFlat(i,0,a,c-s,a,c,l);return i}}),Hr.prototype=Object.assign(Object.create(zr.prototype),{constructor:Hr,ValueTypeName:"quaternion",DefaultInterpolation:2301,InterpolantFactoryMethodLinear:function(t){return new Ur(this.times,this.values,this.getValueSize(),t)},InterpolantFactoryMethodSmooth:void 0}),Vr.prototype=Object.assign(Object.create(zr.prototype),{constructor:Vr,ValueTypeName:"string",ValueBufferType:Array,DefaultInterpolation:2300,InterpolantFactoryMethodLinear:void 0,InterpolantFactoryMethodSmooth:void 0}),jr.prototype=Object.assign(Object.create(zr.prototype),{constructor:jr,ValueTypeName:"vector"}),Object.assign(kr,{parse:function(t){for(var e=[],n=t.tracks,r=1/(t.fps||1),i=0,a=n.length;i!==a;++i)e.push(Wr(n[i]).scale(r));return new kr(t.name,t.duration,e)},toJSON:function(t){for(var e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid},i=0,a=n.length;i!==a;++i)e.push(zr.toJSON(n[i]));return r},CreateFromMorphTargetSequence:function(t,e,n,r){for(var i=e.length,a=[],o=0;o<i;o++){var s=[],c=[];s.push((o+i-1)%i,o,(o+1)%i),c.push(0,1,0);var l=_c.getKeyframeOrder(s);s=_c.sortedArray(s,1,l),c=_c.sortedArray(c,1,l),r||0!==s[0]||(s.push(i),c.push(c[0])),a.push(new Gr(".morphTargetInfluences["+e[o].name+"]",s,c).scale(1/n))}return new kr(t,-1,a)},findByName:function(t,e){var n=t;if(!Array.isArray(t)){var r=t;n=r.geometry&&r.geometry.animations||r.animations}for(var i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null},CreateClipsFromMorphTargetSequences:function(t,e,n){for(var r={},i=0,a=t.length;i<a;i++){var o=t[i],s=o.name.match(/^([\w-]*?)([\d]+)$/);if(s&&s.length>1){var c=r[h=s[1]];c||(r[h]=c=[]),c.push(o)}}var l=[];for(var h in r)l.push(kr.CreateFromMorphTargetSequence(h,r[h],e,n));return l},parseAnimation:function(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;for(var n=function(t,e,n,r,i){if(0!==n.length){var a=[],o=[];_c.flattenJSON(n,a,o,r),0!==a.length&&i.push(new t(e,a,o))}},r=[],i=t.name||"default",a=t.length||-1,o=t.fps||30,s=t.hierarchy||[],c=0;c<s.length;c++){var l=s[c].keys;if(l&&0!==l.length)if(l[0].morphTargets){for(var h={},u=0;u<l.length;u++)if(l[u].morphTargets)for(var p=0;p<l[u].morphTargets.length;p++)h[l[u].morphTargets[p]]=-1;for(var d in h){var f=[],m=[];for(p=0;p!==l[u].morphTargets.length;++p){var g=l[u];f.push(g.time),m.push(g.morphTarget===d?1:0)}r.push(new Gr(".morphTargetInfluence["+d+"]",f,m))}a=h.length*(o||1)}else{var v=".bones["+e[c].name+"]";n(jr,v+".position",l,"pos",r),n(Hr,v+".quaternion",l,"rot",r),n(jr,v+".scale",l,"scl",r)}}return 0===r.length?null:new kr(i,a,r)}}),Object.assign(kr.prototype,{resetDuration:function(){for(var t=0,e=0,n=this.tracks.length;e!==n;++e){var r=this.tracks[e];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this},trim:function(){for(var t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this},validate:function(){for(var t=!0,e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t},optimize:function(){for(var t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this},clone:function(){for(var t=[],e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new kr(this.name,this.duration,t)}});var Mc={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Sc=new qr;Object.assign(Xr.prototype,{load:function(){},parse:function(){},setCrossOrigin:function(t){return this.crossOrigin=t,this},setPath:function(t){return this.path=t,this},setResourcePath:function(t){return this.resourcePath=t,this}}),Xr.Handlers={handlers:[],add:function(t,e){this.handlers.push(t,e)},get:function(t){for(var e=this.handlers,n=0,r=e.length;n<r;n+=2){var i=e[n],a=e[n+1];if(i.test(t))return a}return null}};var Tc={};Yr.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Yr,load:function(t,e,n,r){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);var i=this,a=Mc.get(t);if(void 0!==a)return i.manager.itemStart(t),setTimeout(function(){e&&e(a),i.manager.itemEnd(t)},0),a;if(void 0===Tc[t]){var o,c=t.match(/^data:(.*?)(;base64)?,(.*)$/);if(c){var l=c[1],h=!!c[2],u=c[3];u=decodeURIComponent(u),h&&(o=u,u=Object(M.atob)(o));try{var p,d=(this.responseType||"").toLowerCase();switch(d){case"arraybuffer":case"blob":for(var f=new Uint8Array(u.length),m=0;m<u.length;m++)f[m]=u.charCodeAt(m);p="blob"===d?new Blob([f.buffer],{type:l}):f.buffer;break;case"document":p=(new DOMParser).parseFromString(u,l);break;case"json":p=JSON.parse(u);break;default:p=u}setTimeout(function(){e&&e(p),i.manager.itemEnd(t)},0)}catch(e){setTimeout(function(){r&&r(e),i.manager.itemError(t),i.manager.itemEnd(t)},0)}}else{Tc[t]=[],Tc[t].push({onLoad:e,onProgress:n,onError:r});var g=new s;for(var v in g.open("GET",t,!0),g.addEventListener("load",function(e){var n=this.response;Mc.add(t,n);var r=Tc[t];if(delete Tc[t],200===this.status||0===this.status){0===this.status&&console.warn("THREE.FileLoader: HTTP Status 0 received.");for(var a=0,o=r.length;a<o;a++)(s=r[a]).onLoad&&s.onLoad(n);i.manager.itemEnd(t)}else{for(a=0,o=r.length;a<o;a++){var s;(s=r[a]).onError&&s.onError(e)}i.manager.itemError(t),i.manager.itemEnd(t)}},!1),g.addEventListener("progress",function(e){for(var n=Tc[t],r=0,i=n.length;r<i;r++){var a=n[r];a.onProgress&&a.onProgress(e)}},!1),g.addEventListener("error",function(e){var n=Tc[t];delete Tc[t];for(var r=0,a=n.length;r<a;r++){var o=n[r];o.onError&&o.onError(e)}i.manager.itemError(t),i.manager.itemEnd(t)},!1),g.addEventListener("abort",function(e){var n=Tc[t];delete Tc[t];for(var r=0,a=n.length;r<a;r++){var o=n[r];o.onError&&o.onError(e)}i.manager.itemError(t),i.manager.itemEnd(t)},!1),void 0!==this.responseType&&(g.responseType=this.responseType),void 0!==this.withCredentials&&(g.withCredentials=this.withCredentials),g.overrideMimeType&&g.overrideMimeType(void 0!==this.mimeType?this.mimeType:"text/plain"),this.requestHeader)g.setRequestHeader(v,this.requestHeader[v]);g.send(null)}return i.manager.itemStart(t),g}Tc[t].push({onLoad:e,onProgress:n,onError:r})},setResponseType:function(t){return this.responseType=t,this},setWithCredentials:function(t){return this.withCredentials=t,this},setMimeType:function(t){return this.mimeType=t,this},setRequestHeader:function(t){return this.requestHeader=t,this}}),Jr.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Jr,load:function(t,e,n,r){var i=this,a=new Yr(i.manager);a.setPath(i.path),a.load(t,function(t){e(i.parse(JSON.parse(t)))},n,r)},parse:function(t){for(var e=[],n=0;n<t.length;n++){var r=kr.parse(t[n]);e.push(r)}return e}}),Zr.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Zr,load:function(t,e,n,r){var i=this,a=[],o=new hn;o.image=a;var s=new Yr(this.manager);if(s.setPath(this.path),s.setResponseType("arraybuffer"),Array.isArray(t))for(var c=0,l=0,h=t.length;l<h;++l)!function(l){s.load(t[l],function(t){var n=i._parser(t,!0);a[l]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},6==(c+=1)&&(1===n.mipmapCount&&(o.minFilter=1006),o.format=n.format,o.needsUpdate=!0,e&&e(o))},n,r)}(l);else s.load(t,function(t){var n=i._parser(t,!0);if(n.isCubemap)for(var r=n.mipmaps.length/n.mipmapCount,s=0;s<r;s++){a[s]={mipmaps:[]};for(var c=0;c<n.mipmapCount;c++)a[s].mipmaps.push(n.mipmaps[s*n.mipmapCount+c]),a[s].format=n.format,a[s].width=n.width,a[s].height=n.height}else o.image.width=n.width,o.image.height=n.height,o.mipmaps=n.mipmaps;1===n.mipmapCount&&(o.minFilter=1006),o.format=n.format,o.needsUpdate=!0,e&&e(o)},n,r);return o}}),Qr.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Qr,load:function(t,e,n,r){var i=this,a=new at,o=new Yr(this.manager);return o.setResponseType("arraybuffer"),o.setPath(this.path),o.load(t,function(t){var n=i._parser(t);n&&(void 0!==n.image?a.image=n.image:void 0!==n.data&&(a.image.width=n.width,a.image.height=n.height,a.image.data=n.data),a.wrapS=void 0!==n.wrapS?n.wrapS:1001,a.wrapT=void 0!==n.wrapT?n.wrapT:1001,a.magFilter=void 0!==n.magFilter?n.magFilter:1006,a.minFilter=void 0!==n.minFilter?n.minFilter:1008,a.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.format&&(a.format=n.format),void 0!==n.type&&(a.type=n.type),void 0!==n.mipmaps&&(a.mipmaps=n.mipmaps),1===n.mipmapCount&&(a.minFilter=1006),a.needsUpdate=!0,e&&e(a,n))},n,r),a}}),Kr.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Kr,load:function(t,e,n,i){function a(){l.removeEventListener("load",a,!1),l.removeEventListener("error",o,!1),Mc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function o(e){l.removeEventListener("load",a,!1),l.removeEventListener("error",o,!1),i&&i(e),s.manager.itemError(t),s.manager.itemEnd(t)}void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);var s=this,c=Mc.get(t);if(void 0!==c)return s.manager.itemStart(t),setTimeout(function(){e&&e(c),s.manager.itemEnd(t)},0),c;var l=r.createElementNS("http://www.w3.org/1999/xhtml","img");return l.addEventListener("load",a,!1),l.addEventListener("error",o,!1),"data:"!==t.substr(0,5)&&void 0!==this.crossOrigin&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(t),l.src=t,l}}),$r.prototype=Object.assign(Object.create(Xr.prototype),{constructor:$r,load:function(t,e,n,r){var i=new Mt,a=new Kr(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);for(var o=0,s=0;s<t.length;++s)!function(n){a.load(t[n],function(t){i.images[n]=t,6==++o&&(i.needsUpdate=!0,e&&e(i))},void 0,r)}(s);return i}}),ti.prototype=Object.assign(Object.create(Xr.prototype),{constructor:ti,load:function(t,e,n,r){var i=new h,a=new Kr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(n){i.image=n;var r=t.search(/\.jpe?g($|\?)/i)>0||0===t.search(/^data\:image\/jpeg/);i.format=r?1022:1023,i.needsUpdate=!0,void 0!==e&&e(i)},n,r),i}}),Object.assign(ei.prototype,{getPoint:function(){return console.warn("THREE.Curve: .getPoint() not implemented."),null},getPointAt:function(t,e){var n=this.getUtoTmapping(t);return this.getPoint(n,e)},getPoints:function(t){void 0===t&&(t=5);for(var e=[],n=0;n<=t;n++)e.push(this.getPoint(n/t));return e},getSpacedPoints:function(t){void 0===t&&(t=5);for(var e=[],n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e},getLength:function(){var t=this.getLengths();return t[t.length-1]},getLengths:function(t){if(void 0===t&&(t=this.arcLengthDivisions),this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;var e,n,r=[],i=this.getPoint(0),a=0;for(r.push(0),n=1;n<=t;n++)a+=(e=this.getPoint(n/t)).distanceTo(i),r.push(a),i=e;return this.cacheArcLengths=r,r},updateArcLengths:function(){this.needsUpdate=!0,this.getLengths()},getUtoTmapping:function(t,e){var n,r=this.getLengths(),i=0,a=r.length;n=e||t*r[a-1];for(var o,s=0,c=a-1;s<=c;)if((o=r[i=Math.floor(s+(c-s)/2)]-n)<0)s=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(r[i=c]===n)return i/(a-1);var l=r[i];return(i+(n-l)/(r[i+1]-l))/(a-1)},getTangent:function(t){var e=t-1e-4,n=t+1e-4;e<0&&(e=0),n>1&&(n=1);var r=this.getPoint(e);return this.getPoint(n).clone().sub(r).normalize()},getTangentAt:function(t){var e=this.getUtoTmapping(t);return this.getTangent(e)},computeFrenetFrames:function(e,n){var r,i,a,o=new c,s=[],l=[],h=[],u=new c,p=new f;for(r=0;r<=e;r++)i=r/e,s[r]=this.getTangentAt(i),s[r].normalize();l[0]=new c,h[0]=new c;var d=Number.MAX_VALUE,m=Math.abs(s[0].x),g=Math.abs(s[0].y),v=Math.abs(s[0].z);for(m<=d&&(d=m,o.set(1,0,0)),g<=d&&(d=g,o.set(0,1,0)),v<=d&&o.set(0,0,1),u.crossVectors(s[0],o).normalize(),l[0].crossVectors(s[0],u),h[0].crossVectors(s[0],l[0]),r=1;r<=e;r++)l[r]=l[r-1].clone(),h[r]=h[r-1].clone(),u.crossVectors(s[r-1],s[r]),u.length()>Number.EPSILON&&(u.normalize(),a=Math.acos(t.clamp(s[r-1].dot(s[r]),-1,1)),l[r].applyMatrix4(p.makeRotationAxis(u,a))),h[r].crossVectors(s[r],l[r]);if(!0===n)for(a=Math.acos(t.clamp(l[0].dot(l[e]),-1,1)),a/=e,s[0].dot(u.crossVectors(l[0],l[e]))>0&&(a=-a),r=1;r<=e;r++)l[r].applyMatrix4(p.makeRotationAxis(s[r],a*r)),h[r].crossVectors(s[r],l[r]);return{tangents:s,normals:l,binormals:h}},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.arcLengthDivisions=t.arcLengthDivisions,this},toJSON:function(){var t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t},fromJSON:function(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}),ni.prototype=Object.create(ei.prototype),ni.prototype.constructor=ni,ni.prototype.isEllipseCurve=!0,ni.prototype.getPoint=function(t,e){for(var n=e||new a,r=2*Math.PI,i=this.aEndAngle-this.aStartAngle,o=Math.abs(i)<Number.EPSILON;i<0;)i+=r;for(;i>r;)i-=r;i<Number.EPSILON&&(i=o?0:r),!0!==this.aClockwise||o||(i===r?i=-r:i-=r);var s=this.aStartAngle+t*i,c=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(0!==this.aRotation){var h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)},ni.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this},ni.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t},ni.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this},ri.prototype=Object.create(ni.prototype),ri.prototype.constructor=ri,ri.prototype.isArcCurve=!0;var Ec=new c,Ac=new ii,Lc=new ii,Rc=new ii;ai.prototype=Object.create(ei.prototype),ai.prototype.constructor=ai,ai.prototype.isCatmullRomCurve3=!0,ai.prototype.getPoint=function(t,e){var n,r,i,a,o=e||new c,s=this.points,l=s.length,h=(l-(this.closed?0:1))*t,u=Math.floor(h),p=h-u;if(this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l)+1)*l:0===p&&u===l-1&&(u=l-2,p=1),this.closed||u>0?n=s[(u-1)%l]:(Ec.subVectors(s[0],s[1]).add(s[0]),n=Ec),r=s[u%l],i=s[(u+1)%l],this.closed||u+2<l?a=s[(u+2)%l]:(Ec.subVectors(s[l-1],s[l-2]).add(s[l-1]),a=Ec),"centripetal"===this.curveType||"chordal"===this.curveType){var d="chordal"===this.curveType?.5:.25,f=Math.pow(n.distanceToSquared(r),d),m=Math.pow(r.distanceToSquared(i),d),g=Math.pow(i.distanceToSquared(a),d);m<1e-4&&(m=1),f<1e-4&&(f=m),g<1e-4&&(g=m),Ac.initNonuniformCatmullRom(n.x,r.x,i.x,a.x,f,m,g),Lc.initNonuniformCatmullRom(n.y,r.y,i.y,a.y,f,m,g),Rc.initNonuniformCatmullRom(n.z,r.z,i.z,a.z,f,m,g)}else"catmullrom"===this.curveType&&(Ac.initCatmullRom(n.x,r.x,i.x,a.x,this.tension),Lc.initCatmullRom(n.y,r.y,i.y,a.y,this.tension),Rc.initCatmullRom(n.z,r.z,i.z,a.z,this.tension));return o.set(Ac.calc(p),Lc.calc(p),Rc.calc(p)),o},ai.prototype.copy=function(t){ei.prototype.copy.call(this,t),this.points=[];for(var e=0,n=t.points.length;e<n;e++){var r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this},ai.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);t.points=[];for(var e=0,n=this.points.length;e<n;e++){var r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t},ai.prototype.fromJSON=function(t){ei.prototype.fromJSON.call(this,t),this.points=[];for(var e=0,n=t.points.length;e<n;e++){var r=t.points[e];this.points.push((new c).fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this},li.prototype=Object.create(ei.prototype),li.prototype.constructor=li,li.prototype.isCubicBezierCurve=!0,li.prototype.getPoint=function(t,e){var n=e||new a,r=this.v0,i=this.v1,o=this.v2,s=this.v3;return n.set(ci(t,r.x,i.x,o.x,s.x),ci(t,r.y,i.y,o.y,s.y)),n},li.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this},li.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t},li.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this},hi.prototype=Object.create(ei.prototype),hi.prototype.constructor=hi,hi.prototype.isCubicBezierCurve3=!0,hi.prototype.getPoint=function(t,e){var n=e||new c,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ci(t,r.x,i.x,a.x,o.x),ci(t,r.y,i.y,a.y,o.y),ci(t,r.z,i.z,a.z,o.z)),n},hi.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this},hi.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t},hi.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this},ui.prototype=Object.create(ei.prototype),ui.prototype.constructor=ui,ui.prototype.isLineCurve=!0,ui.prototype.getPoint=function(t,e){var n=e||new a;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n},ui.prototype.getPointAt=function(t,e){return this.getPoint(t,e)},ui.prototype.getTangent=function(){return this.v2.clone().sub(this.v1).normalize()},ui.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v1.copy(t.v1),this.v2.copy(t.v2),this},ui.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t},ui.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this},pi.prototype=Object.create(ei.prototype),pi.prototype.constructor=pi,pi.prototype.isLineCurve3=!0,pi.prototype.getPoint=function(t,e){var n=e||new c;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n},pi.prototype.getPointAt=function(t,e){return this.getPoint(t,e)},pi.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v1.copy(t.v1),this.v2.copy(t.v2),this},pi.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t},pi.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this},di.prototype=Object.create(ei.prototype),di.prototype.constructor=di,di.prototype.isQuadraticBezierCurve=!0,di.prototype.getPoint=function(t,e){var n=e||new a,r=this.v0,i=this.v1,o=this.v2;return n.set(si(t,r.x,i.x,o.x),si(t,r.y,i.y,o.y)),n},di.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this},di.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t},di.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this},fi.prototype=Object.create(ei.prototype),fi.prototype.constructor=fi,fi.prototype.isQuadraticBezierCurve3=!0,fi.prototype.getPoint=function(t,e){var n=e||new c,r=this.v0,i=this.v1,a=this.v2;return n.set(si(t,r.x,i.x,a.x),si(t,r.y,i.y,a.y),si(t,r.z,i.z,a.z)),n},fi.prototype.copy=function(t){return ei.prototype.copy.call(this,t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this},fi.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t},fi.prototype.fromJSON=function(t){return ei.prototype.fromJSON.call(this,t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this},mi.prototype=Object.create(ei.prototype),mi.prototype.constructor=mi,mi.prototype.isSplineCurve=!0,mi.prototype.getPoint=function(t,e){var n=e||new a,r=this.points,i=(r.length-1)*t,o=Math.floor(i),s=i-o,c=r[0===o?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(oi(s,c.x,l.x,h.x,u.x),oi(s,c.y,l.y,h.y,u.y)),n},mi.prototype.copy=function(t){ei.prototype.copy.call(this,t),this.points=[];for(var e=0,n=t.points.length;e<n;e++){var r=t.points[e];this.points.push(r.clone())}return this},mi.prototype.toJSON=function(){var t=ei.prototype.toJSON.call(this);t.points=[];for(var e=0,n=this.points.length;e<n;e++){var r=this.points[e];t.points.push(r.toArray())}return t},mi.prototype.fromJSON=function(t){ei.prototype.fromJSON.call(this,t),this.points=[];for(var e=0,n=t.points.length;e<n;e++){var r=t.points[e];this.points.push((new a).fromArray(r))}return this};var Pc=Object.freeze({ArcCurve:ri,CatmullRomCurve3:ai,CubicBezierCurve:li,CubicBezierCurve3:hi,EllipseCurve:ni,LineCurve:ui,LineCurve3:pi,QuadraticBezierCurve:di,QuadraticBezierCurve3:fi,SplineCurve:mi});gi.prototype=Object.assign(Object.create(ei.prototype),{constructor:gi,add:function(t){this.curves.push(t)},closePath:function(){var t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new ui(e,t))},getPoint:function(t){for(var e=t*this.getLength(),n=this.getCurveLengths(),r=0;r<n.length;){if(n[r]>=e){var i=n[r]-e,a=this.curves[r],o=a.getLength(),s=0===o?0:1-i/o;return a.getPointAt(s)}r++}return null},getLength:function(){var t=this.getCurveLengths();return t[t.length-1]},updateArcLengths:function(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()},getCurveLengths:function(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;for(var t=[],e=0,n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t},getSpacedPoints:function(t){void 0===t&&(t=40);for(var e=[],n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e},getPoints:function(t){t=t||12;for(var e,n=[],r=0,i=this.curves;r<i.length;r++)for(var a=i[r],o=a&&a.isEllipseCurve?2*t:a&&(a.isLineCurve||a.isLineCurve3)?1:a&&a.isSplineCurve?t*a.points.length:t,s=a.getPoints(o),c=0;c<s.length;c++){var l=s[c];e&&e.equals(l)||(n.push(l),e=l)}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n},copy:function(t){ei.prototype.copy.call(this,t),this.curves=[];for(var e=0,n=t.curves.length;e<n;e++){var r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this},toJSON:function(){var t=ei.prototype.toJSON.call(this);t.autoClose=this.autoClose,t.curves=[];for(var e=0,n=this.curves.length;e<n;e++){var r=this.curves[e];t.curves.push(r.toJSON())}return t},fromJSON:function(t){ei.prototype.fromJSON.call(this,t),this.autoClose=t.autoClose,this.curves=[];for(var e=0,n=t.curves.length;e<n;e++){var r=t.curves[e];this.curves.push((new Pc[r.type]).fromJSON(r))}return this}}),vi.prototype=Object.assign(Object.create(gi.prototype),{constructor:vi,setFromPoints:function(t){this.moveTo(t[0].x,t[0].y);for(var e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y)},moveTo:function(t,e){this.currentPoint.set(t,e)},lineTo:function(t,e){var n=new ui(this.currentPoint.clone(),new a(t,e));this.curves.push(n),this.currentPoint.set(t,e)},quadraticCurveTo:function(t,e,n,r){var i=new di(this.currentPoint.clone(),new a(t,e),new a(n,r));this.curves.push(i),this.currentPoint.set(n,r)},bezierCurveTo:function(t,e,n,r,i,o){var s=new li(this.currentPoint.clone(),new a(t,e),new a(n,r),new a(i,o));this.curves.push(s),this.currentPoint.set(i,o)},splineThru:function(t){var e=new mi([this.currentPoint.clone()].concat(t));this.curves.push(e),this.currentPoint.copy(t[t.length-1])},arc:function(t,e,n,r,i,a){var o=this.currentPoint.x,s=this.currentPoint.y;this.absarc(t+o,e+s,n,r,i,a)},absarc:function(t,e,n,r,i,a){this.absellipse(t,e,n,n,r,i,a)},ellipse:function(t,e,n,r,i,a,o,s){var c=this.currentPoint.x,l=this.currentPoint.y;this.absellipse(t+c,e+l,n,r,i,a,o,s)},absellipse:function(t,e,n,r,i,a,o,s){var c=new ni(t,e,n,r,i,a,o,s);if(this.curves.length>0){var l=c.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(c);var h=c.getPoint(1);this.currentPoint.copy(h)},copy:function(t){return gi.prototype.copy.call(this,t),
this.currentPoint.copy(t.currentPoint),this},toJSON:function(){var t=gi.prototype.toJSON.call(this);return t.currentPoint=this.currentPoint.toArray(),t},fromJSON:function(t){return gi.prototype.fromJSON.call(this,t),this.currentPoint.fromArray(t.currentPoint),this}}),yi.prototype=Object.assign(Object.create(vi.prototype),{constructor:yi,getPointsHoles:function(t){for(var e=[],n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e},extractPoints:function(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}},copy:function(t){vi.prototype.copy.call(this,t),this.holes=[];for(var e=0,n=t.holes.length;e<n;e++){var r=t.holes[e];this.holes.push(r.clone())}return this},toJSON:function(){var t=vi.prototype.toJSON.call(this);t.uuid=this.uuid,t.holes=[];for(var e=0,n=this.holes.length;e<n;e++){var r=this.holes[e];t.holes.push(r.toJSON())}return t},fromJSON:function(t){vi.prototype.fromJSON.call(this,t),this.uuid=t.uuid,this.holes=[];for(var e=0,n=t.holes.length;e<n;e++){var r=t.holes[e];this.holes.push((new vi).fromJSON(r))}return this}}),xi.prototype=Object.assign(Object.create(v.prototype),{constructor:xi,isLight:!0,copy:function(t){return v.prototype.copy.call(this,t),this.color.copy(t.color),this.intensity=t.intensity,this},toJSON:function(t){var e=v.prototype.toJSON.call(this,t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}),bi.prototype=Object.assign(Object.create(xi.prototype),{constructor:bi,isHemisphereLight:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.groundColor.copy(t.groundColor),this}}),Object.assign(wi.prototype,{_projScreenMatrix:new f,_lightPositionWorld:new c,_lookTarget:new c,getViewportCount:function(){return this._viewportCount},getFrustum:function(){return this._frustum},updateMatrices:function(t){var e=this.camera,n=this.matrix,r=this._projScreenMatrix,i=this._lookTarget,a=this._lightPositionWorld;a.setFromMatrixPosition(t.matrixWorld),e.position.copy(a),i.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(i),e.updateMatrixWorld(),r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromMatrix(r),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(e.projectionMatrix),n.multiply(e.matrixWorldInverse)},getViewport:function(t){return this._viewports[t]},getFrameExtents:function(){return this._frameExtents},copy:function(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this},clone:function(){return(new this.constructor).copy(this)},toJSON:function(){var t={};return 0!==this.bias&&(t.bias=this.bias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}),_i.prototype=Object.assign(Object.create(wi.prototype),{constructor:_i,isSpotLightShadow:!0,updateMatrices:function(e,n,r){var i=this.camera,a=2*t.RAD2DEG*e.angle,o=this.mapSize.width/this.mapSize.height,s=e.distance||i.far;a===i.fov&&o===i.aspect&&s===i.far||(i.fov=a,i.aspect=o,i.far=s,i.updateProjectionMatrix()),wi.prototype.updateMatrices.call(this,e,n,r)}}),Mi.prototype=Object.assign(Object.create(xi.prototype),{constructor:Mi,isSpotLight:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}),Si.prototype=Object.assign(Object.create(wi.prototype),{constructor:Si,isPointLightShadow:!0,updateMatrices:function(t,e,n){var r=this.camera,i=this.matrix,a=this._lightPositionWorld,o=this._lookTarget,s=this._projScreenMatrix;a.setFromMatrixPosition(t.matrixWorld),r.position.copy(a),o.copy(r.position),o.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(o),r.updateMatrixWorld(),i.makeTranslation(-a.x,-a.y,-a.z),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromMatrix(s)}}),Ti.prototype=Object.assign(Object.create(xi.prototype),{constructor:Ti,isPointLight:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}),Ei.prototype=Object.assign(Object.create(et.prototype),{constructor:Ei,isOrthographicCamera:!0,copy:function(t,e){return et.prototype.copy.call(this,t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this},setViewOffset:function(t,e,n,r,i,a){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()},clearViewOffset:function(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()},updateProjectionMatrix:function(){var t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-t,a=n+t,o=r+e,s=r-e;if(null!==this.view&&this.view.enabled){var c=this.zoom/(this.view.width/this.view.fullWidth),l=this.zoom/(this.view.height/this.view.fullHeight),h=(this.right-this.left)/this.view.width,u=(this.top-this.bottom)/this.view.height;a=(i+=h*(this.view.offsetX/c))+h*(this.view.width/c),s=(o-=u*(this.view.offsetY/l))-u*(this.view.height/l)}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far),this.projectionMatrixInverse.getInverse(this.projectionMatrix)},toJSON:function(t){var e=v.prototype.toJSON.call(this,t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}),Ai.prototype=Object.assign(Object.create(wi.prototype),{constructor:Ai,isDirectionalLightShadow:!0,updateMatrices:function(t,e,n){wi.prototype.updateMatrices.call(this,t,e,n)}}),Li.prototype=Object.assign(Object.create(xi.prototype),{constructor:Li,isDirectionalLight:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}),Ri.prototype=Object.assign(Object.create(xi.prototype),{constructor:Ri,isAmbientLight:!0}),Pi.prototype=Object.assign(Object.create(xi.prototype),{constructor:Pi,isRectAreaLight:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.width=t.width,this.height=t.height,this},toJSON:function(t){var e=xi.prototype.toJSON.call(this,t);return e.object.width=this.width,e.object.height=this.height,e}}),Ci.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Ci,load:function(t,e,n,r){var i=this,a=new Yr(i.manager);a.setPath(i.path),a.load(t,function(t){e(i.parse(JSON.parse(t)))},n,r)},parse:function(t){function e(t){return void 0===n[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),n[t]}var n=this.textures,r=new wc[t.type];if(void 0!==t.uuid&&(r.uuid=t.uuid),void 0!==t.name&&(r.name=t.name),void 0!==t.color&&r.color.setHex(t.color),void 0!==t.roughness&&(r.roughness=t.roughness),void 0!==t.metalness&&(r.metalness=t.metalness),void 0!==t.emissive&&r.emissive.setHex(t.emissive),void 0!==t.specular&&r.specular.setHex(t.specular),void 0!==t.shininess&&(r.shininess=t.shininess),void 0!==t.clearcoat&&(r.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(r.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.vertexColors&&(r.vertexColors=t.vertexColors),void 0!==t.fog&&(r.fog=t.fog),void 0!==t.flatShading&&(r.flatShading=t.flatShading),void 0!==t.blending&&(r.blending=t.blending),void 0!==t.combine&&(r.combine=t.combine),void 0!==t.side&&(r.side=t.side),void 0!==t.opacity&&(r.opacity=t.opacity),void 0!==t.transparent&&(r.transparent=t.transparent),void 0!==t.alphaTest&&(r.alphaTest=t.alphaTest),void 0!==t.depthTest&&(r.depthTest=t.depthTest),void 0!==t.depthWrite&&(r.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(r.colorWrite=t.colorWrite),void 0!==t.wireframe&&(r.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(r.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(r.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(r.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(r.rotation=t.rotation),1!==t.linewidth&&(r.linewidth=t.linewidth),void 0!==t.dashSize&&(r.dashSize=t.dashSize),void 0!==t.gapSize&&(r.gapSize=t.gapSize),void 0!==t.scale&&(r.scale=t.scale),void 0!==t.polygonOffset&&(r.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(r.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(r.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.skinning&&(r.skinning=t.skinning),void 0!==t.morphTargets&&(r.morphTargets=t.morphTargets),void 0!==t.morphNormals&&(r.morphNormals=t.morphNormals),void 0!==t.dithering&&(r.dithering=t.dithering),void 0!==t.visible&&(r.visible=t.visible),void 0!==t.toneMapped&&(r.toneMapped=t.toneMapped),void 0!==t.userData&&(r.userData=t.userData),void 0!==t.uniforms)for(var i in t.uniforms){var o=t.uniforms[i];switch(r.uniforms[i]={},o.type){case"t":r.uniforms[i].value=e(o.value);break;case"c":r.uniforms[i].value=(new E).setHex(o.value);break;case"v2":r.uniforms[i].value=(new a).fromArray(o.value);break;case"v3":r.uniforms[i].value=(new c).fromArray(o.value);break;case"v4":r.uniforms[i].value=(new u).fromArray(o.value);break;case"m3":r.uniforms[i].value=(new l).fromArray(o.value);case"m4":r.uniforms[i].value=(new f).fromArray(o.value);break;default:r.uniforms[i].value=o.value}}if(void 0!==t.defines&&(r.defines=t.defines),void 0!==t.vertexShader&&(r.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(r.fragmentShader=t.fragmentShader),void 0!==t.extensions)for(var s in t.extensions)r.extensions[s]=t.extensions[s];if(void 0!==t.shading&&(r.flatShading=1===t.shading),void 0!==t.size&&(r.size=t.size),void 0!==t.sizeAttenuation&&(r.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(r.map=e(t.map)),void 0!==t.matcap&&(r.matcap=e(t.matcap)),void 0!==t.alphaMap&&(r.alphaMap=e(t.alphaMap),r.transparent=!0),void 0!==t.bumpMap&&(r.bumpMap=e(t.bumpMap)),void 0!==t.bumpScale&&(r.bumpScale=t.bumpScale),void 0!==t.normalMap&&(r.normalMap=e(t.normalMap)),void 0!==t.normalMapType&&(r.normalMapType=t.normalMapType),void 0!==t.normalScale){var h=t.normalScale;!1===Array.isArray(h)&&(h=[h,h]),r.normalScale=(new a).fromArray(h)}return void 0!==t.displacementMap&&(r.displacementMap=e(t.displacementMap)),void 0!==t.displacementScale&&(r.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(r.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(r.roughnessMap=e(t.roughnessMap)),void 0!==t.metalnessMap&&(r.metalnessMap=e(t.metalnessMap)),void 0!==t.emissiveMap&&(r.emissiveMap=e(t.emissiveMap)),void 0!==t.emissiveIntensity&&(r.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(r.specularMap=e(t.specularMap)),void 0!==t.envMap&&(r.envMap=e(t.envMap)),void 0!==t.envMapIntensity&&(r.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(r.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(r.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(r.lightMap=e(t.lightMap)),void 0!==t.lightMapIntensity&&(r.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(r.aoMap=e(t.aoMap)),void 0!==t.aoMapIntensity&&(r.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(r.gradientMap=e(t.gradientMap)),void 0!==t.clearcoatNormalMap&&(r.clearcoatNormalMap=e(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(r.clearcoatNormalScale=(new a).fromArray(t.clearcoatNormalScale)),r},setTextures:function(t){return this.textures=t,this}});var Cc={decodeText:function(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);for(var e="",n=0,r=t.length;n<r;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}},extractUrlBase:function(t){var e=t.lastIndexOf("/");return-1===e?"./":t.substr(0,e+1)}};Oi.prototype=Object.assign(Object.create(W.prototype),{constructor:Oi,isInstancedBufferGeometry:!0,copy:function(t){return W.prototype.copy.call(this,t),this.maxInstancedCount=t.maxInstancedCount,this},clone:function(){return(new this.constructor).copy(this)},toJSON:function(){var t=W.prototype.toJSON.call(this);return t.maxInstancedCount=this.maxInstancedCount,t.isInstancedBufferGeometry=!0,t}}),Di.prototype=Object.assign(Object.create(D.prototype),{constructor:Di,isInstancedBufferAttribute:!0,copy:function(t){return D.prototype.copy.call(this,t),this.meshPerAttribute=t.meshPerAttribute,this},toJSON:function(){var t=D.prototype.toJSON.call(this);return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}),Ni.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Ni,load:function(t,e,n,r){var i=this,a=new Yr(i.manager);a.setPath(i.path),a.load(t,function(t){e(i.parse(JSON.parse(t)))},n,r)},parse:function(t){var e=t.isInstancedBufferGeometry?new Oi:new W,n=t.data.index;if(void 0!==n){var r=new Oc[n.type](n.array);e.setIndex(new D(r,1))}var i=t.data.attributes;for(var a in i){var o=i[a],s=(r=new Oc[o.type](o.array),new(o.isInstancedBufferAttribute?Di:D)(r,o.itemSize,o.normalized));void 0!==o.name&&(s.name=o.name),e.addAttribute(a,s)}var l=t.data.morphAttributes;if(l)for(var a in l){for(var h=l[a],u=[],p=0,d=h.length;p<d;p++)o=h[p],s=new D(r=new Oc[o.type](o.array),o.itemSize,o.normalized),void 0!==o.name&&(s.name=o.name),u.push(s);e.morphAttributes[a]=u}var f=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==f){p=0;for(var m=f.length;p!==m;++p){var g=f[p];e.addGroup(g.start,g.count,g.materialIndex)}}var v=t.data.boundingSphere;if(void 0!==v){var y=new c;void 0!==v.center&&y.fromArray(v.center),e.boundingSphere=new _(y,v.radius)}return t.name&&(e.name=t.name),t.userData&&(e.userData=t.userData),e}});var Oc={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:"undefined"!=typeof Uint8ClampedArray?Uint8ClampedArray:Uint8Array,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};Ii.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Ii,load:function(t,e,n,r){var i=this,a=""===this.path?Cc.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;var o=new Yr(i.manager);o.setPath(this.path),o.load(t,function(n){var a=null;try{a=JSON.parse(n)}catch(e){return void 0!==r&&r(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}var o=a.metadata;void 0!==o&&void 0!==o.type&&"geometry"!==o.type.toLowerCase()?i.parse(a,e):console.error("THREE.ObjectLoader: Can't load "+t)},n,r)},parse:function(t,e){var n=this.parseShape(t.shapes),r=this.parseGeometries(t.geometries,n),i=this.parseImages(t.images,function(){void 0!==e&&e(s)}),a=this.parseTextures(t.textures,i),o=this.parseMaterials(t.materials,a),s=this.parseObject(t.object,r,o);return t.animations&&(s.animations=this.parseAnimations(t.animations)),void 0!==t.images&&0!==t.images.length||void 0!==e&&e(s),s},parseShape:function(t){var e={};if(void 0!==t)for(var n=0,r=t.length;n<r;n++){var i=(new yi).fromJSON(t[n]);e[i.uuid]=i}return e},parseGeometries:function(t,e){var n={};if(void 0!==t)for(var r=new Ni,a=0,o=t.length;a<o;a++){var s,c=t[a];switch(c.type){case"PlaneGeometry":case"PlaneBufferGeometry":s=new bc[c.type](c.width,c.height,c.widthSegments,c.heightSegments);break;case"BoxGeometry":case"BoxBufferGeometry":case"CubeGeometry":s=new bc[c.type](c.width,c.height,c.depth,c.widthSegments,c.heightSegments,c.depthSegments);break;case"CircleGeometry":case"CircleBufferGeometry":s=new bc[c.type](c.radius,c.segments,c.thetaStart,c.thetaLength);break;case"CylinderGeometry":case"CylinderBufferGeometry":s=new bc[c.type](c.radiusTop,c.radiusBottom,c.height,c.radialSegments,c.heightSegments,c.openEnded,c.thetaStart,c.thetaLength);break;case"ConeGeometry":case"ConeBufferGeometry":s=new bc[c.type](c.radius,c.height,c.radialSegments,c.heightSegments,c.openEnded,c.thetaStart,c.thetaLength);break;case"SphereGeometry":case"SphereBufferGeometry":s=new bc[c.type](c.radius,c.widthSegments,c.heightSegments,c.phiStart,c.phiLength,c.thetaStart,c.thetaLength);break;case"DodecahedronGeometry":case"DodecahedronBufferGeometry":case"IcosahedronGeometry":case"IcosahedronBufferGeometry":case"OctahedronGeometry":case"OctahedronBufferGeometry":case"TetrahedronGeometry":case"TetrahedronBufferGeometry":s=new bc[c.type](c.radius,c.detail);break;case"RingGeometry":case"RingBufferGeometry":s=new bc[c.type](c.innerRadius,c.outerRadius,c.thetaSegments,c.phiSegments,c.thetaStart,c.thetaLength);break;case"TorusGeometry":case"TorusBufferGeometry":s=new bc[c.type](c.radius,c.tube,c.radialSegments,c.tubularSegments,c.arc);break;case"TorusKnotGeometry":case"TorusKnotBufferGeometry":s=new bc[c.type](c.radius,c.tube,c.tubularSegments,c.radialSegments,c.p,c.q);break;case"TubeGeometry":case"TubeBufferGeometry":s=new bc[c.type]((new Pc[c.path.type]).fromJSON(c.path),c.tubularSegments,c.radius,c.radialSegments,c.closed);break;case"LatheGeometry":case"LatheBufferGeometry":s=new bc[c.type](c.points,c.segments,c.phiStart,c.phiLength);break;case"PolyhedronGeometry":case"PolyhedronBufferGeometry":s=new bc[c.type](c.vertices,c.indices,c.radius,c.details);break;case"ShapeGeometry":case"ShapeBufferGeometry":for(var l=[],h=0,u=c.shapes.length;h<u;h++){var p=e[c.shapes[h]];l.push(p)}s=new bc[c.type](l,c.curveSegments);break;case"ExtrudeGeometry":case"ExtrudeBufferGeometry":for(l=[],h=0,u=c.shapes.length;h<u;h++)p=e[c.shapes[h]],l.push(p);var d=c.options.extrudePath;void 0!==d&&(c.options.extrudePath=(new Pc[d.type]).fromJSON(d)),s=new bc[c.type](l,c.options);break;case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(c);break;case"Geometry":"THREE"in i&&"LegacyJSONLoader"in THREE?s=(new THREE.LegacyJSONLoader).parse(c,this.resourcePath).geometry:console.error('THREE.ObjectLoader: You have to import LegacyJSONLoader in order load geometry data of type "Geometry".');break;default:console.warn('THREE.ObjectLoader: Unsupported geometry type "'+c.type+'"');continue}s.uuid=c.uuid,void 0!==c.name&&(s.name=c.name),!0===s.isBufferGeometry&&void 0!==c.userData&&(s.userData=c.userData),n[c.uuid]=s}return n},parseMaterials:function(t,e){var n={},r={};if(void 0!==t){var i=new Ci;i.setTextures(e);for(var a=0,o=t.length;a<o;a++){var s=t[a];if("MultiMaterial"===s.type){for(var c=[],l=0;l<s.materials.length;l++){var h=s.materials[l];void 0===n[h.uuid]&&(n[h.uuid]=i.parse(h)),c.push(n[h.uuid])}r[s.uuid]=c}else void 0===n[s.uuid]&&(n[s.uuid]=i.parse(s)),r[s.uuid]=n[s.uuid]}}return r},parseAnimations:function(t){for(var e=[],n=0;n<t.length;n++){var r=t[n],i=kr.parse(r);void 0!==r.uuid&&(i.uuid=r.uuid),e.push(i)}return e},parseImages:function(t,e){function n(t){return r.manager.itemStart(t),a.load(t,function(){r.manager.itemEnd(t)},void 0,function(){r.manager.itemError(t),r.manager.itemEnd(t)})}var r=this,i={};if(void 0!==t&&t.length>0){var a=new Kr(new qr(e));a.setCrossOrigin(this.crossOrigin);for(var o=0,s=t.length;o<s;o++){var c=t[o],l=c.url;if(Array.isArray(l)){i[c.uuid]=[];for(var h=0,u=l.length;h<u;h++){var p=l[h],d=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(p)?p:r.resourcePath+p;i[c.uuid].push(n(d))}}else d=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c.url)?c.url:r.resourcePath+c.url,i[c.uuid]=n(d)}}return i},parseTextures:function(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}var r={};if(void 0!==t)for(var i=0,a=t.length;i<a;i++){var o,s=t[i];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image),(o=Array.isArray(e[s.image])?new Mt(e[s.image]):new h(e[s.image])).needsUpdate=!0,o.uuid=s.uuid,void 0!==s.name&&(o.name=s.name),void 0!==s.mapping&&(o.mapping=n(s.mapping,Nc)),void 0!==s.offset&&o.offset.fromArray(s.offset),void 0!==s.repeat&&o.repeat.fromArray(s.repeat),void 0!==s.center&&o.center.fromArray(s.center),void 0!==s.rotation&&(o.rotation=s.rotation),void 0!==s.wrap&&(o.wrapS=n(s.wrap[0],Ic),o.wrapT=n(s.wrap[1],Ic)),void 0!==s.format&&(o.format=s.format),void 0!==s.type&&(o.type=s.type),void 0!==s.encoding&&(o.encoding=s.encoding),void 0!==s.minFilter&&(o.minFilter=n(s.minFilter,zc)),void 0!==s.magFilter&&(o.magFilter=n(s.magFilter,zc)),void 0!==s.anisotropy&&(o.anisotropy=s.anisotropy),void 0!==s.flipY&&(o.flipY=s.flipY),void 0!==s.premultiplyAlpha&&(o.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(o.unpackAlignment=s.unpackAlignment),r[s.uuid]=o}return r},parseObject:function(t,e,n){function r(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function i(t){if(void 0!==t){if(Array.isArray(t)){for(var e=[],r=0,i=t.length;r<i;r++){var a=t[r];void 0===n[a]&&console.warn("THREE.ObjectLoader: Undefined material",a),e.push(n[a])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}var a;switch(t.type){case"Scene":a=new y,void 0!==t.background&&Number.isInteger(t.background)&&(a.background=new E(t.background)),void 0!==t.fog&&("Fog"===t.fog.type?a.fog=new We(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(a.fog=new ke(t.fog.color,t.fog.density)));break;case"PerspectiveCamera":a=new nt(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(a.focus=t.focus),void 0!==t.zoom&&(a.zoom=t.zoom),void 0!==t.filmGauge&&(a.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(a.filmOffset=t.filmOffset),void 0!==t.view&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Ei(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(a.zoom=t.zoom),void 0!==t.view&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new Ri(t.color,t.intensity);break;case"DirectionalLight":a=new Li(t.color,t.intensity);break;case"PointLight":a=new Ti(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Pi(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Mi(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":a=new bi(t.color,t.groundColor,t.intensity);break;case"SkinnedMesh":console.warn("THREE.ObjectLoader.parseObject() does not support SkinnedMesh yet.");case"Mesh":var o=r(t.geometry),s=i(t.material);a=o.bones&&o.bones.length>0?new Ke(o,s):new q(o,s),void 0!==t.drawMode&&a.setDrawMode(t.drawMode);break;case"LOD":a=new Qe;break;case"Line":a=new nn(r(t.geometry),i(t.material),t.mode);break;case"LineLoop":a=new an(r(t.geometry),i(t.material));break;case"LineSegments":a=new rn(r(t.geometry),i(t.material));break;case"PointCloud":case"Points":a=new sn(r(t.geometry),i(t.material));break;case"Sprite":a=new Je(i(t.material));break;case"Group":a=new Fe;break;default:a=new v}if(a.uuid=t.uuid,void 0!==t.name&&(a.name=t.name),void 0!==t.matrix?(a.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(void 0!==t.position&&a.position.fromArray(t.position),void 0!==t.rotation&&a.rotation.fromArray(t.rotation),void 0!==t.quaternion&&a.quaternion.fromArray(t.quaternion),void 0!==t.scale&&a.scale.fromArray(t.scale)),void 0!==t.castShadow&&(a.castShadow=t.castShadow),void 0!==t.receiveShadow&&(a.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(a.shadow.bias=t.shadow.bias),void 0!==t.shadow.radius&&(a.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&a.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(a.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(a.visible=t.visible),void 0!==t.frustumCulled&&(a.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(a.renderOrder=t.renderOrder),void 0!==t.userData&&(a.userData=t.userData),void 0!==t.layers&&(a.layers.mask=t.layers),void 0!==t.children)for(var c=t.children,l=0;l<c.length;l++)a.add(this.parseObject(c[l],e,n));if("LOD"===t.type)for(var h=t.levels,u=0;u<h.length;u++){var p=h[u],d=a.getObjectByProperty("uuid",p.object);void 0!==d&&a.addLevel(d,p.distance)}return a}});var Dc,Nc={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,SphericalReflectionMapping:305,CubeUVReflectionMapping:306,CubeUVRefractionMapping:307},Ic={RepeatWrapping:1e3,ClampToEdgeWrapping:1001,MirroredRepeatWrapping:1002},zc={NearestFilter:1003,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:1006,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:1008};zi.prototype=Object.assign(Object.create(Xr.prototype),{constructor:zi,setOptions:function(t){return this.options=t,this},load:function(t,e,n,r){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);var i=this,a=Mc.get(t);if(void 0!==a)return i.manager.itemStart(t),setTimeout(function(){e&&e(a),i.manager.itemEnd(t)},0),a;fetch(t).then(function(t){return t.blob()}).then(function(t){return void 0===i.options?createImageBitmap(t):createImageBitmap(t,i.options)}).then(function(n){Mc.add(t,n),e&&e(n),i.manager.itemEnd(t)}).catch(function(e){r&&r(e),i.manager.itemError(t),i.manager.itemEnd(t)}),i.manager.itemStart(t)}}),Object.assign(Bi.prototype,{moveTo:function(t,e){this.currentPath=new vi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e)},lineTo:function(t,e){this.currentPath.lineTo(t,e)},quadraticCurveTo:function(t,e,n,r){this.currentPath.quadraticCurveTo(t,e,n,r)},bezierCurveTo:function(t,e,n,r,i,a){this.currentPath.bezierCurveTo(t,e,n,r,i,a)},splineThru:function(t){this.currentPath.splineThru(t)},toShapes:function(t,e){function n(t){for(var e=[],n=0,r=t.length;n<r;n++){var i=t[n],a=new yi;a.curves=i.curves,e.push(a)}return e}var r=yc.isClockWise,i=this.subPaths;if(0===i.length)return[];if(!0===e)return n(i);var a,o,s,c=[];if(1===i.length)return o=i[0],(s=new yi).curves=o.curves,c.push(s),c;var l=!r(i[0].getPoints());l=t?!l:l;var h,u,p=[],d=[],f=[],m=0;d[m]=void 0,f[m]=[];for(var g=0,v=i.length;g<v;g++)a=r(h=(o=i[g]).getPoints()),(a=t?!a:a)?(!l&&d[m]&&m++,d[m]={s:new yi,p:h},d[m].s.curves=o.curves,l&&m++,f[m]=[]):f[m].push({h:o,p:h[0]});if(!d[0])return n(i);if(d.length>1){for(var y=!1,x=[],b=0,w=d.length;b<w;b++)p[b]=[];for(b=0,w=d.length;b<w;b++)for(var _=f[b],M=0;M<_.length;M++){for(var S=_[M],T=!0,E=0;E<d.length;E++)(function(t,e){for(var n=e.length,r=!1,i=n-1,a=0;a<n;i=a++){var o=e[i],s=e[a],c=s.x-o.x,l=s.y-o.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(o=e[a],c=-c,s=e[i],l=-l),t.y<o.y||t.y>s.y)continue;if(t.y===o.y){if(t.x===o.x)return!0}else{var h=l*(t.x-o.x)-c*(t.y-o.y);if(0===h)return!0;if(h<0)continue;r=!r}}else{if(t.y!==o.y)continue;if(s.x<=t.x&&t.x<=o.x||o.x<=t.x&&t.x<=s.x)return!0}}return r})(S.p,d[E].p)&&(b!==E&&x.push({froms:b,tos:E,hole:M}),T?(T=!1,p[E].push(S)):y=!0);T&&p[b].push(S)}x.length>0&&(y||(f=p))}g=0;for(var A=d.length;g<A;g++){s=d[g].s,c.push(s);for(var L=0,R=(u=f[g]).length;L<R;L++)s.holes.push(u[L].h)}return c}}),Object.assign(Fi.prototype,{isFont:!0,generateShapes:function(t,e){void 0===e&&(e=100);for(var n=[],r=function(t,e,n){for(var r=Array.from?Array.from(t):String(t).split(""),i=e/n.resolution,a=(n.boundingBox.yMax-n.boundingBox.yMin+n.underlineThickness)*i,o=[],s=0,c=0,l=0;l<r.length;l++){var h=r[l];if("\n"===h)s=0,c-=a;else{var u=Gi(h,i,s,c,n);s+=u.offsetX,o.push(u.path)}}return o}(t,e,this.data),i=0,a=r.length;i<a;i++)Array.prototype.push.apply(n,r[i].toShapes());return n}}),Ui.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Ui,load:function(t,e,n,r){var i=this,a=new Yr(this.manager);a.setPath(this.path),a.load(t,function(t){var n;try{n=JSON.parse(t)}catch(e){console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),n=JSON.parse(t.substring(65,t.length-2))}var r=i.parse(n);e&&e(r)},n,r)},parse:function(t){return new Fi(t)}});var Bc={getContext:function(){return void 0===Dc&&(Dc=new(i.AudioContext||i.webkitAudioContext)),Dc},setContext:function(t){Dc=t}};Hi.prototype=Object.assign(Object.create(Xr.prototype),{constructor:Hi,load:function(t,e,n,r){var i=new Yr(this.manager);i.setResponseType("arraybuffer"),i.setPath(this.path),i.load(t,function(t){var n=t.slice(0);Bc.getContext().decodeAudioData(n,function(t){e(t)})},n,r)}}),Object.assign(Vi.prototype,{isSphericalHarmonics3:!0,set:function(t){for(var e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this},zero:function(){for(var t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this},getAt:function(t,e){var n=t.x,r=t.y,i=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScale(a[1],.488603*r),e.addScale(a[2],.488603*i),e.addScale(a[3],.488603*n),e.addScale(a[4],n*r*1.092548),e.addScale(a[5],r*i*1.092548),e.addScale(a[6],.315392*(3*i*i-1)),e.addScale(a[7],n*i*1.092548),e.addScale(a[8],.546274*(n*n-r*r)),e},getIrradianceAt:function(t,e){var n=t.x,r=t.y,i=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScale(a[1],1.023328*r),e.addScale(a[2],1.023328*i),e.addScale(a[3],1.023328*n),e.addScale(a[4],.858086*n*r),e.addScale(a[5],.858086*r*i),e.addScale(a[6],.743125*i*i-.247708),e.addScale(a[7],.858086*n*i),e.addScale(a[8],.429043*(n*n-r*r)),e},add:function(t){for(var e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this},scale:function(t){for(var e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this},lerp:function(t,e){for(var n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this},equals:function(t){for(var e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0},copy:function(t){return this.set(t.coefficients)},clone:function(){return(new this.constructor).copy(this)},fromArray:function(t,e){void 0===e&&(e=0);for(var n=this.coefficients,r=0;r<9;r++)n[r].fromArray(t,e+3*r);return this},toArray:function(t,e){void 0===t&&(t=[]),void 0===e&&(e=0);for(var n=this.coefficients,r=0;r<9;r++)n[r].toArray(t,e+3*r);return t}}),Object.assign(Vi,{getBasisAt:function(t,e){var n=t.x,r=t.y,i=t.z;e[0]=.282095,e[1]=.488603*r,e[2]=.488603*i,e[3]=.488603*n,e[4]=1.092548*n*r,e[5]=1.092548*r*i,e[6]=.315392*(3*i*i-1),e[7]=1.092548*n*i,e[8]=.546274*(n*n-r*r)}}),ji.prototype=Object.assign(Object.create(xi.prototype),{constructor:ji,isLightProbe:!0,copy:function(t){return xi.prototype.copy.call(this,t),this.sh.copy(t.sh),this.intensity=t.intensity,this},toJSON:function(t){return xi.prototype.toJSON.call(this,t)}}),ki.prototype=Object.assign(Object.create(ji.prototype),{constructor:ki,isHemisphereLightProbe:!0,copy:function(t){return ji.prototype.copy.call(this,t),this},toJSON:function(t){return ji.prototype.toJSON.call(this,t)}}),Wi.prototype=Object.assign(Object.create(ji.prototype),{constructor:Wi,isAmbientLightProbe:!0,copy:function(t){return ji.prototype.copy.call(this,t),this},toJSON:function(t){return ji.prototype.toJSON.call(this,t)}});var Fc=new f,Gc=new f;Object.assign(qi.prototype,{update:function(e){var n=this._cache;if(n.focus!==e.focus||n.fov!==e.fov||n.aspect!==e.aspect*this.aspect||n.near!==e.near||n.far!==e.far||n.zoom!==e.zoom||n.eyeSep!==this.eyeSep){n.focus=e.focus,n.fov=e.fov,n.aspect=e.aspect*this.aspect,n.near=e.near,n.far=e.far,n.zoom=e.zoom,n.eyeSep=this.eyeSep;var r,i,a=e.projectionMatrix.clone(),o=n.eyeSep/2,s=o*n.near/n.focus,c=n.near*Math.tan(t.DEG2RAD*n.fov*.5)/n.zoom;Gc.elements[12]=-o,Fc.elements[12]=o,r=-c*n.aspect+s,
i=c*n.aspect+s,a.elements[0]=2*n.near/(i-r),a.elements[8]=(i+r)/(i-r),this.cameraL.projectionMatrix.copy(a),r=-c*n.aspect-s,i=c*n.aspect-s,a.elements[0]=2*n.near/(i-r),a.elements[8]=(i+r)/(i-r),this.cameraR.projectionMatrix.copy(a)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Gc),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Fc)}}),Object.assign(Xi.prototype,{start:function(){this.startTime=("undefined"==typeof performance?Date:performance).now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0},stop:function(){this.getElapsedTime(),this.running=!1,this.autoStart=!1},getElapsedTime:function(){return this.getDelta(),this.elapsedTime},getDelta:function(){var t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){var e=("undefined"==typeof performance?Date:performance).now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}});var Uc=new c,Hc=new o,Vc=new c,jc=new c;Yi.prototype=Object.assign(Object.create(v.prototype),{constructor:Yi,getInput:function(){return this.gain},removeFilter:function(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this},getFilter:function(){return this.filter},setFilter:function(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this},getMasterVolume:function(){return this.gain.gain.value},setMasterVolume:function(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this},updateMatrixWorld:function(t){v.prototype.updateMatrixWorld.call(this,t);var e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Uc,Hc,Vc),jc.set(0,0,-1).applyQuaternion(Hc),e.positionX){var r=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Uc.x,r),e.positionY.linearRampToValueAtTime(Uc.y,r),e.positionZ.linearRampToValueAtTime(Uc.z,r),e.forwardX.linearRampToValueAtTime(jc.x,r),e.forwardY.linearRampToValueAtTime(jc.y,r),e.forwardZ.linearRampToValueAtTime(jc.z,r),e.upX.linearRampToValueAtTime(n.x,r),e.upY.linearRampToValueAtTime(n.y,r),e.upZ.linearRampToValueAtTime(n.z,r)}else e.setPosition(Uc.x,Uc.y,Uc.z),e.setOrientation(jc.x,jc.y,jc.z,n.x,n.y,n.z)}}),Ji.prototype=Object.assign(Object.create(v.prototype),{constructor:Ji,getOutput:function(){return this.gain},setNodeSource:function(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this},setMediaElementSource:function(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this},setBuffer:function(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this},play:function(){if(!0!==this.isPlaying){if(!1!==this.hasPlaybackControl){var t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.onended=this.onEnded.bind(this),this.startTime=this.context.currentTime,t.start(this.startTime,this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}console.warn("THREE.Audio: this Audio has no playback control.")}else console.warn("THREE.Audio: Audio is already playing.")},pause:function(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this.source.stop(),this.source.onended=null,this.offset+=(this.context.currentTime-this.startTime)*this.playbackRate,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")},stop:function(){if(!1!==this.hasPlaybackControl)return this.source.stop(),this.source.onended=null,this.offset=0,this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")},connect:function(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(var t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this},disconnect:function(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(var t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this},getFilters:function(){return this.filters},setFilters:function(t){return t||(t=[]),!0===this.isPlaying?(this.disconnect(),this.filters=t,this.connect()):this.filters=t,this},setDetune:function(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this},getDetune:function(){return this.detune},getFilter:function(){return this.getFilters()[0]},setFilter:function(t){return this.setFilters(t?[t]:[])},setPlaybackRate:function(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")},getPlaybackRate:function(){return this.playbackRate},onEnded:function(){this.isPlaying=!1},getLoop:function(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop},setLoop:function(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")},getVolume:function(){return this.gain.gain.value},setVolume:function(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}});var kc=new c,Wc=new o,qc=new c,Xc=new c;Zi.prototype=Object.assign(Object.create(Ji.prototype),{constructor:Zi,getOutput:function(){return this.panner},getRefDistance:function(){return this.panner.refDistance},setRefDistance:function(t){return this.panner.refDistance=t,this},getRolloffFactor:function(){return this.panner.rolloffFactor},setRolloffFactor:function(t){return this.panner.rolloffFactor=t,this},getDistanceModel:function(){return this.panner.distanceModel},setDistanceModel:function(t){return this.panner.distanceModel=t,this},getMaxDistance:function(){return this.panner.maxDistance},setMaxDistance:function(t){return this.panner.maxDistance=t,this},setDirectionalCone:function(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this},updateMatrixWorld:function(t){if(v.prototype.updateMatrixWorld.call(this,t),!0!==this.hasPlaybackControl||!1!==this.isPlaying){this.matrixWorld.decompose(kc,Wc,qc),Xc.set(0,0,1).applyQuaternion(Wc);var e=this.panner;if(e.positionX){var n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(kc.x,n),e.positionY.linearRampToValueAtTime(kc.y,n),e.positionZ.linearRampToValueAtTime(kc.z,n),e.orientationX.linearRampToValueAtTime(Xc.x,n),e.orientationY.linearRampToValueAtTime(Xc.y,n),e.orientationZ.linearRampToValueAtTime(Xc.z,n)}else e.setPosition(kc.x,kc.y,kc.z),e.setOrientation(Xc.x,Xc.y,Xc.z)}}}),Object.assign(Qi.prototype,{getFrequencyData:function(){return this.analyser.getByteFrequencyData(this.data),this.data},getAverageFrequency:function(){for(var t=0,e=this.getFrequencyData(),n=0;n<e.length;n++)t+=e[n];return t/e.length}}),Object.assign(Ki.prototype,{accumulate:function(t,e){var n=this.buffer,r=this.valueSize,i=t*r+r,a=this.cumulativeWeight;if(0===a){for(var o=0;o!==r;++o)n[i+o]=n[o];a=e}else{var s=e/(a+=e);this._mixBufferRegion(n,i,0,s,r)}this.cumulativeWeight=a},apply:function(t){var e=this.valueSize,n=this.buffer,r=t*e+e,i=this.cumulativeWeight,a=this.binding;if(this.cumulativeWeight=0,i<1){var o=3*e;this._mixBufferRegion(n,r,o,1-i,e)}for(var s=e,c=e+e;s!==c;++s)if(n[s]!==n[s+e]){a.setValue(n,r);break}},saveOriginalState:function(){var t=this.binding,e=this.buffer,n=this.valueSize,r=3*n;t.getValue(e,r);for(var i=n,a=r;i!==a;++i)e[i]=e[r+i%n];this.cumulativeWeight=0},restoreOriginalState:function(){var t=3*this.valueSize;this.binding.setValue(this.buffer,t)},_select:function(t,e,n,r,i){if(r>=.5)for(var a=0;a!==i;++a)t[e+a]=t[n+a]},_slerp:function(t,e,n,r){o.slerpFlat(t,e,t,e,t,n,r)},_lerp:function(t,e,n,r,i){for(var a=1-r,o=0;o!==i;++o){var s=e+o;t[s]=t[s]*a+t[n+o]*r}}});var Yc=new RegExp("[\\[\\]\\.:\\/]","g"),Jc="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Zc=/((?:WC+[\/:])*)/.source.replace("WC","[^\\[\\]\\.:\\/]"),Qc=/(WCOD+)?/.source.replace("WCOD",Jc),Kc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC","[^\\[\\]\\.:\\/]"),$c=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC","[^\\[\\]\\.:\\/]"),tl=new RegExp("^"+Zc+Qc+Kc+$c+"$"),el=["material","materials","bones"];Object.assign($i.prototype,{getValue:function(t,e){this.bind();var n=this._targetGroup.nCachedObjects_,r=this._bindings[n];void 0!==r&&r.getValue(t,e)},setValue:function(t,e){for(var n=this._bindings,r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(t,e)},bind:function(){for(var t=this._bindings,e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()},unbind:function(){for(var t=this._bindings,e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}),Object.assign(ta,{Composite:$i,create:function(t,e,n){return t&&t.isAnimationObjectGroup?new ta.Composite(t,e,n):new ta(t,e,n)},sanitizeNodeName:function(t){return t.replace(/\s/g,"_").replace(Yc,"")},parseTrackName:function(t){var e=tl.exec(t);if(!e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);var n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==r&&-1!==r){var i=n.nodeName.substring(r+1);-1!==el.indexOf(i)&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=i)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n},findNode:function(t,e){if(!e||""===e||"root"===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){var n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){var r=function t(n){for(var r=0;r<n.length;r++){var i=n[r];if(i.name===e||i.uuid===e)return i;var a=t(i.children);if(a)return a}return null}(t.children);if(r)return r}return null}}),Object.assign(ta.prototype,{_getValue_unavailable:function(){},_setValue_unavailable:function(){},BindingType:{Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Versioning:{None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},GetterByBindingType:[function(t,e){t[e]=this.node[this.propertyName]},function(t,e){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)t[e++]=n[r]},function(t,e){t[e]=this.resolvedProperty[this.propertyIndex]},function(t,e){this.resolvedProperty.toArray(t,e)}],SetterByBindingTypeAndVersioning:[[function(t,e){this.targetObject[this.propertyName]=t[e]},function(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0},function(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(t,e){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=t[e++]},function(t,e){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0},function(t,e){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}],[function(t,e){this.resolvedProperty[this.propertyIndex]=t[e]},function(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0},function(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(t,e){this.resolvedProperty.fromArray(t,e)},function(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0},function(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}]],getValue:function(t,e){this.bind(),this.getValue(t,e)},setValue:function(t,e){this.bind(),this.setValue(t,e)},bind:function(){var t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,i=e.propertyIndex;if(t||(t=ta.findNode(this.rootNode,e.nodeName)||this.rootNode,this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,t){if(n){var a=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(var o=0;o<t.length;o++)if(t[o].name===a){a=o;break}break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==a){if(void 0===t[a])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[a]}}var s=t[r];if(void 0!==s){var c=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?c=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(c=this.Versioning.MatrixWorldNeedsUpdate);var l=this.BindingType.Direct;if(void 0!==i){if("morphTargetInfluences"===r){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(t.geometry.isBufferGeometry){if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);for(o=0;o<this.node.geometry.morphAttributes.position.length;o++)if(t.geometry.morphAttributes.position[o].name===i){i=o;break}}else{if(!t.geometry.morphTargets)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphTargets.",this);for(o=0;o<this.node.geometry.morphTargets.length;o++)if(t.geometry.morphTargets[o].name===i){i=o;break}}}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=i}else void 0!==s.fromArray&&void 0!==s.toArray?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}else{var h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t)}}else console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.")},unbind:function(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}),Object.assign(ta.prototype,{_getValue_unbound:ta.prototype.getValue,_setValue_unbound:ta.prototype.setValue}),Object.assign(ea.prototype,{isAnimationObjectGroup:!0,add:function(){for(var t=this._objects,e=t.length,n=this.nCachedObjects_,r=this._indicesByUUID,i=this._paths,a=this._parsedPaths,o=this._bindings,s=o.length,c=void 0,l=0,h=arguments.length;l!==h;++l){var u=arguments[l],p=u.uuid,d=r[p];if(void 0===d){d=e++,r[p]=d,t.push(u);for(var f=0,m=s;f!==m;++f)o[f].push(new ta(u,i[f],a[f]))}else if(d<n){c=t[d];var g=--n,v=t[g];for(r[v.uuid]=d,t[d]=v,r[p]=g,t[g]=u,f=0,m=s;f!==m;++f){var y=o[f],x=y[g],b=y[d];y[d]=x,void 0===b&&(b=new ta(u,i[f],a[f])),y[g]=b}}else t[d]!==c&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=n},remove:function(){for(var t=this._objects,e=this.nCachedObjects_,n=this._indicesByUUID,r=this._bindings,i=r.length,a=0,o=arguments.length;a!==o;++a){var s=arguments[a],c=s.uuid,l=n[c];if(void 0!==l&&l>=e){var h=e++,u=t[h];n[u.uuid]=l,t[l]=u,n[c]=h,t[h]=s;for(var p=0,d=i;p!==d;++p){var f=r[p],m=f[h],g=f[l];f[l]=m,f[h]=g}}}this.nCachedObjects_=e},uncache:function(){for(var t=this._objects,e=t.length,n=this.nCachedObjects_,r=this._indicesByUUID,i=this._bindings,a=i.length,o=0,s=arguments.length;o!==s;++o){var c=arguments[o],l=c.uuid,h=r[l];if(void 0!==h)if(delete r[l],h<n){var u=--n,p=t[u],d=t[y=--e];r[p.uuid]=h,t[h]=p,r[d.uuid]=u,t[u]=d,t.pop();for(var f=0,m=a;f!==m;++f){var g=(x=i[f])[u],v=x[y];x[h]=g,x[u]=v,x.pop()}}else{var y;for(r[(d=t[y=--e]).uuid]=h,t[h]=d,t.pop(),f=0,m=a;f!==m;++f){var x;(x=i[f])[h]=x[y],x.pop()}}}this.nCachedObjects_=n},subscribe_:function(t,e){var n=this._bindingsIndicesByPath,r=n[t],i=this._bindings;if(void 0!==r)return i[r];var a=this._paths,o=this._parsedPaths,s=this._objects,c=s.length,l=this.nCachedObjects_,h=new Array(c);r=i.length,n[t]=r,a.push(t),o.push(e),i.push(h);for(var u=l,p=s.length;u!==p;++u){var d=s[u];h[u]=new ta(d,t,e)}return h},unsubscribe_:function(t){var e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){var r=this._paths,i=this._parsedPaths,a=this._bindings,o=a.length-1,s=a[o];e[t[o]]=n,a[n]=s,a.pop(),i[n]=i[o],i.pop(),r[n]=r[o],r.pop()}}}),Object.assign(na.prototype,{play:function(){return this._mixer._activateAction(this),this},stop:function(){return this._mixer._deactivateAction(this),this.reset()},reset:function(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()},isRunning:function(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)},isScheduled:function(){return this._mixer._isActiveAction(this)},startAt:function(t){return this._startTime=t,this},setLoop:function(t,e){return this.loop=t,this.repetitions=e,this},setEffectiveWeight:function(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()},getEffectiveWeight:function(){return this._effectiveWeight},fadeIn:function(t){return this._scheduleFading(t,0,1)},fadeOut:function(t){return this._scheduleFading(t,1,0)},crossFadeFrom:function(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){var r=this._clip.duration,i=t._clip.duration,a=i/r,o=r/i;t.warp(1,a,e),this.warp(o,1,e)}return this},crossFadeTo:function(t,e,n){return t.crossFadeFrom(this,e,n)},stopFading:function(){var t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this},setEffectiveTimeScale:function(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()},getEffectiveTimeScale:function(){return this._effectiveTimeScale},setDuration:function(t){return this.timeScale=this._clip.duration/t,this.stopWarping()},syncWith:function(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()},halt:function(t){return this.warp(this._effectiveTimeScale,0,t)},warp:function(t,e,n){var r=this._mixer,i=r.time,a=this._timeScaleInterpolant,o=this.timeScale;null===a&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);var s=a.parameterPositions,c=a.sampleValues;return s[0]=i,s[1]=i+n,c[0]=t/o,c[1]=e/o,this},stopWarping:function(){var t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this},getMixer:function(){return this._mixer},getClip:function(){return this._clip},getRoot:function(){return this._localRoot||this._mixer._root},_update:function(t,e,n,r){if(this.enabled){var i=this._startTime;if(null!==i){var a=(t-i)*n;if(a<0||0===n)return;this._startTime=null,e=n*a}e*=this._updateTimeScale(t);var o=this._updateTime(e),s=this._updateWeight(t);if(s>0)for(var c=this._interpolants,l=this._propertyBindings,h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(r,s)}else this._updateWeight(t)},_updateWeight:function(t){var e=0;if(this.enabled){e=this.weight;var n=this._weightInterpolant;if(null!==n){var r=n.evaluate(t)[0];e*=r,t>n.parameterPositions[1]&&(this.stopFading(),0===r&&(this.enabled=!1))}}return this._effectiveWeight=e,e},_updateTimeScale:function(t){var e=0;if(!this.paused){e=this.timeScale;var n=this._timeScaleInterpolant;null!==n&&(e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e))}return this._effectiveTimeScale=e,e},_updateTime:function(t){var e=this.time+t,n=this._clip.duration,r=this.loop,i=this._loopCount,a=2202===r;if(0===t)return-1===i?e:a&&1==(1&i)?n-e:e;if(2200===r){-1===i&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(e>=n)e=n;else{if(!(e<0)){this.time=e;break t}e=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=e,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===i&&(t>=0?(i=0,this._setEndings(!0,0===this.repetitions,a)):this._setEndings(0===this.repetitions,!0,a)),e>=n||e<0){var o=Math.floor(e/n);e-=n*o,i+=Math.abs(o);var s=this.repetitions-i;if(s<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,e=t>0?n:0,this.time=e,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===s){var c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=e,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=e;if(a&&1==(1&i))return n-e}return e},_setEndings:function(t,e,n){var r=this._interpolantSettings;n?(r.endingStart=2401,r.endingEnd=2401):(r.endingStart=t?this.zeroSlopeAtStart?2401:2400:2402,r.endingEnd=e?this.zeroSlopeAtEnd?2401:2400:2402)},_scheduleFading:function(t,e,n){var r=this._mixer,i=r.time,a=this._weightInterpolant;null===a&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);var o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=e,o[1]=i+t,s[1]=n,this}}),ra.prototype=Object.assign(Object.create(n.prototype),{constructor:ra,_bindAction:function(t,e){var n=t._localRoot||this._root,r=t._clip.tracks,i=r.length,a=t._propertyBindings,o=t._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];void 0===l&&(l={},c[s]=l);for(var h=0;h!==i;++h){var u=r[h],p=u.name,d=l[p];if(void 0!==d)a[h]=d;else{if(void 0!==(d=a[h])){null===d._cacheIndex&&(++d.referenceCount,this._addInactiveBinding(d,s,p));continue}var f=e&&e._propertyBindings[h].binding.parsedPath;++(d=new Ki(ta.create(n,p,f),u.ValueTypeName,u.getValueSize())).referenceCount,this._addInactiveBinding(d,s,p),a[h]=d}o[h].resultBuffer=d.buffer}},_activateAction:function(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){var e=(t._localRoot||this._root).uuid,n=t._clip.uuid,r=this._actionsByClip[n];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,n,e)}for(var i=t._propertyBindings,a=0,o=i.length;a!==o;++a){var s=i[a];0==s.useCount++&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}},_deactivateAction:function(t){if(this._isActiveAction(t)){for(var e=t._propertyBindings,n=0,r=e.length;n!==r;++n){var i=e[n];0==--i.useCount&&(i.restoreOriginalState(),this._takeBackBinding(i))}this._takeBackAction(t)}},_initMemoryManager:function(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;var t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}},_isActiveAction:function(t){var e=t._cacheIndex;return null!==e&&e<this._nActiveActions},_addInactiveAction:function(t,e,n){var r=this._actions,i=this._actionsByClip,a=i[e];if(void 0===a)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,i[e]=a;else{var o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=r.length,r.push(t),a.actionByRoot[n]=t},_removeInactiveAction:function(t){var e=this._actions,n=e[e.length-1],r=t._cacheIndex;n._cacheIndex=r,e[r]=n,e.pop(),t._cacheIndex=null;var i=t._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=t._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),t._byClipCacheIndex=null,delete o.actionByRoot[(t._localRoot||this._root).uuid],0===s.length&&delete a[i],this._removeInactiveBindingsForAction(t)},_removeInactiveBindingsForAction:function(t){for(var e=t._propertyBindings,n=0,r=e.length;n!==r;++n){var i=e[n];0==--i.referenceCount&&this._removeInactiveBinding(i)}},_lendAction:function(t){var e=this._actions,n=t._cacheIndex,r=this._nActiveActions++,i=e[r];t._cacheIndex=r,e[r]=t,i._cacheIndex=n,e[n]=i},_takeBackAction:function(t){var e=this._actions,n=t._cacheIndex,r=--this._nActiveActions,i=e[r];t._cacheIndex=r,e[r]=t,i._cacheIndex=n,e[n]=i},_addInactiveBinding:function(t,e,n){var r=this._bindingsByRootAndName,i=r[e],a=this._bindings;void 0===i&&(i={},r[e]=i),i[n]=t,t._cacheIndex=a.length,a.push(t)},_removeInactiveBinding:function(t){var e=this._bindings,n=t.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=e[e.length-1],c=t._cacheIndex;s._cacheIndex=c,e[c]=s,e.pop(),delete o[i],0===Object.keys(o).length&&delete a[r]},_lendBinding:function(t){var e=this._bindings,n=t._cacheIndex,r=this._nActiveBindings++,i=e[r];t._cacheIndex=r,e[r]=t,i._cacheIndex=n,e[n]=i},_takeBackBinding:function(t){var e=this._bindings,n=t._cacheIndex,r=--this._nActiveBindings,i=e[r];t._cacheIndex=r,e[r]=t,i._cacheIndex=n,e[n]=i},_lendControlInterpolant:function(){var t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return void 0===n&&((n=new Nr(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer)).__cacheIndex=e,t[e]=n),n},_takeBackControlInterpolant:function(t){var e=this._controlInterpolants,n=t.__cacheIndex,r=--this._nActiveControlInterpolants,i=e[r];t.__cacheIndex=r,e[r]=t,i.__cacheIndex=n,e[n]=i},_controlInterpolantsResultBuffer:new Float32Array(1),clipAction:function(t,e){var n=e||this._root,r=n.uuid,i="string"==typeof t?kr.findByName(n,t):t,a=null!==i?i.uuid:t,o=this._actionsByClip[a],s=null;if(void 0!==o){var c=o.actionByRoot[r];if(void 0!==c)return c;s=o.knownActions[0],null===i&&(i=s._clip)}if(null===i)return null;var l=new na(this,i,e);return this._bindAction(l,s),this._addInactiveAction(l,a,r),l},existingAction:function(t,e){var n=e||this._root,r=n.uuid,i="string"==typeof t?kr.findByName(n,t):t,a=i?i.uuid:t,o=this._actionsByClip[a];return void 0!==o&&o.actionByRoot[r]||null},stopAllAction:function(){var t=this._actions,e=this._nActiveActions,n=this._bindings,r=this._nActiveBindings;this._nActiveActions=0,this._nActiveBindings=0;for(var i=0;i!==e;++i)t[i].reset();for(i=0;i!==r;++i)n[i].useCount=0;return this},update:function(t){t*=this.timeScale;for(var e=this._actions,n=this._nActiveActions,r=this.time+=t,i=Math.sign(t),a=this._accuIndex^=1,o=0;o!==n;++o)e[o]._update(r,t,i,a);var s=this._bindings,c=this._nActiveBindings;for(o=0;o!==c;++o)s[o].apply(a);return this},getRoot:function(){return this._root},uncacheClip:function(t){var e=this._actions,n=t.uuid,r=this._actionsByClip,i=r[n];if(void 0!==i){for(var a=i.knownActions,o=0,s=a.length;o!==s;++o){var c=a[o];this._deactivateAction(c);var l=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=l,e[l]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}},uncacheRoot:function(t){var e=t.uuid,n=this._actionsByClip;for(var r in n){var i=n[r].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}var a=this._bindingsByRootAndName[e];if(void 0!==a)for(var o in a){var s=a[o];s.restoreOriginalState(),this._removeInactiveBinding(s)}},uncacheAction:function(t,e){var n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}}),ia.prototype.clone=function(){return new ia(void 0===this.value.clone?this.value:this.value.clone())},aa.prototype=Object.assign(Object.create(qe.prototype),{constructor:aa,isInstancedInterleavedBuffer:!0,copy:function(t){return qe.prototype.copy.call(this,t),this.meshPerAttribute=t.meshPerAttribute,this}}),Object.assign(oa.prototype,{linePrecision:1,set:function(t,e){this.ray.set(t,e)},setFromCamera:function(t,e){e&&e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e&&e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type.")},intersectObject:function(t,e,n){var r=n||[];return ca(t,this,r,e),r.sort(sa),r},intersectObjects:function(t,e,n){var r=n||[];if(!1===Array.isArray(t))return console.warn("THREE.Raycaster.intersectObjects: objects is not an Array."),r;for(var i=0,a=t.length;i<a;i++)ca(t[i],this,r,e);return r.sort(sa),r}}),Object.assign(la.prototype,{set:function(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this},makeSafe:function(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this},setFromVector3:function(t){return this.setFromCartesianCoords(t.x,t.y,t.z)},setFromCartesianCoords:function(e,n,r){return this.radius=Math.sqrt(e*e+n*n+r*r),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(t.clamp(n/this.radius,-1,1))),this}}),Object.assign(ha.prototype,{set:function(t,e,n){return this.radius=t,this.theta=e,this.y=n,this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this},setFromVector3:function(t){return this.setFromCartesianCoords(t.x,t.y,t.z)},setFromCartesianCoords:function(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}});var nl=new a;Object.assign(ua.prototype,{set:function(t,e){return this.min.copy(t),this.max.copy(e),this},setFromPoints:function(t){this.makeEmpty();for(var e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this},setFromCenterAndSize:function(t,e){var n=nl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.min.copy(t.min),this.max.copy(t.max),this},makeEmpty:function(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this},isEmpty:function(){return this.max.x<this.min.x||this.max.y<this.min.y},getCenter:function(t){return void 0===t&&(console.warn("THREE.Box2: .getCenter() target is now required"),t=new a),this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)},getSize:function(t){return void 0===t&&(console.warn("THREE.Box2: .getSize() target is now required"),t=new a),this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)},expandByPoint:function(t){return this.min.min(t),this.max.max(t),this},expandByVector:function(t){return this.min.sub(t),this.max.add(t),this},expandByScalar:function(t){return this.min.addScalar(-t),this.max.addScalar(t),this},containsPoint:function(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)},containsBox:function(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y},getParameter:function(t,e){return void 0===e&&(console.warn("THREE.Box2: .getParameter() target is now required"),e=new a),e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))},
intersectsBox:function(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)},clampPoint:function(t,e){return void 0===e&&(console.warn("THREE.Box2: .clampPoint() target is now required"),e=new a),e.copy(t).clamp(this.min,this.max)},distanceToPoint:function(t){return nl.copy(t).clamp(this.min,this.max).sub(t).length()},intersect:function(t){return this.min.max(t.min),this.max.min(t.max),this},union:function(t){return this.min.min(t.min),this.max.max(t.max),this},translate:function(t){return this.min.add(t),this.max.add(t),this},equals:function(t){return t.min.equals(this.min)&&t.max.equals(this.max)}});var rl=new c,il=new c;Object.assign(pa.prototype,{set:function(t,e){return this.start.copy(t),this.end.copy(e),this},clone:function(){return(new this.constructor).copy(this)},copy:function(t){return this.start.copy(t.start),this.end.copy(t.end),this},getCenter:function(t){return void 0===t&&(console.warn("THREE.Line3: .getCenter() target is now required"),t=new c),t.addVectors(this.start,this.end).multiplyScalar(.5)},delta:function(t){return void 0===t&&(console.warn("THREE.Line3: .delta() target is now required"),t=new c),t.subVectors(this.end,this.start)},distanceSq:function(){return this.start.distanceToSquared(this.end)},distance:function(){return this.start.distanceTo(this.end)},at:function(t,e){return void 0===e&&(console.warn("THREE.Line3: .at() target is now required"),e=new c),this.delta(e).multiplyScalar(t).add(this.start)},closestPointToPointParameter:function(e,n){rl.subVectors(e,this.start),il.subVectors(this.end,this.start);var r=il.dot(il),i=il.dot(rl)/r;return n&&(i=t.clamp(i,0,1)),i},closestPointToPoint:function(t,e,n){var r=this.closestPointToPointParameter(t,e);return void 0===n&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new c),this.delta(n).multiplyScalar(r).add(this.start)},applyMatrix4:function(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this},equals:function(t){return t.start.equals(this.start)&&t.end.equals(this.end)}}),da.prototype=Object.create(v.prototype),da.prototype.constructor=da,da.prototype.isImmediateRenderObject=!0;var al=new c,ol=new c,sl=new l,cl=["a","b","c"];fa.prototype=Object.create(rn.prototype),fa.prototype.constructor=fa,fa.prototype.update=function(){this.object.updateMatrixWorld(!0),sl.getNormalMatrix(this.object.matrixWorld);var t=this.object.matrixWorld,e=this.geometry.attributes.position,n=this.object.geometry;if(n&&n.isGeometry)for(var r=n.vertices,i=n.faces,a=0,o=0,s=i.length;o<s;o++)for(var c=i[o],l=0,h=c.vertexNormals.length;l<h;l++){var u=r[c[cl[l]]],p=c.vertexNormals[l];al.copy(u).applyMatrix4(t),ol.copy(p).applyMatrix3(sl).normalize().multiplyScalar(this.size).add(al),e.setXYZ(a,al.x,al.y,al.z),a+=1,e.setXYZ(a,ol.x,ol.y,ol.z),a+=1}else if(n&&n.isBufferGeometry){var d=n.attributes.position,f=n.attributes.normal;for(a=0,l=0,h=d.count;l<h;l++)al.set(d.getX(l),d.getY(l),d.getZ(l)).applyMatrix4(t),ol.set(f.getX(l),f.getY(l),f.getZ(l)),ol.applyMatrix3(sl).normalize().multiplyScalar(this.size).add(al),e.setXYZ(a,al.x,al.y,al.z),a+=1,e.setXYZ(a,ol.x,ol.y,ol.z),a+=1}e.needsUpdate=!0};var ll=new c;ma.prototype=Object.create(v.prototype),ma.prototype.constructor=ma,ma.prototype.dispose=function(){this.cone.geometry.dispose(),this.cone.material.dispose()},ma.prototype.update=function(){this.light.updateMatrixWorld();var t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ll.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ll),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)};var hl=new c,ul=new f,pl=new f;ga.prototype=Object.create(rn.prototype),ga.prototype.constructor=ga,ga.prototype.updateMatrixWorld=function(t){var e=this.bones,n=this.geometry,r=n.getAttribute("position");pl.getInverse(this.root.matrixWorld);for(var i=0,a=0;i<e.length;i++){var o=e[i];o.parent&&o.parent.isBone&&(ul.multiplyMatrices(pl,o.matrixWorld),hl.setFromMatrixPosition(ul),r.setXYZ(a,hl.x,hl.y,hl.z),ul.multiplyMatrices(pl,o.parent.matrixWorld),hl.setFromMatrixPosition(ul),r.setXYZ(a+1,hl.x,hl.y,hl.z),a+=2)}n.getAttribute("position").needsUpdate=!0,v.prototype.updateMatrixWorld.call(this,t)},va.prototype=Object.create(q.prototype),va.prototype.constructor=va,va.prototype.dispose=function(){this.geometry.dispose(),this.material.dispose()},va.prototype.update=function(){void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)},ya.prototype=Object.create(nn.prototype),ya.prototype.constructor=ya,ya.prototype.update=function(){if(this.scale.set(.5*this.light.width,.5*this.light.height,1),void 0!==this.color)this.material.color.set(this.color),this.children[0].material.color.set(this.color);else{this.material.color.copy(this.light.color).multiplyScalar(this.light.intensity);var t=this.material.color,e=Math.max(t.r,t.g,t.b);e>1&&t.multiplyScalar(1/e),this.children[0].material.color.copy(this.material.color)}},ya.prototype.dispose=function(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()};var dl=new c,fl=new E,ml=new E;xa.prototype=Object.create(v.prototype),xa.prototype.constructor=xa,xa.prototype.dispose=function(){this.children[0].geometry.dispose(),this.children[0].material.dispose()},xa.prototype.update=function(){var t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{var e=t.geometry.getAttribute("color");fl.copy(this.light.color),ml.copy(this.light.groundColor);for(var n=0,r=e.count;n<r;n++){var i=n<r/2?fl:ml;e.setXYZ(n,i.r,i.g,i.b)}e.needsUpdate=!0}t.lookAt(dl.setFromMatrixPosition(this.light.matrixWorld).negate())},ba.prototype=Object.create(q.prototype),ba.prototype.constructor=ba,ba.prototype.dispose=function(){this.geometry.dispose(),this.material.dispose()},ba.prototype.onBeforeRender=function(){this.position.copy(this.lightProbe.position),this.scale.set(1,1,1).multiplyScalar(this.size),this.material.uniforms.intensity.value=this.lightProbe.intensity},wa.prototype=Object.assign(Object.create(rn.prototype),{constructor:wa,copy:function(t){return rn.prototype.copy.call(this,t),this.geometry.copy(t.geometry),this.material.copy(t.material),this},clone:function(){return(new this.constructor).copy(this)}}),_a.prototype=Object.create(rn.prototype),_a.prototype.constructor=_a,Ma.prototype=Object.create(nn.prototype),Ma.prototype.constructor=Ma,Ma.prototype.update=function(){function e(t,e,i,o){var s=(e-t)/i;for(m.setXYZ(p,0,0,0),d++,n=t;n<e;n+=s)r=p+d,m.setXYZ(r,Math.sin(n)*a,0,Math.cos(n)*a),m.setXYZ(r+1,Math.sin(Math.min(n+s,e))*a,0,Math.cos(Math.min(n+s,e))*a),m.setXYZ(r+2,0,0,0),d+=3;f.addGroup(p,d,o),p+=d,d=0}var n,r,i=this.audio,a=this.range,o=this.divisionsInnerAngle,s=this.divisionsOuterAngle,c=t.degToRad(i.panner.coneInnerAngle),l=t.degToRad(i.panner.coneOuterAngle),h=c/2,u=l/2,p=0,d=0,f=this.geometry,m=f.attributes.position;f.clearGroups(),e(-u,-h,s,0),e(-h,h,o,1),e(h,u,s,0),m.needsUpdate=!0,c===l&&(this.material[0].visible=!1)},Ma.prototype.dispose=function(){this.geometry.dispose(),this.material[0].dispose(),this.material[1].dispose()};var gl=new c,vl=new c,yl=new l;Sa.prototype=Object.create(rn.prototype),Sa.prototype.constructor=Sa,Sa.prototype.update=function(){this.object.updateMatrixWorld(!0),yl.getNormalMatrix(this.object.matrixWorld);for(var t=this.object.matrixWorld,e=this.geometry.attributes.position,n=this.object.geometry,r=n.vertices,i=n.faces,a=0,o=0,s=i.length;o<s;o++){var c=i[o],l=c.normal;gl.copy(r[c.a]).add(r[c.b]).add(r[c.c]).divideScalar(3).applyMatrix4(t),vl.copy(l).applyMatrix3(yl).normalize().multiplyScalar(this.size).add(gl),e.setXYZ(a,gl.x,gl.y,gl.z),a+=1,e.setXYZ(a,vl.x,vl.y,vl.z),a+=1}e.needsUpdate=!0};var xl=new c,bl=new c,wl=new c;Ta.prototype=Object.create(v.prototype),Ta.prototype.constructor=Ta,Ta.prototype.dispose=function(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()},Ta.prototype.update=function(){xl.setFromMatrixPosition(this.light.matrixWorld),bl.setFromMatrixPosition(this.light.target.matrixWorld),wl.subVectors(bl,xl),this.lightPlane.lookAt(bl),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(bl),this.targetLine.scale.z=wl.length()};var _l=new c,Ml=new et;Ea.prototype=Object.create(rn.prototype),Ea.prototype.constructor=Ea,Ea.prototype.update=function(){var t=this.geometry,e=this.pointMap;Ml.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Aa("c",e,t,Ml,0,0,-1),Aa("t",e,t,Ml,0,0,1),Aa("n1",e,t,Ml,-1,-1,-1),Aa("n2",e,t,Ml,1,-1,-1),Aa("n3",e,t,Ml,-1,1,-1),Aa("n4",e,t,Ml,1,1,-1),Aa("f1",e,t,Ml,-1,-1,1),Aa("f2",e,t,Ml,1,-1,1),Aa("f3",e,t,Ml,-1,1,1),Aa("f4",e,t,Ml,1,1,1),Aa("u1",e,t,Ml,.7,1.1,-1),Aa("u2",e,t,Ml,-.7,1.1,-1),Aa("u3",e,t,Ml,0,2,-1),Aa("cf1",e,t,Ml,-1,0,1),Aa("cf2",e,t,Ml,1,0,1),Aa("cf3",e,t,Ml,0,-1,1),Aa("cf4",e,t,Ml,0,1,1),Aa("cn1",e,t,Ml,-1,0,-1),Aa("cn2",e,t,Ml,1,0,-1),Aa("cn3",e,t,Ml,0,-1,-1),Aa("cn4",e,t,Ml,0,1,-1),t.getAttribute("position").needsUpdate=!0};var Sl=new x;La.prototype=Object.create(rn.prototype),La.prototype.constructor=La,La.prototype.update=function(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&Sl.setFromObject(this.object),!Sl.isEmpty()){var e=Sl.min,n=Sl.max,r=this.geometry.attributes.position,i=r.array;i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=e.x,i[4]=n.y,i[5]=n.z,i[6]=e.x,i[7]=e.y,i[8]=n.z,i[9]=n.x,i[10]=e.y,i[11]=n.z,i[12]=n.x,i[13]=n.y,i[14]=e.z,i[15]=e.x,i[16]=n.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=n.x,i[22]=e.y,i[23]=e.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}},La.prototype.setFromObject=function(t){return this.object=t,this.update(),this},La.prototype.copy=function(t){return rn.prototype.copy.call(this,t),this.object=t.object,this},La.prototype.clone=function(){return(new this.constructor).copy(this)},Ra.prototype=Object.create(rn.prototype),Ra.prototype.constructor=Ra,Ra.prototype.updateMatrixWorld=function(t){var e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),v.prototype.updateMatrixWorld.call(this,t))},Pa.prototype=Object.create(nn.prototype),Pa.prototype.constructor=Pa,Pa.prototype.updateMatrixWorld=function(t){var e=-this.plane.constant;Math.abs(e)<1e-8&&(e=1e-8),this.scale.set(.5*this.size,.5*this.size,e),this.children[0].material.side=e<0?1:0,this.lookAt(this.plane.normal),v.prototype.updateMatrixWorld.call(this,t)};var Tl,El,Al=new c;Ca.prototype=Object.create(v.prototype),Ca.prototype.constructor=Ca,Ca.prototype.setDirection=function(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Al.set(t.z,0,-t.x).normalize();var e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Al,e)}},Ca.prototype.setLength=function(t,e,n){void 0===e&&(e=.2*t),void 0===n&&(n=.2*e),this.line.scale.set(1,Math.max(0,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()},Ca.prototype.setColor=function(t){this.line.material.color.set(t),this.cone.material.color.set(t)},Ca.prototype.copy=function(t){return v.prototype.copy.call(this,t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this},Ca.prototype.clone=function(){return(new this.constructor).copy(this)},Oa.prototype=Object.create(rn.prototype),Oa.prototype.constructor=Oa,ei.create=function(t,e){return console.log("THREE.Curve.create() has been deprecated"),t.prototype=Object.create(ei.prototype),t.prototype.constructor=t,t.prototype.getPoint=e,t},Object.assign(gi.prototype,{createPointsGeometry:function(t){console.warn("THREE.CurvePath: .createPointsGeometry() has been removed. Use new THREE.Geometry().setFromPoints( points ) instead.");var e=this.getPoints(t);return this.createGeometry(e)},createSpacedPointsGeometry:function(t){console.warn("THREE.CurvePath: .createSpacedPointsGeometry() has been removed. Use new THREE.Geometry().setFromPoints( points ) instead.");var e=this.getSpacedPoints(t);return this.createGeometry(e)},createGeometry:function(t){console.warn("THREE.CurvePath: .createGeometry() has been removed. Use new THREE.Geometry().setFromPoints( points ) instead.");for(var e=new J,n=0,r=t.length;n<r;n++){var i=t[n];e.vertices.push(new c(i.x,i.y,i.z||0))}return e}}),Object.assign(vi.prototype,{fromPoints:function(t){console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(t)}}),Da.prototype=Object.create(ai.prototype),Na.prototype=Object.create(ai.prototype),Ia.prototype=Object.create(ai.prototype),Object.assign(Ia.prototype,{initFromArray:function(){console.error("THREE.Spline: .initFromArray() has been removed.")},getControlPointsArray:function(){console.error("THREE.Spline: .getControlPointsArray() has been removed.")},reparametrizeByArcLength:function(){console.error("THREE.Spline: .reparametrizeByArcLength() has been removed.")}}),wa.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")},ga.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")},Object.assign(Xr.prototype,{extractUrlBase:function(t){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),Cc.extractUrlBase(t)}}),Object.assign(Ii.prototype,{setTexturePath:function(t){return console.warn("THREE.ObjectLoader: .setTexturePath() has been renamed to .setResourcePath()."),this.setResourcePath(t)}}),Object.assign(ua.prototype,{center:function(t){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(t)},empty:function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()},isIntersectionBox:function(t){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},size:function(t){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(t)}}),Object.assign(x.prototype,{center:function(t){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(t)},empty:function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()},isIntersectionBox:function(t){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},isIntersectionSphere:function(t){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)},size:function(t){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(t)}}),pa.prototype.center=function(t){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(t)},Object.assign(t,{random16:function(){return console.warn("THREE.Math: .random16() has been deprecated. Use Math.random() instead."),Math.random()},nearestPowerOfTwo:function(e){return console.warn("THREE.Math: .nearestPowerOfTwo() has been renamed to .floorPowerOfTwo()."),t.floorPowerOfTwo(e)},nextPowerOfTwo:function(e){return console.warn("THREE.Math: .nextPowerOfTwo() has been renamed to .ceilPowerOfTwo()."),t.ceilPowerOfTwo(e)}}),Object.assign(l.prototype,{flattenToArrayOffset:function(t,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},multiplyVector3:function(t){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)},multiplyVector3Array:function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")},applyToBuffer:function(t){return console.warn("THREE.Matrix3: .applyToBuffer() has been removed. Use matrix.applyToBufferAttribute( attribute ) instead."),this.applyToBufferAttribute(t)},applyToVector3Array:function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")}}),Object.assign(f.prototype,{extractPosition:function(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)},flattenToArrayOffset:function(t,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,e)},getPosition:function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),(new c).setFromMatrixColumn(this,3)},setRotationFromQuaternion:function(t){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(t)},multiplyToArray:function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")},multiplyVector3:function(t){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},multiplyVector4:function(t){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},multiplyVector3Array:function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")},rotateAxis:function(t){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),t.transformDirection(this)},crossVector:function(t){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)},translate:function(){console.error("THREE.Matrix4: .translate() has been removed.")},rotateX:function(){console.error("THREE.Matrix4: .rotateX() has been removed.")},rotateY:function(){console.error("THREE.Matrix4: .rotateY() has been removed.")},rotateZ:function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")},rotateByAxis:function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")},applyToBuffer:function(t){return console.warn("THREE.Matrix4: .applyToBuffer() has been removed. Use matrix.applyToBufferAttribute( attribute ) instead."),this.applyToBufferAttribute(t)},applyToVector3Array:function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")},makeFrustum:function(t,e,n,r,i,a){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(t,e,r,n,i,a)}}),ot.prototype.isIntersectionLine=function(t){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(t)},o.prototype.multiplyVector3=function(t){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),t.applyQuaternion(this)},Object.assign(S.prototype,{isIntersectionBox:function(t){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)},isIntersectionPlane:function(t){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(t)},isIntersectionSphere:function(t){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)}}),Object.assign(T.prototype,{area:function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()},barycoordFromPoint:function(t,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(t,e)},midpoint:function(t){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(t)},normal:function(t){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(t)},plane:function(t){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(t)}}),Object.assign(T,{barycoordFromPoint:function(t,e,n,r,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),T.getBarycoord(t,e,n,r,i)},normal:function(t,e,n,r){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),T.getNormal(t,e,n,r)}}),Object.assign(yi.prototype,{extractAllPoints:function(t){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(t)},extrude:function(t){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new er(this,t)},makeGeometry:function(t){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new pr(this,t)}}),Object.assign(a.prototype,{fromAttribute:function(t,e,n){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},distanceToManhattan:function(t){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},lengthManhattan:function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()}}),Object.assign(c.prototype,{setEulerFromRotationMatrix:function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")},setEulerFromQuaternion:function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")},getPositionFromMatrix:function(t){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(t)},getScaleFromMatrix:function(t){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(t)},getColumnFromMatrix:function(t,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,t)},applyProjection:function(t){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(t)},fromAttribute:function(t,e,n){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},distanceToManhattan:function(t){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)},lengthManhattan:function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()}}),Object.assign(u.prototype,{fromAttribute:function(t,e,n){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,e,n)},lengthManhattan:function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()}}),Object.assign(J.prototype,{computeTangents:function(){console.error("THREE.Geometry: .computeTangents() has been removed.")},computeLineDistances:function(){console.error("THREE.Geometry: .computeLineDistances() has been removed. Use THREE.Line.computeLineDistances() instead.")}}),Object.assign(v.prototype,{getChildByName:function(t){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(t)},renderDepth:function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")},translate:function(t,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,t)},getWorldRotation:function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")}}),Object.defineProperties(v.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(t){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=t}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}}),Object.defineProperties(Qe.prototype,{objects:{get:function(){return console.warn("THREE.LOD: .objects has been renamed to .levels."),this.levels}}}),Object.defineProperty($e.prototype,"useVertexTexture",{get:function(){console.warn("THREE.Skeleton: useVertexTexture has been removed.")},set:function(){console.warn("THREE.Skeleton: useVertexTexture has been removed.")}}),Ke.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")},Object.defineProperty(ei.prototype,"__arcLengthDivisions",{get:function(){return console.warn("THREE.Curve: .__arcLengthDivisions is now .arcLengthDivisions."),this.arcLengthDivisions},set:function(t){console.warn("THREE.Curve: .__arcLengthDivisions is now .arcLengthDivisions."),this.arcLengthDivisions=t}}),nt.prototype.setLens=function(t,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),void 0!==e&&(this.filmGauge=e),this.setFocalLength(t)},Object.defineProperties(xi.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(t){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=t}},shadowCameraLeft:{set:function(t){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=t}},shadowCameraRight:{set:function(t){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=t}},shadowCameraTop:{set:function(t){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=t}},shadowCameraBottom:{set:function(t){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=t}},shadowCameraNear:{set:function(t){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=t}},shadowCameraFar:{set:function(t){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=t}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(t){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=t}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(t){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=t}},shadowMapHeight:{set:function(t){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=t}}}),Object.defineProperties(D.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},copyIndicesArray:function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")}}),Object.assign(W.prototype,{addIndex:function(t){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(t)},addDrawCall:function(t,e,n){void 0!==n&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(t,e)},clearDrawCalls:function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()},computeTangents:function(){console.warn("THREE.BufferGeometry: .computeTangents() has been removed.")},computeOffsets:function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")}}),Object.defineProperties(W.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}}),Object.assign(nr.prototype,{getArrays:function(){console.error("THREE.ExtrudeBufferGeometry: .getArrays() has been removed.")},addShapeList:function(){console.error("THREE.ExtrudeBufferGeometry: .addShapeList() has been removed.")},addShape:function(){console.error("THREE.ExtrudeBufferGeometry: .addShape() has been removed.")}}),Object.defineProperties(ia.prototype,{dynamic:{set:function(){console.warn("THREE.Uniform: .dynamic has been removed. Use object.onBeforeRender() instead.")}},onUpdate:{value:function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this}}}),Object.defineProperties(C.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new E}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(t){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===t}}}),Object.defineProperties(Er.prototype,{metal:{get:function(){return console.warn("THREE.MeshPhongMaterial: .metal has been removed. Use THREE.MeshStandardMaterial instead."),!1},set:function(){console.warn("THREE.MeshPhongMaterial: .metal has been removed. Use THREE.MeshStandardMaterial instead")}}}),Object.defineProperties(tt.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(t){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=t}}}),Object.assign(je.prototype,{clearTarget:function(t,e,n,r){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(t),this.clear(e,n,r)},animate:function(t){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(t)},getCurrentRenderTarget:function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()},getMaxAnisotropy:function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()},getPrecision:function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision},resetGLState:function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()},supportsFloatTextures:function(){
return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")},supportsHalfFloatTextures:function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")},supportsStandardDerivatives:function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")},supportsCompressedTextureS3TC:function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")},supportsCompressedTexturePVRTC:function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")},supportsBlendMinMax:function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")},supportsVertexTextures:function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures},supportsInstancedArrays:function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")},enableScissorTest:function(t){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(t)},initMaterial:function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")},addPrePlugin:function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")},addPostPlugin:function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")},updateShadowMap:function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")},setFaceCulling:function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")},allocTextureUnit:function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")},setTexture:function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")},setTexture2D:function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")},setTextureCube:function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")},getActiveMipMapLevel:function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()}}),Object.defineProperties(je.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=t}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=t}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}}}),Object.defineProperties(Ne.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}}),Object.defineProperties(it.prototype,{activeCubeFace:{set:function(){console.warn("THREE.WebGLRenderTargetCube: .activeCubeFace has been removed. It is now the second parameter of WebGLRenderer.setRenderTarget().")}},activeMipMapLevel:{set:function(){console.warn("THREE.WebGLRenderTargetCube: .activeMipMapLevel has been removed. It is now the third parameter of WebGLRenderer.setRenderTarget().")}}}),Object.defineProperties(p.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=t}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=t}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=t}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=t}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(t){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=t}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(t){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=t}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(t){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=t}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(t){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=t}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(t){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=t}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(t){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=t}}}),Object.defineProperties(He.prototype,{standing:{set:function(){console.warn("THREE.WebVRManager: .standing has been removed.")}},userHeight:{set:function(){console.warn("THREE.WebVRManager: .userHeight has been removed.")}}}),Ji.prototype.load=function(t){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");var e=this;return(new Hi).load(t,function(t){e.setBuffer(t)}),this},Qi.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()},rt.prototype.updateCubeMap=function(t,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(t,e)};var Ll={merge:function(t,e,n){var r;console.warn("THREE.GeometryUtils: .merge() has been moved to Geometry. Use geometry.merge( geometry2, matrix, materialIndexOffset ) instead."),e.isMesh&&(e.matrixAutoUpdate&&e.updateMatrix(),r=e.matrix,e=e.geometry),t.merge(e,r,n)},center:function(t){return console.warn("THREE.GeometryUtils: .center() has been moved to Geometry. Use geometry.center() instead."),t.center()}};Ha.crossOrigin=void 0,Ha.loadTexture=function(t,e,n,r){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");var i=new ti;i.setCrossOrigin(this.crossOrigin);var a=i.load(t,n,void 0,r);return e&&(a.mapping=e),a},Ha.loadTextureCube=function(t,e,n,r){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");var i=new $r;i.setCrossOrigin(this.crossOrigin);var a=i.load(t,n,void 0,r);return e&&(a.mapping=e),a},Ha.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")},Ha.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};var Rl={createMultiMaterialObject:function(){console.error("THREE.SceneUtils has been moved to /examples/js/utils/SceneUtils.js")},detach:function(){console.error("THREE.SceneUtils has been moved to /examples/js/utils/SceneUtils.js")},attach:function(){console.error("THREE.SceneUtils has been moved to /examples/js/utils/SceneUtils.js")}};e.ACESFilmicToneMapping=5,e.AddEquation=100,e.AddOperation=2,e.AdditiveBlending=2,e.AlphaFormat=1021,e.AlwaysDepth=1,e.AlwaysStencilFunc=519,e.AmbientLight=Ri,e.AmbientLightProbe=Wi,e.AnimationClip=kr,e.AnimationLoader=Jr,e.AnimationMixer=ra,e.AnimationObjectGroup=ea,e.AnimationUtils=_c,e.ArcCurve=ri,e.ArrayCamera=Ge,e.ArrowHelper=Ca,e.Audio=Ji,e.AudioAnalyser=Qi,e.AudioContext=Bc,e.AudioListener=Yi,e.AudioLoader=Hi,e.AxesHelper=Oa,e.AxisHelper=function(t){return console.warn("THREE.AxisHelper has been renamed to THREE.AxesHelper."),new Oa(t)},e.BackSide=1,e.BasicDepthPacking=3200,e.BasicShadowMap=0,e.BinaryTextureLoader=function(t){return console.warn("THREE.BinaryTextureLoader has been renamed to THREE.DataTextureLoader."),new Qr(t)},e.Bone=tn,e.BooleanKeyframeTrack=Br,e.BoundingBoxHelper=function(t,e){return console.warn("THREE.BoundingBoxHelper has been deprecated. Creating a THREE.BoxHelper instead."),new La(t,e)},e.Box2=ua,e.Box3=x,e.Box3Helper=Ra,e.BoxBufferGeometry=Q,e.BoxGeometry=Z,e.BoxHelper=La,e.BufferAttribute=D,e.BufferGeometry=W,e.BufferGeometryLoader=Ni,e.ByteType=1010,e.Cache=Mc,e.Camera=et,e.CameraHelper=Ea,e.CanvasRenderer=function(){console.error("THREE.CanvasRenderer has been removed")},e.CanvasTexture=un,e.CatmullRomCurve3=ai,e.CineonToneMapping=4,e.CircleBufferGeometry=wr,e.CircleGeometry=br,e.ClampToEdgeWrapping=1001,e.Clock=Xi,e.ClosedSplineCurve3=Da,e.Color=E,e.ColorKeyframeTrack=Fr,e.CompressedTexture=hn,e.CompressedTextureLoader=Zr,e.ConeBufferGeometry=xr,e.ConeGeometry=yr,e.CubeCamera=rt,e.CubeGeometry=Z,e.CubeReflectionMapping=301,e.CubeRefractionMapping=302,e.CubeTexture=Mt,e.CubeTextureLoader=$r,e.CubeUVReflectionMapping=306,e.CubeUVRefractionMapping=307,e.CubicBezierCurve=li,e.CubicBezierCurve3=hi,e.CubicInterpolant=Dr,e.CullFaceBack=1,e.CullFaceFront=2,e.CullFaceFrontBack=3,e.CullFaceNone=0,e.Curve=ei,e.CurvePath=gi,e.CustomBlending=5,e.CylinderBufferGeometry=vr,e.CylinderGeometry=gr,e.Cylindrical=ha,e.DataTexture=at,e.DataTexture2DArray=St,e.DataTexture3D=Tt,e.DataTextureLoader=Qr,e.DecrementStencilOp=7683,e.DecrementWrapStencilOp=34056,e.DefaultLoadingManager=Sc,e.DepthFormat=1026,e.DepthStencilFormat=1027,e.DepthTexture=pn,e.DirectionalLight=Li,e.DirectionalLightHelper=Ta,e.DirectionalLightShadow=Ai,e.DiscreteInterpolant=Ir,e.DodecahedronBufferGeometry=Tn,e.DodecahedronGeometry=Sn,e.DoubleSide=2,e.DstAlphaFactor=206,e.DstColorFactor=208,e.DynamicBufferAttribute=function(t,e){return console.warn("THREE.DynamicBufferAttribute has been removed. Use new THREE.BufferAttribute().setDynamic( true ) instead."),new D(t,e).setDynamic(!0)},e.EdgesGeometry=mr,e.EdgesHelper=function(t,e){return console.warn("THREE.EdgesHelper has been removed. Use THREE.EdgesGeometry instead."),new rn(new mr(t.geometry),new en({color:void 0!==e?e:16777215}))},e.EllipseCurve=ni,e.EqualDepth=4,e.EqualStencilFunc=514,e.EquirectangularReflectionMapping=303,e.EquirectangularRefractionMapping=304,e.Euler=m,e.EventDispatcher=n,e.ExtrudeBufferGeometry=nr,e.ExtrudeGeometry=er,e.Face3=P,e.Face4=function(t,e,n,r,i,a,o){return console.warn("THREE.Face4 has been removed. A THREE.Face3 will be created instead."),new P(t,e,n,i,a,o)},e.FaceColors=1,e.FaceNormalsHelper=Sa,e.FileLoader=Yr,e.FlatShading=1,e.Float32Attribute=function(t,e){return console.warn("THREE.Float32Attribute has been removed. Use new THREE.Float32BufferAttribute() instead."),new H(t,e)},e.Float32BufferAttribute=H,e.Float64Attribute=function(t,e){return console.warn("THREE.Float64Attribute has been removed. Use new THREE.Float64BufferAttribute() instead."),new V(t,e)},e.Float64BufferAttribute=V,e.FloatType=1015,e.Fog=We,e.FogExp2=ke,e.Font=Fi,e.FontLoader=Ui,e.FrontFaceDirectionCCW=1,e.FrontFaceDirectionCW=0,e.FrontSide=0,e.Frustum=st,e.GammaEncoding=3007,e.Geometry=J,e.GeometryUtils=Ll,e.GreaterDepth=6,e.GreaterEqualDepth=5,e.GreaterEqualStencilFunc=518,e.GreaterStencilFunc=516,e.GridHelper=wa,e.Group=Fe,e.HalfFloatType=1016,e.HemisphereLight=bi,e.HemisphereLightHelper=xa,e.HemisphereLightProbe=ki,e.IcosahedronBufferGeometry=Mn,e.IcosahedronGeometry=_n,e.ImageBitmapLoader=zi,e.ImageLoader=Kr,e.ImageUtils=Ha,e.ImmediateRenderObject=da,e.IncrementStencilOp=7682,e.IncrementWrapStencilOp=34055,e.InstancedBufferAttribute=Di,e.InstancedBufferGeometry=Oi,e.InstancedInterleavedBuffer=aa,e.Int16Attribute=function(t,e){return console.warn("THREE.Int16Attribute has been removed. Use new THREE.Int16BufferAttribute() instead."),new B(t,e)},e.Int16BufferAttribute=B,e.Int32Attribute=function(t,e){return console.warn("THREE.Int32Attribute has been removed. Use new THREE.Int32BufferAttribute() instead."),new G(t,e)},e.Int32BufferAttribute=G,e.Int8Attribute=function(t,e){return console.warn("THREE.Int8Attribute has been removed. Use new THREE.Int8BufferAttribute() instead."),new N(t,e)},e.Int8BufferAttribute=N,e.IntType=1013,e.InterleavedBuffer=qe,e.InterleavedBufferAttribute=Xe,e.Interpolant=Or,e.InterpolateDiscrete=2300,e.InterpolateLinear=2301,e.InterpolateSmooth=2302,e.InvertStencilOp=5386,e.JSONLoader=function(){console.error("THREE.JSONLoader has been removed.")},e.KeepStencilOp=7680,e.KeyframeTrack=zr,e.LOD=Qe,e.LatheBufferGeometry=ur,e.LatheGeometry=hr,e.Layers=g,e.LensFlare=function(){console.error("THREE.LensFlare has been moved to /examples/js/objects/Lensflare.js")},e.LessDepth=2,e.LessEqualDepth=3,e.LessEqualStencilFunc=515,e.LessStencilFunc=513,e.Light=xi,e.LightProbe=ji,e.LightProbeHelper=ba,e.LightShadow=wi,e.Line=nn,e.Line3=pa,e.LineBasicMaterial=en,e.LineCurve=ui,e.LineCurve3=pi,e.LineDashedMaterial=Cr,e.LineLoop=an,e.LinePieces=1,e.LineSegments=rn,e.LineStrip=0,e.LinearEncoding=3e3,e.LinearFilter=1006,e.LinearInterpolant=Nr,e.LinearMipMapLinearFilter=1008,e.LinearMipMapNearestFilter=1007,e.LinearMipmapLinearFilter=1008,e.LinearMipmapNearestFilter=1007,e.LinearToneMapping=1,e.Loader=Xr,e.LoaderUtils=Cc,e.LoadingManager=qr,e.LogLuvEncoding=3003,e.LoopOnce=2200,e.LoopPingPong=2202,e.LoopRepeat=2201,e.LuminanceAlphaFormat=1025,e.LuminanceFormat=1024,e.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},e.Material=C,e.MaterialLoader=Ci,e.Math=t,e.Matrix3=l,e.Matrix4=f,e.MaxEquation=104,e.Mesh=q,e.MeshBasicMaterial=O,e.MeshDepthMaterial=Oe,e.MeshDistanceMaterial=De,e.MeshFaceMaterial=function(t){return console.warn("THREE.MeshFaceMaterial has been removed. Use an Array instead."),t},e.MeshLambertMaterial=Rr,e.MeshMatcapMaterial=Pr,e.MeshNormalMaterial=Lr,e.MeshPhongMaterial=Er,e.MeshPhysicalMaterial=Tr,e.MeshStandardMaterial=Sr,e.MeshToonMaterial=Ar,e.MinEquation=103,e.MirroredRepeatWrapping=1002,e.MixOperation=1,e.MultiMaterial=function(t){return void 0===t&&(t=[]),console.warn("THREE.MultiMaterial has been removed. Use an Array instead."),t.isMultiMaterial=!0,t.materials=t,t.clone=function(){return t.slice()},t},e.MultiplyBlending=4,e.MultiplyOperation=0,e.NearestFilter=1003,e.NearestMipMapLinearFilter=1005,e.NearestMipMapNearestFilter=1004,e.NearestMipmapLinearFilter=1005,e.NearestMipmapNearestFilter=1004,e.NeverDepth=0,e.NeverStencilFunc=512,e.NoBlending=0,e.NoColors=0,e.NoToneMapping=0,e.NormalBlending=1,e.NotEqualDepth=7,e.NotEqualStencilFunc=517,e.NumberKeyframeTrack=Gr,e.Object3D=v,e.ObjectLoader=Ii,e.ObjectSpaceNormalMap=1,e.OctahedronBufferGeometry=wn,e.OctahedronGeometry=bn,e.OneFactor=201,e.OneMinusDstAlphaFactor=207,e.OneMinusDstColorFactor=209,e.OneMinusSrcAlphaFactor=205,e.OneMinusSrcColorFactor=203,e.OrthographicCamera=Ei,e.PCFShadowMap=1,e.PCFSoftShadowMap=2,e.ParametricBufferGeometry=mn,e.ParametricGeometry=fn,e.Particle=function(t){return console.warn("THREE.Particle has been renamed to THREE.Sprite."),new Je(t)},e.ParticleBasicMaterial=function(t){return console.warn("THREE.ParticleBasicMaterial has been renamed to THREE.PointsMaterial."),new on(t)},e.ParticleSystem=function(t,e){return console.warn("THREE.ParticleSystem has been renamed to THREE.Points."),new sn(t,e)},e.ParticleSystemMaterial=function(t){return console.warn("THREE.ParticleSystemMaterial has been renamed to THREE.PointsMaterial."),new on(t)},e.Path=vi,e.PerspectiveCamera=nt,e.Plane=ot,e.PlaneBufferGeometry=ut,e.PlaneGeometry=ht,e.PlaneHelper=Pa,e.PointCloud=function(t,e){return console.warn("THREE.PointCloud has been renamed to THREE.Points."),new sn(t,e)},e.PointCloudMaterial=function(t){return console.warn("THREE.PointCloudMaterial has been renamed to THREE.PointsMaterial."),new on(t)},e.PointLight=Ti,e.PointLightHelper=va,e.Points=sn,e.PointsMaterial=on,e.PolarGridHelper=_a,e.PolyhedronBufferGeometry=vn,e.PolyhedronGeometry=gn,e.PositionalAudio=Zi,e.PositionalAudioHelper=Ma,e.PropertyBinding=ta,e.PropertyMixer=Ki,e.QuadraticBezierCurve=di,e.QuadraticBezierCurve3=fi,e.Quaternion=o,e.QuaternionKeyframeTrack=Hr,e.QuaternionLinearInterpolant=Ur,e.REVISION="108",e.RGBADepthPacking=3201,e.RGBAFormat=1023,e.RGBA_ASTC_10x10_Format=37819,e.RGBA_ASTC_10x5_Format=37816,e.RGBA_ASTC_10x6_Format=37817,e.RGBA_ASTC_10x8_Format=37818,e.RGBA_ASTC_12x10_Format=37820,e.RGBA_ASTC_12x12_Format=37821,e.RGBA_ASTC_4x4_Format=37808,e.RGBA_ASTC_5x4_Format=37809,e.RGBA_ASTC_5x5_Format=37810,e.RGBA_ASTC_6x5_Format=37811,e.RGBA_ASTC_6x6_Format=37812,e.RGBA_ASTC_8x5_Format=37813,e.RGBA_ASTC_8x6_Format=37814,e.RGBA_ASTC_8x8_Format=37815,e.RGBA_PVRTC_2BPPV1_Format=35843,e.RGBA_PVRTC_4BPPV1_Format=35842,e.RGBA_S3TC_DXT1_Format=33777,e.RGBA_S3TC_DXT3_Format=33778,e.RGBA_S3TC_DXT5_Format=33779,e.RGBDEncoding=3006,e.RGBEEncoding=3002,e.RGBEFormat=1023,e.RGBFormat=1022,e.RGBM16Encoding=3005,e.RGBM7Encoding=3004,e.RGB_ETC1_Format=36196,e.RGB_PVRTC_2BPPV1_Format=35841,e.RGB_PVRTC_4BPPV1_Format=35840,e.RGB_S3TC_DXT1_Format=33776,e.RawShaderMaterial=Mr,e.Ray=S,e.Raycaster=oa,e.RectAreaLight=Pi,e.RectAreaLightHelper=ya,e.RedFormat=1028,e.ReinhardToneMapping=2,e.RepeatWrapping=1e3,e.ReplaceStencilOp=7681,e.ReverseSubtractEquation=102,e.RingBufferGeometry=lr,e.RingGeometry=cr,e.Scene=y,e.SceneUtils=Rl,e.ShaderChunk=Es,e.ShaderLib=Ls,e.ShaderMaterial=tt,e.ShadowMaterial=_r,e.Shape=yi,e.ShapeBufferGeometry=dr,e.ShapeGeometry=pr,e.ShapePath=Bi,e.ShapeUtils=yc,e.ShortType=1011,e.Skeleton=$e,e.SkeletonHelper=ga,e.SkinnedMesh=Ke,e.SmoothShading=2,e.Sphere=_,e.SphereBufferGeometry=sr,e.SphereGeometry=or,e.Spherical=la,e.SphericalHarmonics3=Vi,e.SphericalReflectionMapping=305,e.Spline=Ia,e.SplineCurve=mi,e.SplineCurve3=Na,e.SpotLight=Mi,e.SpotLightHelper=ma,e.SpotLightShadow=_i,e.Sprite=Je,e.SpriteMaterial=Ye,e.SrcAlphaFactor=204,e.SrcAlphaSaturateFactor=210,e.SrcColorFactor=202,e.StereoCamera=qi,e.StringKeyframeTrack=Vr,e.SubtractEquation=101,e.SubtractiveBlending=3,e.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},e.TangentSpaceNormalMap=0,e.TetrahedronBufferGeometry=xn,e.TetrahedronGeometry=yn,e.TextBufferGeometry=ar,e.TextGeometry=ir,e.Texture=h,e.TextureLoader=ti,e.TorusBufferGeometry=Cn,e.TorusGeometry=Pn,e.TorusKnotBufferGeometry=Rn,e.TorusKnotGeometry=Ln,e.Triangle=T,e.TriangleFanDrawMode=2,e.TriangleStripDrawMode=1,e.TrianglesDrawMode=0,e.TubeBufferGeometry=An,e.TubeGeometry=En,e.UVMapping=300,e.Uint16Attribute=function(t,e){return console.warn("THREE.Uint16Attribute has been removed. Use new THREE.Uint16BufferAttribute() instead."),new F(t,e)},e.Uint16BufferAttribute=F,e.Uint32Attribute=function(t,e){return console.warn("THREE.Uint32Attribute has been removed. Use new THREE.Uint32BufferAttribute() instead."),new U(t,e)},e.Uint32BufferAttribute=U,e.Uint8Attribute=function(t,e){return console.warn("THREE.Uint8Attribute has been removed. Use new THREE.Uint8BufferAttribute() instead."),new I(t,e)},e.Uint8BufferAttribute=I,e.Uint8ClampedAttribute=function(t,e){return console.warn("THREE.Uint8ClampedAttribute has been removed. Use new THREE.Uint8ClampedBufferAttribute() instead."),new z(t,e)},e.Uint8ClampedBufferAttribute=z,e.Uncharted2ToneMapping=3,e.Uniform=ia,e.UniformsLib=As,e.UniformsUtils=bs,e.UnsignedByteType=1009,e.UnsignedInt248Type=1020,e.UnsignedIntType=1014,e.UnsignedShort4444Type=1017,e.UnsignedShort5551Type=1018,e.UnsignedShort565Type=1019,e.UnsignedShortType=1012,e.VSMShadowMap=3,e.Vector2=a,e.Vector3=c,e.Vector4=u,e.VectorKeyframeTrack=jr,e.Vertex=function(t,e,n){return console.warn("THREE.Vertex has been removed. Use THREE.Vector3 instead."),new c(t,e,n)},e.VertexColors=2,e.VertexNormalsHelper=fa,e.VideoTexture=ln,e.WebGLMultisampleRenderTarget=d,e.WebGLRenderTarget=p,e.WebGLRenderTargetCube=it,e.WebGLRenderer=je,e.WebGLUtils=Be,e.WireframeGeometry=dn,e.WireframeHelper=function(t,e){return console.warn("THREE.WireframeHelper has been removed. Use THREE.WireframeGeometry instead."),new rn(new dn(t.geometry),new en({color:void 0!==e?e:16777215}))},e.WrapAroundEnding=2402,e.XHRLoader=function(t){return console.warn("THREE.XHRLoader has been renamed to THREE.FileLoader."),new Yr(t)},e.ZeroCurvatureEnding=2400,e.ZeroFactor=200,e.ZeroSlopeEnding=2401,e.ZeroStencilOp=0,e.sRGBEncoding=3001,Object.defineProperty(e,"__esModule",{value:!0})},"object"===w(c)&&void 0!==t?o(c):"function"==typeof define&&n(3)?define(["exports"],o):o((a=a||self).THREE={}),c}n.r(e),n.d(e,"createScopedThreejs",function(){return _});var M=n(0),S=new WeakMap,T=function t(e){s(this,t),this.identifier=e.identifier,this.force=void 0===e.force?1:e.force,this.pageX=e.pageX||e.x,this.pageY=e.pageY||e.y,this.clientX=e.clientX||e.x,this.clientY=e.clientY||e.y,this.screenX=this.pageX,this.screenY=this.pageY},E=function(){function t(){s(this,t),S.set(this,{})}var e,n;return e=t,(n=[{key:"addEventListener",value:function(t,e){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=S.get(this);r||(r={},S.set(this,r)),r[t]||(r[t]=[]),r[t].push(e),n.capture,n.once,n.passive}},{key:"removeEventListener",value:function(t,e){var n=S.get(this);if(n){var r=n[t];if(r&&r.length>0)for(var i=r.length;i--;i>0)if(r[i]===e){r.splice(i,1);break}}}},{key:"dispatchEvent",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};"function"!=typeof t.preventDefault&&(t.preventDefault=function(){}),"function"!=typeof t.stopPropagation&&(t.stopPropagation=function(){});var e=S.get(this)[t.type];if(e)for(var n=0;n<e.length;n++)e[n](t)}},{key:"dispatchTouchEvent",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=i({},this),n={changedTouches:t.changedTouches.map(function(t){return new T(t)}),touches:t.touches.map(function(t){return new T(t)}),targetTouches:Array.prototype.slice.call(t.touches.map(function(t){return new T(t)})),timeStamp:t.timeStamp,target:e,currentTarget:e,type:t.type,cancelBubble:!1,cancelable:!1};this.dispatchEvent(n)}}])&&o(e.prototype,n),t}(),A=new WeakMap,L=new WeakMap,R=new WeakMap,P=function(t){function e(){var t;return function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),(t=i.call(this)).onabort=null,t.onerror=null,t.onload=null,t.onloadstart=null,t.onprogress=null,t.ontimeout=null,t.onloadend=null,t.onreadystatechange=null,t.readyState=0,t.response=null,t.responseText=null,t.responseType="text",t.dataType="string",t.responseXML=null,t.status=0,t.statusText="",t.upload={},t.withCredentials=!1,A.set(d(t),{"content-type":"application/x-www-form-urlencoded"}),L.set(d(t),{}),t}!function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),e&&h(t,e)}(e,t);var n,r,i=u(e);return n=e,(r=[{key:"abort",value:function(){var t=R.get(this);t&&t.abort()}},{key:"getAllResponseHeaders",value:function(){var t=L.get(this);return Object.keys(t).map(function(e){return"".concat(e,": ").concat(t[e])}).join("\n")}},{key:"getResponseHeader",value:function(t){return L.get(this)[t]}},{key:"open",value:function(t,n){this._method=t,this._url=n,g.call(this,e.OPENED)}},{key:"overrideMimeType",value:function(){}},{key:"send",value:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(this.readyState!==e.OPENED)throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");var r,i=this._url,a=A.get(this),o=this.responseType,s=this.dataType,c=v(i);"arraybuffer"===o||(r="utf8"),delete this.response,this.response=null;var l=function(n){var r=n.data,i=n.statusCode,a=n.header;if(i=void 0===i?200:i,"string"!=typeof r&&!(r instanceof ArrayBuffer))try{r=JSON.stringify(r)}catch(t){}t.status=i,a&&L.set(t,a),m.call(t,"loadstart"),g.call(t,e.HEADERS_RECEIVED),g.call(t,e.LOADING),t.response=r,r instanceof ArrayBuffer?Object.defineProperty(t,"responseText",{enumerable:!0,configurable:!0,get:function(){throw"InvalidStateError : responseType is "+this.responseType}}):t.responseText=r,g.call(t,e.DONE),m.call(t,"load"),m.call(t,"loadend")},h=function(e){var n=e.errMsg;-1!==n.indexOf("abort")?m.call(t,"abort"):m.call(t,"error",{message:n}),m.call(t,"loadend"),c&&console.warn(n)};if(c){var u=wx.getFileSystemManager(),p={filePath:i,success:l,fail:h};return r&&(p.encoding=r),void u.readFile(p)}wx.request({data:n,url:i,method:this._method,header:a,dataType:s,responseType:o,success:l,fail:h})}},{key:"setRequestHeader",value:function(t,e){var n=A.get(this);n[t]=e,A.set(this,n)}},{key:"addEventListener",value:function(t,e){var n=this;"function"==typeof e&&(this["on"+t]=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.target=t.target||n,e.call(n,t)})}},{key:"removeEventListener",value:function(t,e){this["on"+t]===e&&(this["on"+t]=null)}}])&&l(n.prototype,r),e}(E);P.UNSEND=0,P.OPENED=1,P.HEADERS_RECEIVED=2,P.LOADING=3,P.DONE=4}]));
},{isPage:false,isComponent:false,currentFile:'pages/visual/sub-package/components/ocr/threejs-miniprogram/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/utils/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={ERRORCODE:{PUBLIC:-1,PARAM_KEY_ERROR:-400001,NETWORK_ERROR:-502001,TEMPLATE_DATA_ERROR:-600001,ACTIVITY_DATA_ERROR:-600002,DYNAMIC_COMP_ERROR:-600003}}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/utils/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/visual/utils/_tool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={styleObjToString:function(t){return Object.keys(t).map((function(e){var n=e.replace(/([A-Z])/g,"-$1").toLowerCase();return t[e]?n+":"+t[e]+"!important":""})).join(";")}}}();
},{isPage:false,isComponent:false,currentFile:'pages/visual/utils/_tool.js'});$gwx36_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_0 || [];
function gz$gwx36_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doNothing'])
Z([3,'coupon-content scroll-view-stats'])
Z([[9],[[8],'coupon_id',[[6],[[7],[3,'drawCoupon']],[3,'projectId']]],[[8],'status',[[6],[[7],[3,'drawCoupon']],[3,'code']]]])
Z([3,'b_movie_krndnkqk_mv'])
Z([[7],[3,'tip']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_0=true;
var x=['./pages/visual/components/couponmodal/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_0_1()
var fE=_mz(z,'view',['bindtap',0,'class',1,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/components/couponmodal/_index.wxml'] = [$gwx36_XC_0, './pages/visual/components/couponmodal/_index.wxml'];else __wxAppCode__['pages/visual/components/couponmodal/_index.wxml'] = $gwx36_XC_0( './pages/visual/components/couponmodal/_index.wxml' );
	;__wxRoute = "pages/visual/components/couponmodal/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/components/couponmodal/_index.js";define("pages/visual/components/couponmodal/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(n=(a=u.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("./_constants"),n=require("../../../../scripts/date2"),o=(e=n)&&e.__esModule?e:{default:e};getApp().MovieComponent({properties:{drawCoupon:Object},lifetimes:{ready:function(){var e=this,t=this.properties.drawCoupon,n=t.couponList,i=t.code,a=void 0===i?99:i,u=t.button,s=(void 0===u?{}:u).btnText,p=void 0===s?"去使用":s,l=r.MESSAGE_MAP[a]&&r.MESSAGE_MAP[a][0]||r.MESSAGE_MAP[99][0],c=r.SUCCESS_COUPON_CODE.includes(a)?"success":"",d=r.TWO_LINE_MESSAGE.includes(a)?"two-line":"";Array.isArray(n)||(n=[]),n=n.map((function(t){return t.endTime=new o.default(parseInt(t.endTime)).toString("yyyy-MM-dd HH:mm:ss"),t.dealedValue=e.numberFormat(2===t.type?parseFloat(t.priceLimit):parseFloat(t.value),2),t.dealedType=r.COUPON_TYPE[t.type],t.value=parseFloat(t.value),t})),this.setData({couponList:n,btnText:p,tip:l,successCouponTip:c,twoLineTip:d})}},methods:{closeCouponModal:function(){this.triggerEvent("closecouponmodal")},dealRedirect:function(){var e=this.properties.drawCoupon.button,t=void 0===e?{}:e,r=(t.btnText,function(e,t){var r={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}(t,["btnText"]));this.triggerEvent("dealredirect",r)},numberFormat:function(e,r){var n=Number.parseFloat(e);if("number"!=typeof e||Number.isNaN(e))return null;if(n<=0)return 0;var o=""+e/100,i=o.split("."),a=t(i,2),u=a[0],s=a[1],p=void 0===s?0:s;return"number"==typeof r&&p&&(p=p.slice(0,r)),o=u+"."+p,0===parseInt(p,10)&&(o=u),o}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/components/couponmodal/_index.js'});require("pages/visual/components/couponmodal/_index.js");$gwx36_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_1 || [];
function gz$gwx36_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'config']],[3,'children']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'item']]],[[8],'mode',[1,'self']]],[[8],'l',[1,0]]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z([3,'rc0'])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_1=true;
var x=['./pages/visual/core/_coreindex.wxml','./_core.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,43)
var cI=_v()
_(r,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=_oz(z,3,aL,lK,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,2,aL,lK,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,228)
return tM
}
cI.wxXCkey=2
_2z(z,0,oJ,e,s,gg,cI,'item','index','index')
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_coreindex.wxml'] = [$gwx36_XC_1, './pages/visual/core/_coreindex.wxml'];else __wxAppCode__['pages/visual/core/_coreindex.wxml'] = $gwx36_XC_1( './pages/visual/core/_coreindex.wxml' );
	;__wxRoute = "pages/visual/core/_coreindex";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/core/_coreindex.js";define("pages/visual/core/_coreindex.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/utils"),i=((t=e)&&t.__esModule,getApp());i.systemInfoSync();i.MovieComponent({properties:{config:Object,visualListenActive:{type:Array,value:[]},isFix:Boolean,idBox:Object},methods:{coreBind:function(t){var e=t.currentTarget,i=t.target,n=t.type,r=(e||i).dataset,a=r.attr,s=a&&(a["catch"+n]||a["bind"+n]),c={name:s,event:t,dataset:r,isCatch:!!a["catch"+n]};s?this.triggerEvent("bind",c):this.triggerEvent("bind",{event:t,dataset:r})},onBind:function(t){var e=t.detail;e&&this.triggerEvent("bind",e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/core/_coreindex.js'});require("pages/visual/core/_coreindex.js");$gwx36_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_2 || [];
function gz$gwx36_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBind'])
Z(z[0])
Z([3,'onLifeCycle'])
Z([3,'onListenActiveChange'])
Z([[7],[3,'config']])
Z([3,'visualcore'])
Z([[7],[3,'idBox']])
Z([[7],[3,'isFix']])
Z([[2,'||'],[[7],[3,'visualListenActive']],[[4],[[5]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_2=true;
var x=['./pages/visual/core/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_2_1()
var cT=_mz(z,'core',['bind:bind',0,'catch:bind',1,'catch:life',1,'catch:listenActiveChange',2,'config',3,'id',4,'idBox',5,'isFix',6,'visualListenActive',7],[],e,s,gg)
_(r,cT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_index.wxml'] = [$gwx36_XC_2, './pages/visual/core/_index.wxml'];else __wxAppCode__['pages/visual/core/_index.wxml'] = $gwx36_XC_2( './pages/visual/core/_index.wxml' );
	;__wxRoute = "pages/visual/core/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/core/_index.js";define("pages/visual/core/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function n(t,e){var n={};for(var a in t)e.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(t,a)&&(n[a]=t[a]);return n}var a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},i=require("../scripts/jsvm/index"),o=require("../scripts/jsvm/utils/index"),c=require("../scripts/jsvm/store/index"),s=t(require("../../../scripts/utils")),u=require("../scripts/jsvm/utils/constants"),l=require("./_inline-data"),d=require("./_diff"),p=t(require("../../../scripts/cloud")),f=require("../utils/_constant"),v=getApp(),g=!v.$debug,h={},m=0,y=["created","attached","ready","moved","detached"],O=["created","attached","ready"],E=["onLoad","onShow"],C=function(t){return t&&"string"==typeof t?JSON.parse(t):t&&"object"==(void 0===t?"undefined":r(t))?t:null};v.MovieComponent({dynamicModuleData:"",properties:{idBox:{type:Object,observer:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function a(r,i){try{var o=e[r](i),c=o.value}catch(t){return void n(t)}if(!o.done)return Promise.resolve(c).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function r(){var i,o,c,u,l,d,h,m,y,O,E,b,D,S,_,M,R,P;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:i=t.tangramId,o=t.visualTplId,c=t.tplVersionId,u="",l=null,d=e.data,h=d.env,m=void 0===h?{}:h,y=d.isCacheData,O=m.tangramEnv,E=void 0,i&&o&&c?E="data":o&&c&&(E="tpl"),b=g,"tpl"===E?b=!1:"data"===E&&(b=O?"prod"===O:b),b&&"data"==E&&(u="tangram_visual|"+i,l=wx.getStorageSync(u)),D=e,S=function(t,e){return{dep:{},dom:C(e.ast.wxmlAst),hash:t,jscode:C(e.ast.jsAst),json:null,style:C(e.ast.wxssAst)}},_=function(t,n,a){b?e.dynamicModuleData=S(t+"."+n,a):a&&a.versionMap&&a.versionMap[n]&&Object.keys(a.versionMap[n]).length?e.dynamicModuleData=S(t+"."+n,a.versionMap[n]):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})},M=function(t,e){if(e)_(o,c,t),D.init();else{var r=(t.expires,t.enable,n(t,["expires","enable"]));y&&u&&l&&s.default.safeGet(l,"value")&&v.update(u,a({},l.value,{dynamicModule:r})),_(o,c,t),D.init()}},R=p.default.getCloudByEnv(b?"prod":"test"),b?(P=l&&s.default.safeGet(l,"value.dynamicModule"))?(M(P,!0),D.$page.loading&&D.$page.loading(!1)):R.collection("dynamic-module").doc(o+"."+c).get().then((function(t){t.data?(M(t.data),D.$page.loading&&D.$page.loading(!1)):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})})).catch((function(){D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})})):R.collection("dynamic-module").doc(o).watch({onChange:function(t){t.docs[0]?(M(t.docs[0]),D.$page.loading&&D.$page.loading(!1)):D.triggerEvent("handleNullData",{errCode:f.ERRORCODE.DYNAMIC_COMP_ERROR})},onError:function(t){D.triggerEvent("handleCatch",{err:t}),D.$page.loading&&D.$page.loading(!1)}});case 16:case"end":return r.stop()}}),r,e)})))()}},context:{type:Object||String,observer:function(t,e){var n=this;!function(t){"string"==typeof t?t!==e&&(t=JSON.parse(t||"{}"),n.setProps(t)):null!=t&&n.setProps(t)}(t)}},bindDynamicMessage:{type:null},env:{type:Object},isCacheData:{type:Boolean},isFix:Boolean},data:{config:{}},methods:{onBind:function(t){var e=t.detail,n=this[u.SCOPE];if(n&&e.name){var a=n.__get__?n.__get__("this"):n,r=e.name,i=e.event,o=e.dataset,c=e.isCatch,s=a[r]||n[r],l=this.$$currentEvent;if(l&&i){if(l.timeStamp==i.timeStamp&&l.type==i.type&&l.stop)return;l.timeStamp===i.timeStamp&&l.type===i.type||(this.$$currentEvent={timeStamp:i.timeStamp,type:i.type,stop:!1,selector:i.target.dataset.selector})}if(c&&i&&(this.$$currentEvent={timeStamp:i.timeStamp,type:i.type,stop:!0,selector:i.target.dataset.selector}),s){var d=o.selector,p=this[u.V_DOM]&&this[u.V_DOM].ctxPool[d]||o.ctx;o.param=p,p&&Object.keys(p).forEach((function(t){0===t.indexOf("data")&&(o[t.slice(4).toLowerCase()]=p[t])}));try{s.value?s.value.call(a,i,o):s.call(a,i,o)}catch(t){this.triggerEvent("handleCatch",{err:t})}}}this.triggerEvent("bind",e)},setProps:function(t){try{this._props=a({},this._props,t),this.init()}catch(t){this.triggerEvent("handleCatch",{err:t})}},init:function(){var t=this;!function(t){void 0===t[u.COMP_INDEX]&&(t[u.COMP_INDEX]=m++,h[t[u.COMP_INDEX]]={})}(this);var n=this;n[u.SCOPE]&&(delete n[u.SCOPE],delete n[u.TPL],delete n[u.V_DOM]);var r=void 0,s=void 0,p=new l.VDOM,f=function(t,e){var n=void 0;return function(){for(var a=arguments.length,r=Array(a),i=0;i<a;i++)r[i]=arguments[i];return n||(n=setTimeout((function(){n=null,t.apply(void 0,r)}),e))}}((function(t){p.calc(n[u.TPL],r,n[u.WXSS]);var e=n.data&&n.data.config;if(e){var a=(0,d.diff)(p.vnodes,e,"config");Object.keys(a).length?n.setData(a,t):t&&t.call(n)}else p.vnodes&&n.setData({config:p.vnodes},t)}),0),v=function(t,e){(0,i.injectIntoScope)(r,t),f(e),n[u.V_DOM]=p};s={setData:v},function(){if(t.dynamicModuleData){var l=function(t){if(!t[u.PAGE]){var e=getCurrentPages(),n=e.length;if(n){var a=e[n-1];t[u.PAGE]=e[n-1],a.isIndex=1===n,a[u.STORE]||(a[u.STORE]=new c.Store)}}return t[u.PAGE]}(n),d=l[u.STORE],p=Object.create(d);p.register=function(t){d.register.call(d,t,n)},!function(){var o,c=getApp();n.statsMap={},e(o={require:require,$app:c,$page:l},u.STORE,p),e(o,"$comp",n),e(o,"triggerEvent",(function(t,e,a){n.triggerEvent("casterevproxy",{name:t,data:e},a),n.triggerEvent(t,e,a)})),e(o,"Component",(function(t){var e=t.data,o=t.lifetimes,c=void 0===o?t:o,u={};Object.assign(u,n._props,e);var l=a({data:u},t.methods);Object.assign(s,l),y.forEach((function(t){var e=c[t];e&&(n[t]=e.bind(s),s[t]=n[t],l[t]=n[t])})),(0,i.injectIntoScope)(r,l),O.forEach((function(t){s[t]&&s[t].call(s)}))})),e(o,"Page",(function(t){var e={data:t.data};Object.assign(s,e),Object.keys(t).forEach((function(n){var a=t[n];"function"==typeof a&&(l[n]=a.bind(s),s[n]=l[n],e[n]=l[n])})),(0,i.injectIntoScope)(r,e),s.onReady&&(l.onReady=function(){}),E.forEach((function(t){s[t]&&s[t].call(s,l.options)}))})),e(o,"setData",v),s=o,Object.assign(s,n._props,t[u.SCOPE]),t[u.SCOPE]=(0,i.getScope)(s),(r=t[u.SCOPE]).const("this",s)}(),(0,o.evalData)(t.dynamicModuleData,r,n),n[u.V_DOM]||s.setData({})}}()},onListenActiveChange:function(t){var e=v.get("visualListenActive");this.setData({visualListenActive:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/core/_index.js'});require("pages/visual/core/_index.js");$gwx36_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_3 || [];
function gz$gwx36_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'backImageStyle']])
Z([[2,'?:'],[[7],[3,'navClass']],[[7],[3,'navClass']],[1,'']])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'customNavigation']],[[6],[[7],[3,'customNavigation']],[3,'backgroundImage']]],[[2,'+'],[[2,'+'],[1,'background: url('],[[6],[[7],[3,'customNavigation']],[3,'backgroundImage']]],[1,') no-repeat top;background-size: cover;']],[1,'']],[[2,'?:'],[[2,'&&'],[[7],[3,'customNavigation']],[[6],[[7],[3,'customNavigation']],[3,'backgroundColor']]],[[2,'+'],[[2,'+'],[1,'background:'],[[6],[[7],[3,'customNavigation']],[3,'backgroundColor']]],[1,';']],[1,'']]])
Z([3,'customNavigtaion'])
Z([1,true])
Z([[7],[3,'navBgColor']])
Z([[2,'||'],[[7],[3,'title']],[1,'']])
Z([[7],[3,'navigationTextStyle']])
Z(z[4])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'openCustomNavigation']],[[7],[3,'customNavigation']]],[[7],[3,'customNavigation']],[1,false]])
Z([[2,'&&'],[[7],[3,'customNavigation']],[[6],[[7],[3,'customNavigation']],[3,'backgroundImage']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'exception']],[3,'type']]],[[2,'!'],[[7],[3,'nullData']]]])
Z([3,'onBind'])
Z([3,'dynamicHandleCatch'])
Z([3,'dynamicHandleNullData'])
Z([3,'onDynamicMessage'])
Z([[7],[3,'obj']])
Z([[7],[3,'env']])
Z([3,'tangramVisual'])
Z([[7],[3,'idBox']])
Z([[7],[3,'isCacheData']])
Z([[7],[3,'isFix']])
Z([[2,'&&'],[[7],[3,'loadMore']],[[6],[[7],[3,'loadMore']],[3,'loadingContent']]])
Z([[7],[3,'showDialog']])
Z([3,'hideDialog'])
Z([3,'dialog'])
Z([3,'doNothing'])
Z([3,'container'])
Z([[6],[[7],[3,'dialog']],[3,'style']])
Z([[6],[[6],[[7],[3,'dialog']],[3,'closeButton']],[3,'showCloseButton']])
Z([[7],[3,'showCouponModal']])
Z([3,'closeCouponModal'])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[31])
Z([3,'dealRedirect'])
Z([[7],[3,'drawCoupon']])
Z([[2,'||'],[[6],[[7],[3,'exception']],[3,'type']],[[7],[3,'nullData']]])
Z([3,'refreshData'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[40])
Z([[2,'||'],[[7],[3,'nullData']],[[7],[3,'nullComps']]])
Z([[2,'&&'],[[7],[3,'errBtnMsg']],[[7],[3,'errBtnPath']]])
Z([[2,'&&'],[[7],[3,'errCode']],[[7],[3,'showErrorCode']]])
Z([[7],[3,'showOcr']])
Z([3,'onMonitor'])
Z(z[27])
Z([[7],[3,'ocrTargetContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_3=true;
var x=['./pages/visual/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_3_1()
var oV=e_[x[0]].j
var o6=_mz(z,'customnavigation',['backImageStyle',0,'class',1,'customStyle',1,'id',2,'isVisual',3,'navBgColor',4,'navigationText',5,'navigationTextStyle',6,'showBackImage',7,'visualConfig',8],[],e,s,gg)
_(r,o6)
var cW=_v()
_(r,cW)
if(_oz(z,10,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(r,oX)
if(_oz(z,11,e,s,gg)){oX.wxVkey=1
var f7=_mz(z,'dynamic',['bind:bind',12,'bind:handleCatch',1,'bind:handleNullData',2,'binddynamicmessage',3,'context',4,'env',5,'id',6,'idBox',7,'isCacheData',8,'isFix',9],[],e,s,gg)
_(oX,f7)
}
var lY=_v()
_(r,lY)
if(_oz(z,22,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(r,aZ)
if(_oz(z,23,e,s,gg)){aZ.wxVkey=1
var c8=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var h9=_mz(z,'view',['catchtap',26,'class',1,'style',2],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,29,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(c8,h9)
_(aZ,c8)
}
var t1=_v()
_(r,t1)
if(_oz(z,30,e,s,gg)){t1.wxVkey=1
var cAB=_mz(z,'view',['bindtap',31,'class',1],[],e,s,gg)
var oBB=_mz(z,'view',['catchtap',33,'class',1],[],e,s,gg)
var lCB=_mz(z,'couponmodal',['bindclosecouponmodal',35,'binddealredirect',1,'drawCoupon',2],[],e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
_(t1,cAB)
}
var e2=_v()
_(r,e2)
if(_oz(z,38,e,s,gg)){e2.wxVkey=1
var aDB=_mz(z,'exception',['bindrefresh',39,'type',1,'visible',2],[],e,s,gg)
_(e2,aDB)
}
var b3=_v()
_(r,b3)
if(_oz(z,42,e,s,gg)){b3.wxVkey=1
var tEB=_v()
_(b3,tEB)
if(_oz(z,43,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
var o4=_v()
_(r,o4)
if(_oz(z,44,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(r,x5)
if(_oz(z,45,e,s,gg)){x5.wxVkey=1
var eFB=_mz(z,'ocr',['bindmonitor',46,'class',1,'targetContent',2],[],e,s,gg)
_(x5,eFB)
}
_ic(x[1],e_,x[0],e,s,r,gg);
cW.wxXCkey=1
oX.wxXCkey=1
oX.wxXCkey=3
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
t1.wxXCkey=3
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
x5.wxXCkey=3
oV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/index.wxml'] = [$gwx36_XC_3, './pages/visual/index.wxml'];else __wxAppCode__['pages/visual/index.wxml'] = $gwx36_XC_3( './pages/visual/index.wxml' );
	;__wxRoute = "pages/visual/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/index.js";define("pages/visual/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t){var a={};for(var o in e)t.indexOf(o)>=0||Object.prototype.hasOwnProperty.call(e,o)&&(a[o]=e[o]);return a}function a(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function o(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function o(n,r){try{var i=t[n](r),s=i.value}catch(e){return void a(e)}if(!i.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var a=[],o=!0,n=!1,r=void 0;try{for(var i,s=e[Symbol.iterator]();!(o=(i=s.next()).done)&&(a.push(i.value),!t||a.length!==t);o=!0);}catch(e){n=!0,r=e}finally{try{!o&&s.return&&s.return()}finally{if(n)throw r}}return a}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e},s=e(require("../../scripts/cloud")),l=require("../../scripts/utils"),c=e(require("../../models/url")),d=require("./utils/_constant"),u=require("./utils/_tool"),h=require("./reserved/_index"),p=e(h),g=getApp(),f="#ffffff",v="#000000",m=(s.default.db.command,"prod-80f7de"==s.default.ENV),y={showToast:{icon:"none"}},C=1,b=2,E={test:"i.test.maoyan.com",staging:"i.st.maoyan.com",prod:"m.maoyan.com"},I=/\${([a-z|A-Z|0-9｜_|\$|\.|\[|\]]*)}/g,w=function(e){return new RegExp("\\${"+e+"}","g")},O=null,T={navBgColor:v,navigationTextStyle:"color: "+f,backImageStyle:"border-left-color:"+f+";border-bottom-color:"+f},R={navBgColor:f,navigationTextStyle:"color: "+v,backImageStyle:"border-left-color:"+v+";border-bottom-color:"+v};g.MoviePage({val_cid:"c_movie_tangramVisual",statsMap:{},needReport:!1,disablecacheObj:{},data:i({exception:{type:null},nullData:!1,errMsg:"活动已过期~",errBtnMsg:"回到首页",errBtnPath:"/pages/movie/index",errCode:null,showErrorCode:!1,isCacheData:!1,id:"",env:{},loadMore:{loadingContent:"",noMoreContent:"",style:"",isLoading:!1,hasMore:!1},idBox:null,obj:null,showDialog:!1,showOcr:!1,showQwe:!1,ocrTargetContent:null},R),dialogButtonEvent:[],share:{},env:{},pageLab:{},paging:void 0,scrollToUpper:!0,visualCompShowStatus:{},onUnLoad:function(){g.remove("visualListenActive")},onLoad:function(e){var t=this;return o(regeneratorRuntime.mark((function o(){var n,r,s,c;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return t.tangramVisualComp=t.selectComponent("#tangramVisual"),t.options=e,n=t.options||{},r=n.tangramEnv,(s=n.tangramId)&&(t.needReport=!0,t.cacheKey="tangram_visual|"+s),["tangramEnv"].forEach((function(e){t.options[e]&&(t.env[e]=t.options[e])})),c=Object.keys(t.env).length,!s||!c&&m||g.remove(t.cacheKey),t.isProd=r?"prod"===r:m,g.on("VISUALCHANGENAVIGATION",(function(e){t.setData(e)})),g.on("VISUALCOMPSHOWREGISTER",(function(e){t.visualCompShowStatus=i({},t.visualCompShowStatus,a({},e,!0))})),g.on("VISUALCOMPHIDEREGISTER",(function(e){t.visualCompShowStatus=i({},t.visualCompShowStatus,a({},e,!1)),Object.keys(t.visualCompShowStatus).filter((function(e){return t.visualCompShowStatus[e]})).length||t.setData({nullComps:!0,errMsg:"当前城市暂无活动哦~",errBtnMsg:null,errBtnPath:null})})),g.on("VISUALCOMPDRAWCOUPON",(0,l.throttle)((function(e){t.dealDrawCoupon({responseEventObj:e})}),1500)),t.setData({showErrorCode:!m||!!c,isCacheData:m&&!c&&s}),o.next=15,t.refreshData();case 15:case"end":return o.stop()}}),o,t)})))()},onShow:function(){this.pageStyle&&wx.setPageStyle({style:this.pageStyle})},refreshData:function(){var e=this;return o(regeneratorRuntime.mark((function t(){var a,o,n,r,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.options,o=a.visualTplId,n=a.tplVersionId,!(r=a.tangramId)||!e.isProd){t.next=8;break}return t.next=4,e.checkIfDisableCache(r);case 4:t.sent?(i="tangram_visual|"+r,g.remove(i),e.setData({nullData:!0})):e.loadVisualData(r),t.next=18;break;case 8:if(!r){t.next=12;break}e.loadVisualData(r),t.next=18;break;case 12:if(!o){t.next=17;break}return t.next=15,e.loadVisualTpl(o,n);case 15:t.next=18;break;case 17:e.handleCatch({err:{errType:C,errCode:d.ERRORCODE.PARAM_KEY_ERROR}});case 18:case"end":return t.stop()}}),t,e)})))()},dealRes:function(e,t){Object.keys(e).length?this.dealConfig({config:e,options:t}):this.handleNullData({errCode:"activity-tpl"===t.collection?d.ERRORCODE.TEMPLATE_DATA_ERROR:d.ERRORCODE.ACTIVITY_DATA_ERROR})},getMccConfigInfo:function(){var e=this;return g.request().get("/configInfo").query({key:"tangram.visual.disablecache"}).end().then((function(t){t.body&&t.body.split(",").forEach((function(t){var a=t.split(":"),o=r(a,2),n=o[0],i=o[1];e.disablecacheObj[n.trim()]=i.trim()||"-1"}))})).catch((function(t){e.handleCatch({err:t})}))},checkIfDisableCache:function(e){var t=this;return o(regeneratorRuntime.mark((function a(){var o;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return o=!1,a.next=3,t.getMccConfigInfo();case 3:return o=t.disablecacheObj[e]&&"disable"==t.disablecacheObj[e],a.abrupt("return",o);case 5:case"end":return a.stop()}}),a,t)})))()},getVisualData:function(e){var t=this,a=Date.now(),n="tangram_visual|"+e,r=this.env.tangramEnv,c=s.default.db,u=this;r&&(c=s.default.getCloudByEnv(r));var h=c.command,p={_id:e,"data.common.status":this.isProd?2:h.gte(-1)};this.isProd&&(p=h.or(i({"data.common.validtime.0":h.lte(a),"data.common.validtime.1":h.gte(a)},p),i({"data.common.permanent":!0},p)));var f=function(a){if(Object.keys(a).length){var o=(0,l.safeGet)(a,"data.custom",{}),r=(0,l.safeGet)(a,"data.common"),i=r.type,s=r.tplVersionId,c=(0,l.safeGet)(o,"pageConfig",{}),u=(0,l.safeGet)(a,"compList");if(t.data.isCacheData){var h=c.expires;h>0&&g.set(n,{visualTplId:i,tplVersionId:s,config:o,compList:u},{expires:h})}t.handlePageConfig(e,c),t.dealRes(o,{idBox:{tangramId:e,visualTplId:i,tplVersionId:s},needSetData:!0,shouldTriggerEventList:["onLoad"],collection:"activity-data"}),t.dealViewInCompList(u)}else t.loading(!1),t.handleNullData({errCode:d.ERRORCODE.ACTIVITY_DATA_ERROR})};return this.isProd?(this.loading(!0),c.collection("activity-data").where(p).field({compList:!0,"data.custom":!0,"data.common.type":!0,"data.common.tplVersionId":!0}).get().then(function(){var e=o(regeneratorRuntime.mark((function e(a){var o,n,r;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=(0,l.safeGet)(a,"data.0"),n=(0,l.safeGet)(o,"data.custom.pageConfig.getLocate",!1),o?(r=g.models.location.get()||{},!n||0!==Object.keys(r).length&&r.latitude&&r.longitude?f(o):g.models.location.fetch().finally((function(){(g.$location.city||g.$location.locationCity)&&(g.$location.city=g.$location.city||g.$location.locationCity),f(o)}))):t.handleNullData({errCode:d.ERRORCODE.ACTIVITY_DATA_ERROR});case 3:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}()).catch((function(e){t.handleError(e),t.handleCatch({err:e}),t.loading(!1)}))):(this.loading(!0),c.collection("activity-data").where(p).field({"data.custom":!0,"data.common.type":!0,"data.common.tplVersionId":!0}).watch({onChange:function(e){var t=(0,l.safeGet)(e,"docs.0"),a=(0,l.safeGet)(t,"data.custom.pageConfig.getLocate",!1);if(t){var o=g.models.location.get()||{};!a||0!==Object.keys(o).length&&o.latitude&&o.longitude?f(t):g.models.location.fetch().finally((function(){(g.$location.city||g.$location.locationCity)&&(g.$location.city=g.$location.city||g.$location.locationCity),f(t)}))}},onError:function(e){u.handleError(e),u.handleCatch({err:e}),u.loading(!1)}}))},getErrcode:function(e,t){if(this.data.showErrorCode)return e||(t===b?d.ERRORCODE.NETWORK_ERROR:-1)},loadVisualData:function(e){var t="tangram_visual|"+e;if(this.isProd){var a=wx.getStorageSync(t);if(void 0!==this.disablecacheObj[e]&&("-1"==this.disablecacheObj[e]||a&&a.timestamp<this.disablecacheObj[e])||void 0===this.disablecacheObj[e]&&!a||!a)g.remove(t),this.getVisualData(e);else{var o=a.value,n=o.visualTplId,r=o.tplVersionId,i=o.config,s=o.compList,c=(0,l.safeGet)(i,"pageConfig",{});this.handlePageConfig(e,c),this.dealRes(i,{idBox:{tangramId:e,visualTplId:n,tplVersionId:r},needSetData:!0,shouldTriggerEventList:["onLoad"]}),this.dealViewInCompList(s)}}else this.getVisualData(e)},getChildrenCompMergeToForItemData:function(e,t){var a=this;Array.isArray(e)&&e.length&&e.forEach((function(e){e&&Array.isArray(e)&&e.length?a.getChildrenCompMergeToForItemData(e,t):"object"===(void 0===e?"undefined":n(e))&&e.compId&&(t[e.compId]=a.data.obj[e.compId],e.children&&Array.isArray(e.children)&&e.children.length&&a.getChildrenCompMergeToForItemData(e.children,t))}))},dealViewInCompList:function(e){var a=this;e&&e.forEach((function(e){var o=e.compId,n=e.compType,r=e.children,s=a.data.obj||{},c={};if(s[o]&&(c=i({},s[o].compData,s[o].compProps)),"basic/View"===n&&"grid"===c.layout&&c.forRender&&c.dataSource&&c[c.dataSource]){var d=c,h=d.loadMore,p=d.loadMorePaging,g=d.ifDiyLoadMoreConfig,f=d.loadMoreConfig,v=a.data.loadMore;if(h)if(a.paging=i({page:0,offset:0,limit:10},p),g){var m=f.loadingContent,y=f.noMoreContent,C=t(f,["loadingContent","noMoreContent"]),b=(0,u.styleObjToString)(C);m&&(v.loadingContent=m||"加载中..."),y&&(v.noMoreContent=y||"已经到底啦~"),b&&(v.style=b)}else v={loadingContent:"加载中...",noMoreContent:"已经到底啦~",style:{fontSize:"13px",color:"rgba(145,149,158,1)",padding:"10px 0"}};var E=c[c.dataSource],I={};r&&r.length&&r[0]&&r[0].length&&(r[0][0].forEach((function(e){var t=e.compId,o=e.compType,n=e.children;I[t]=s[t],"basic/View"===o&&a.getChildrenCompMergeToForItemData(n,I)})),(0,l.safeSet)(s[o],"compProps.forItemData",I)),a.dealForEvent=a.dealCustomEvent.bind(a,{responseEventObj:E},a.dealForData.bind(a,o)),h?(a.setData({loadMore:i({},v,{isLoading:!0,hasMore:!0})},a.dealForEvent),a.loadMoreFunc=a.dealForEvent):a.dealForEvent()}}))},loadVisualTpl:function(e,t){var n=this;return o(regeneratorRuntime.mark((function o(){var r,i,c;return regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return n.loading(!0),r=s.default.getCloudByEnv("test"),o.next=4,r.collection("activity-tpl").doc(e).field({curVersion:!0}).get().then((function(e){return(0,l.safeGet)(e,"data",{})})).catch((function(e){n.handleError(e),-1===e.errCode&&(e.errCode=d.ERRORCODE.TEMPLATE_DATA_ERROR),n.handleCatch({err:e}),n.loading(!1)}));case 4:i=o.sent,c=i.curVersion,r.collection("activity-tpl").doc(e).field(a({},"versionMap."+c,!0)).get().then((function(a){var o=(0,l.safeGet)(a,"data",{}).versionMap,r=(0,l.safeGet)(o,c,{}),i=r.config,s=r.compList,d=(0,l.safeGet)(i,"pageConfig",{});n.handlePageConfig(e,d),n.dealRes(i,{idBox:{visualTplId:e,tplVersionId:t||c},needSetData:!0,shouldTriggerEventList:["onLoad"],collection:"activity-tpl"}),n.dealViewInCompList(s)}));case 7:case"end":return o.stop()}}),o,n)})))()},handleCatch:function(e){var t=e.err,a=void 0===t?{}:t,o=a.errCode,n="networkError"===a.errType||"network offline"===a.errMsg?b:C;this.loading(!1),this.setData({exception:{type:n},errCode:this.getErrcode(o,n)})},dynamicHandleCatch:function(e){var t=e.detail;this.options.tangramId&&m&&g.remove(this.cacheKey),this.handleCatch(t)},handleNullData:function(e){var t=e.errCode;this.setData({nullData:!0,errCode:this.getErrcode(t,null)}),this.loading(!1)},dynamicHandleNullData:function(e){var t=e.detail;this.options.tangramId&&m&&g.remove(this.cacheKey),this.handleNullData(t)},onPageScroll:function(e){var t=e.scrollTop+g.stickyTop;this.scrollTop=e.scrollTop,this.reachBottomTop>=0&&this.scrollTop<this.reachBottomTop&&(g.emit("VISUALPAGEREACHBOTTOM",!1),this.reachBottomTop=-1),g.emit("VISUALSTICKYTOPCHANGE",t,e.scrollTop),this.scrollDefaultNavigationDataChange&&(e.scrollTop>g.stickyTop?this.scrollToUpper&&(g.emit("VISUALCHANGENAVIGATION",i({},R,{title:this.title})),wx.setNavigationBarColor({frontColor:v,backgroundColor:f}),this.scrollToUpper=!1):this.scrollToUpper||(g.emit("VISUALCHANGENAVIGATION",this.topNavigationData),wx.setNavigationBarColor({frontColor:f,backgroundColor:v}),this.scrollToUpper=!0))},onShareAppMessage:function(){var e=this.share.shareRules,a=void 0===e?[]:e,o=a.length,n=c.default.getCurrentPageUrlWithArgs(),r={title:this.title,path:n};if(o>0){var s=0;if(o>1){var l=o;s=Math.floor(Math.random()*(l-0))+0}!function(e){var a=e.icon,o=e.link,n=t(e,["icon","link"]);a&&(n.imageUrl=a),o&&(n.path=o),r=Object.assign(r,n)}(a[s]||{})}return i({},r)},handlePageConfig:function(e,t){var a=t.lab,o=t.openCustomNavigation,n=void 0!==o&&o,r=t.customNavigation,s=void 0===r?{}:r,l=t.title,c={};if(a&&a.length&&a.forEach((function(e){c[e.key]=e.value})),this.pageLab={custom:i({id:e},c)},this.title=l||"猫眼电影",n){var d=s.backgroundImage,u=s.backgroundColor,h=s.desc;d||u?d&&(this.topNavigationData=T):(wx.setNavigationBarColor({frontColor:f,backgroundColor:v}),this.topNavigationData={navBgColor:"transparent",backImageStyle:"border-left-color:"+f+";border-bottom-color:"+f,title:h||"",navClass:"transparentNavi"},this.scrollDefaultNavigationDataChange=!0)}else wx.setNavigationBarTitle({title:this.title}),wx.setNavigationBarColor({frontColor:v,backgroundColor:f}),this.topNavigationData=R},dealEventList:function(e,t,a){var o=function(t){var o=t.eventList;if(o&&o.length){var n=o.map((function(t){var o=t.changeUrl;if(!o)return t;var n=o.dataList,r=o.url;return(0,l.safeSet)(t,"changeUrl._url",r),n&&n.length&&n.forEach((function(o){var n=o.key,r=o.value,i=w(n),s=(0,l.safeGet)(e,r,r);a&&(s=r);var c=(0,l.safeGet)(t,"changeUrl.url","");c&&(0,l.safeSet)(t,"changeUrl.url",c.replace(i,s))})),t}));(0,l.safeSet)(t,"eventList",n)}};a?Object.keys(t).forEach((function(e){var a=(0,l.safeGet)(t[e],"compProps");a&&o(a)})):t&&o(t)},dealConfig:function(e){var t=this,a=e.config,n=e.options;return o(regeneratorRuntime.mark((function e(){var o,r,s,c,d,u,h,p,g,f,v,m,y,C,b,E,I,w,O,T,R,D,S,M;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.config=a,o=a.compData,r=void 0===o?{}:o,s=a.compProps,c=void 0===s?{}:s,d=a.compStyle,u=void 0===d?{}:d,h=a.pageConfig,g=(p=void 0===h?{}:h).openCustomNavigation,f=void 0!==g&&g,v=p.customNavigation,m=void 0===v?{}:v,y=new Set([].concat(Object.keys(r),Object.keys(c),Object.keys(u))),C={},y.forEach((function(e){var a=r[e]||{},o=c[e]||{},n=u[e]||{};t.dealEventList(t.config,o),C[e]={compId:e,compData:a,compProps:o,style:n},t.needReport&&(C[e].pageLab={custom:i({},(0,l.safeGet)(t.pageLab,"custom",{}),{compId:e},a),viewKey:e})})),b=p.pageStyle,E=void 0===b?{}:b,I=p.openShare,w=void 0!==I&&I,O=p.share,T=p.eventList,R=p.triggerResponseKey,w||wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),O&&(t.share=O),Object.keys(E).length&&(t.pageStyle=E),n&&(D=n.idBox,S=n.needSetData,M=n.shouldTriggerEventList,S&&t.setData(i({env:t.env,idBox:D,obj:C,title:t.title,openCustomNavigation:f,customNavigation:m},t.topNavigationData),(function(){t.pageStyle&&wx.setPageStyle({style:t.pageStyle}),setTimeout((function(){t.needReport&&t.viewReport()}),200)})),Array.isArray(M)&&M.length&&Array.isArray(T)&&T.length&&T.forEach((function(e){var a=e.triggerType;M.includes(a)&&t.dealWithEventList(T,a,R,null,i({custom:{pageEventType:a}},(0,l.safeGet)(t.pageLab,"custom",{})))}))),e.abrupt("return",C);case 13:case"end":return e.stop()}}),e,t)})))()},setHasMore:function(e){var t=e||!1,a=this.data.loadMore;this.setData({loadMore:i({},a,{isLoading:!1,hasMore:t})})},dealForData:function(e,t,a){var o=this,n=(0,l.cloneDeep)(this.data.obj||{}),r=i({},n[e].compData,n[e].compProps);if(t){(0,l.safeGet)(t,"error")&&(a(),wx.showToast({icon:"none",title:t.error.message}));var s=(0,l.safeGet)(r,"cloudFunc.listKey",""),c=(0,l.safeGet)(r,"cloudFunc.value",[]),d=(0,l.safeGet)(r,"cloudFunc.commonValue",[]),u=t;if(s&&!Array.isArray(t)&&(u=(0,l.safeGet)(t,s)),Array.isArray(u)&&!u.length||!Array.isArray(u))this.setHasMore(!1);else{var h=r.rowItem,p=r.rowItemTpl,g=r.colItemTpl,f=r.forItemData,v=(0,l.safeGet)(h,"0.colItem").length,m=Math.ceil(u.length/v);p&&g||(p=JSON.parse(JSON.stringify(h[0])),g=JSON.parse(JSON.stringify(h[0].colItem[0])),(0,l.safeSet)(n[e],"compProps.rowItemTpl",p),(0,l.safeSet)(n[e],"compProps.colItemTpl",g)),h=[];for(var y=0;y<m;y++)!function(t){h[t]=JSON.parse(JSON.stringify(p)),h[t].colItem=[];for(var a=0;a<v;a++)!function(a){if(u[t*v+a]){var n=f;0===t&&0===a&&(n=i({},n,g));var r=JSON.parse(JSON.stringify(n));for(var s in Array.isArray(c)&&c.length&&c.forEach((function(e){r=o.updatePropValueByResponseValue(u[t*v+a],e,r,!0)})),r){var d=r[s],p=d.compData,m=void 0===p?{}:p,y=d.pageLab,C=void 0===y?{custom:{}}:y;(0,l.safeSet)(r,s+".pageLab",{custom:i({},C.custom,m),viewKey:e+"["+t+"]["+a+"]."+s})}o.dealEventList(o.config,r,!0),h[t].colItem.push(r)}else h[t].colItem.push({})}(a)}(y);this.paging&&0===this.paging.page||!this.paging?r.rowItem=h:r.rowItem=r.rowItem.concat(h),(0,l.safeSet)(n[e],"compProps.rowItem",r.rowItem),Array.isArray(d)&&d.length&&d.forEach((function(e){n=o.updatePropValueByResponseValue(t,e,n,!0)})),this.setData({obj:n},(function(){o.pageStyle&&wx.setPageStyle({style:o.pageStyle}),o.needReport&&!O&&(O=setTimeout((function(){o.viewReport()}),200)),a()})),this.paging&&(this.paging.offset=this.paging.offset+this.paging.limit,this.paging.page+=1),this.data.loadMore.hasMore&&this.setHasMore(!0)}}else this.setHasMore(!1)},dealMiniProgramExtraData:function(e){var t=void 0;if(e&&e.length)return t={},e.forEach((function(e){var a=e.key,o=e.value;"url"==a&&(o=encodeURIComponent(o)),t[a]=o})),t},dealRedirect:function(e){var t=this;e&&e.detail&&(e=e.detail);var a=e.changeUrlMethod;if("navigateToMiniProgram"==a){var o=e,n=o.appId,r=o.path,i=o.extraData,s=o.envVersion,l=this.dealMiniProgramExtraData(i);g.goto({navigateToMiniProgram:!0,appId:n,path:r.trim(),extraData:l,envVersion:s,fail:function(e){t.handleError(e)}})}else{var c=e,d=c.url,u=c.ifUrlByChannel,h=c.urlByChannel;if(u&&h&&h.length)for(var p=0;p<h.length;p+=1){var f=h[p],v=f.channel,m=f.url;if(v.includes(g.channelId)){d=m;break}}if(!d)return;g.goto(d.trim(),"redirectTo"==a)}},dealShowDialog:function(e,a){var o=e.style,n=e.content,r=e.buttonList,i=void 0===r?[]:r,s=e.closeButton,l=n.type,c=n.text,d=void 0===c?[]:c,h=n.img,p=void 0===h?[]:h,g=t(n,["type","text","img"]),f=[];i=i.map((function(e){var a=e.data,o=e.plain,n=void 0!==o&&o,r=e.eventList,i=t(e,["data","plain","eventList"]);return f.push(r),{style:(0,u.styleObjToString)(i),data:a,plain:n}}));var v=s.showCloseButton,m=s.img,y=t(s,["showCloseButton","img"]);this.setData({showDialog:!0,dialog:{content:{type:l,text:d,img:p,style:(0,u.styleObjToString)(g)},style:(0,u.styleObjToString)(o),buttonList:i,closeButton:{showCloseButton:v,img:m,style:(0,u.styleObjToString)(y)},stats:a}}),this.dialogButtonEvent=f},dealOcr:function(e,t){var a=e.text;this.setData({ocrTargetContent:a,showOcr:!0}),e.triggerType="ocr",this.dealOcrEvent=this.dealWithEventItem.bind(this,e,{shouldTriggerEventType:"ocr",statsCustomObj:t})},replaceVarInObject:function(e,t){var a=t;if("string"!=typeof a)return a;try{var o=a.matchAll(I),n=Array.from(o);return n.length&&n.forEach((function(t){var o=r(t,2),n=o[0],i=o[1],s=(0,l.safeGet)(e,i);a=void 0!==s&&t.input==n?s:void 0!==s?a.replace(n,s):""})),a}catch(e){return this.handleError(e),a}},dealVarInObject:function(e,t){var a=this;if(!t)return t;var o=(0,l.cloneDeep)(t);return"object"===(void 0===o?"undefined":n(o))&&Object.keys(o).length?(Object.keys(o).forEach((function(t){o[t]=a.dealVarInObject(e,o[t])})),o):Array.isArray(o)&&o.length?(o.forEach((function(t,n){o[n]=a.dealVarInObject(e,t)})),o):"string"==typeof o?this.replaceVarInObject(e,o):o},updatePropValueByResponseValue:function(e,t,a,o){var n=t.propKey,r=t.propValue,i=t.listOptions,s=void 0===i?{}:i,c=s.isInList,d=s.curCompIdInListPrefix,u={};if(n&&r){var h=n.split(".");"custom"==h[0]&&(h=h.slice(1)),"compStyle"===h[0]&&(h[0]="style");var p=[h[1],h[0]].concat(h.slice(2)).join(".");c&&d&&p&&(p=d+"."+p);var g=this.replaceVarInObject(e,r);if(/Image_\d+/g.test(n)&&"string"==typeof g?g=g.replace("/w.h/","/"):/Text_\d+/g.test(n)&&!Array.isArray(g)&&(g=[g]),!0===o)u=a||{},(0,l.safeSet)(u,p,g);else if((0,l.safeGet)(a,p)===g||c){if(c)return(0,l.safeSet)(this.data,"obj."+p,g),this.setData(this.data),{}}else u["obj."+p]=g}return u},dealCustomEventResponseValue:function(e,t,a){var o=this,n=this.data.obj,r={};e.forEach((function(e){r=i({},r,o.updatePropValueByResponseValue(t,i({},e,{listOptions:a}),n))})),Object.keys(r).length&&this.setData(r)},dealCustomEventResponseInteraction:function(e,t,a){var o=this,n=e.interactionType,r=e[n];switch(n){case"showDialog":t&&(r=this.dealVarInObject(t,r)),this.dealShowDialog(r,a);break;case"hideDialog":this.hideDialog();break;case"ocr":this.dealOcr(r,a);break;default:t&&(r=this.dealVarInObject(t,r));var s=i({},y[n],r);setTimeout((function(){if("showToast"==n){var e=s.title,t=s.duration;o.toast(e,t)}}),0)}},dealCustomEventResponseChangeUrl:function(e,t){var a=e.changeUrlMethod,o=e.urlOrKey,n=this.replaceVarInObject(t,o);this.dealRedirect({url:n,changeUrlMethod:a})},dealCustomEventResponse:function(e,t,a,o,n){var r=this;if(e&&e.length){var i=void 0;"string"==typeof a?i="disabled"!=a?[].concat(a):[]:Array.isArray(a)&&(i=a),e.forEach((function(e){var a=e.responseType,n=e.disabled,s=e.responseKey,l=e[a];if(i&&!s&&(s=a),!(n||i&&!i.includes(s)))switch(a){case"value":r.dealCustomEventResponseValue(l,t,o);break;case"interaction":r.dealCustomEventResponseInteraction(l,t);break;case"changeUrl":r.dealCustomEventResponseChangeUrl(l,t);break;case"reloadForEvent":r.paging.page=0,r.dealForEvent&&r.dealForEvent()}})),n&&n()}},dealCondition:function(e){var t=this,a=!0;return e.forEach((function(e){var o=e.field,n=e.comparisonOperator,r=e.comparisonContent,i=(0,l.safeGet)(t.config,o),s=!0;switch(n){case"==":s=i==r;break;case"!=":s=i!=r;break;case">":s=i>r;break;case"<":s=i<r}a=a&&s})),a},dealCustomEvent:function(e,a){var o=this,n=e.responseEventObj,r=e.eventItem,c=e.listOptions,d=n.eventId,u=n.needLogin,f=n.needLoginConfig,v=n.needUrlQuery,m=n.paramsType,y=n.params,C=void 0===y?{}:y,b=n.target,E=n.triggerResponseKey,I=n.condition,O=n.conditionFalseToast;if(d)if(I&&I.length>0&&!this.dealCondition(I))O&&wx.showToast({icon:"none",title:O});else{var T=function(){var e={};v&&(e.pageUrlQuery=o.options),"all"===m?e.data=o.config.compData:"partial"===m&&C.forEach((function(t){var a=t.key,n=t.value;if(a&&n){var r=o.replaceVarInObject(o.config,n);if("url"===a&&o.paging){r=n||"";var i={offset:o.paging.offset,limit:o.paging.limit};for(var s in i){var c=w(s);r=r.replace(c,i[s])}}else r||(r=n);(0,l.safeSet)(e,"data."+a,r)}}));var n=function(){o.data.loadMore.hasMore&&o.data.loadMore.isLoading?o.setData({loadMore:i({},o.data.loadMore,{isLoading:!1})}):o.loading(!1)};if((!o.data.loadMore.hasMore||o.data.loadMore.hasMore&&!o.data.loadMore.isLoading)&&o.loading(!0),p.default[d]){var u=(r||{}).mc;o.loading(!1),p.default[d].call(o,i({},e,{bid:u})).then((function(e){var r=(e.success,e.error),i=e.errMsg,s=e.needToast,d=e.message,u=t(e,["success","error","errMsg","needToast","message"]);if(e.success)s&&setTimeout((function(){wx.showToast({title:d,icon:"none",duration:1500})}),500),a?a(u,n):o.dealCustomEventResponse(b,u,E,c);else if(r||i){var h=i||(0,l.safeGet)(r,"message");o.handleError(new Error(h))}else o.handleError(new Error("未知异常"))})).catch((function(e){o.handleError(e)}))}else{var h=(0,l.safeGet)(o.pageLab,"custom",{}),f=h.utm_medium,y=h.utm_source,I=h.utm_term,O=h.utm_content,T=h.utm_campaign,R=o.options,D=R.utm_medium,S=R.utm_source,M=R.utm_term,L=R.utm_content,A=R.utm_campaign,j=(R.ci,t(R,["utm_medium","utm_source","utm_term","utm_content","utm_campaign","ci"])),k=g.$location;s.default.func({name:"tangram-visual-customevent",data:i({},j,{eventId:d,params:e,utm:{utm_medium:f||D||g.isIphone?"iphone":"android",utm_source:y||S,utm_term:I||M||g.version,utm_content:O||L,utm_campaign:T||A},ci:k.city?k.city.id:1,uuid:g.$uuidV2,channelId:g.channelId,user:g.$user})}).then((function(e){if("cloud.callFunction:ok"==e.errMsg)if(e.result&&Object.keys(e.result).length){var r=e.result,i=r.error,s=t(r,["error"]);if(i&&Object.keys(i)){n();var d=i.needToast,u=i.message;d&&u&&wx.showToast({icon:"none",title:u})}else Object.keys(s).length&&(a?a(s,n):o.dealCustomEventResponse(b,s,E,c,n))}else{n();var h=(0,l.safeGet)(e,"result.error.message");"string"==typeof h&&wx.showToast({icon:"none",title:h||"网络异常，请稍后重试"})}else n(),e.errMsg&&wx.showToast({icon:"none",title:e.errMsg})})).catch((function(e){n(),wx.showToast({icon:"none",title:e.errMsg||"网络异常，请稍后重试"}),o.handleError(e)}))}};if(u||h.reservedFuncNeedLoginList.includes(d)){var R=(f||{}).warn,D=this;g.checkLogin({warn:R,success:function(){T.call(D)}})}else T()}else wx.showToast({icon:"none",title:"未配置自定义事件ID"})},dealDrawCoupon:function(e){var a=this,n=e.responseEventObj,r=g.getApiEnv();g.checkLogin({success:function(){var e=o(regeneratorRuntime.mark((function e(){var o,s,l,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=n.projectId,s=t(n,["projectId"]),e.next=3,g.getFingerprint();case 3:l=e.sent,c=g.getPropSafely("$user.token",g,""),g.request().post("https://"+E[r]+"/swan/couponbase/drawCouponByProjectId?channelId="+g.channelId+"&token="+c).header({token:c,"content-type":"application/json"}).send({projectId:o,wechatFingerprint:l}).end().then((function(e){var t=e.body||{},n=t.couponList,r=void 0===n?[]:n,l=t.code;t.success&&5e4===l&&(l=5),a.setData({drawCoupon:i({projectId:o,couponList:r,code:l},s),showCouponModal:!0},(function(){a.viewReport()}))})).catch((function(e){a.handleCatch({err:e})}));case 6:case"end":return e.stop()}}),e,a)})));return function(){return e.apply(this,arguments)}}()})},dealWithEventList:function(e,t,a,o){var n=this,r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},i=void 0;"string"==typeof a?i="disabled"!=a?[].concat(a):[]:Array.isArray(a)&&(i=a),e.forEach((function(e){n.dealWithEventItem(e,{shouldTriggerEventType:t,statsCustomObj:r,triggerResponseKey:i,listOptions:o})}))},dealWithEventItem:function(e,t){var a=e.triggerType,o=e.responseType,n=e.mc,r=e.disabled,i=e.responseKey,s=t.shouldTriggerEventType,l=t.statsCustomObj,c=t.triggerResponseKey,d=t.listOptions;if(c&&!i&&(i=o),a===s&&o&&!r&&(!c||c.includes(i))){this.needReport&&n&&this.stats(n,l);var u=e[o];switch(o){case"changeUrl":this.dealRedirect(u);break;case"hideDialog":this.hideDialog();break;case"interaction":this.dealCustomEventResponseInteraction(u,null,l);break;case"customEvent":this.dealCustomEvent({responseEventObj:u,eventItem:e,listOptions:d});break;case"drawCoupon":this.dealDrawCoupon({responseEventObj:u})}}},onBind:function(e){var t=e.detail;if(t){var a=t.dataset,o=t.event;if(a&&o){var n=o.type,r=(0,l.safeGet)(a,"attr");if(r){var s=r.dataVcid,c=r.dataForParentVcid,d=r.dataForCurVcid,u=r.dataForRi,h=r.dataForCi,p=r.dataBid,g=r.dataLab,f=r.dataImageNavigateToUrl,v=r.dataViewLab;if("animationfinish"===n&&this.needReport&&this.viewReport(),s){if("tap"===n&&(p&&this.needReport&&(g?this.stats(p,g):this.stats(p)),f))return void this.dealRedirect({url:f,changeUrlMethod:"navigateTo"});var m,y=s,C=null;if(c&&d&&!isNaN(u)&&!isNaN(h)){var b=c+".compProps.rowItem."+u+".colItem."+h;y=b+"."+d,C={isInList:!0,curCompIdInListPrefix:b}}if(m=(0,l.safeGet)(this.data,"obj."+y+".compProps")){var E=m,I=E.eventList,w=E.triggerResponseKey;I&&I.length&&this.dealWithEventList(I,n,w,C,i({},(0,l.safeGet)(this.pageLab,"custom",{}),v))}}}}}},onReachBottom:function(e){this.loadMoreFunc&&this.paging&&this.setData({loadMore:i({},this.data.loadMore,{isLoading:!0})},this.loadMoreFunc),g.emit("VISUALPAGEREACHBOTTOM",!0),this.reachBottomTop=this.scrollTop},hideDialog:function(){this.setData({showDialog:!1})},closeCouponModal:function(){this.setData({showCouponModal:!1})},onDialogButton:function(e){var t=(0,l.safeGet)(e,"target.dataset",{}),a=t.index,o=t.stats,n=e.type,r=void 0;"number"==typeof a&&(r=this.dialogButtonEvent[a]),(0,l.safeSet)(o,"custom.dialogBtnIndex",a),this.dealWithEventList(r,n,null,null,i({},(0,l.safeGet)(this.pageLab,"custom",{}),o))},onMonitor:function(e){var t=this;if(this.data.showOcr)for(var a=e.detail.ocrData,o=void 0===a?{}:a,n=o.textContentList,r=void 0===n?[]:n,i=o.targetContent,s=0;s<r.length;s++){if(r[s].text.includes(i)){setTimeout((function(){t.setData({showOcr:!1},(function(){t.dealOcrEvent&&(t.dealOcrEvent(),t.dealOcrEvent=null)}))}),2e3);break}}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/visual/index.js'});require("pages/visual/index.js");$gwx36_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_4 || [];
function gz$gwx36_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_4=true;
var x=['./pages/visual/sub-package/components/ocr/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/sub-package/components/ocr/index.wxml'] = [$gwx36_XC_4, './pages/visual/sub-package/components/ocr/index.wxml'];else __wxAppCode__['pages/visual/sub-package/components/ocr/index.wxml'] = $gwx36_XC_4( './pages/visual/sub-package/components/ocr/index.wxml' );
	;__wxRoute = "pages/visual/sub-package/components/ocr/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/sub-package/components/ocr/index.js";define("pages/visual/sub-package/components/ocr/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("./_behavior")),r=e(require("./_yuvBehavior"));getApp().MovieComponent({behaviors:[(0,t.default)(),r.default],properties:{targetContent:String},data:{theme:"light"},lifetimes:{detached:function(){wx.offThemeChange&&wx.offThemeChange()},ready:function(){var e=this;this.setData({theme:wx.getSystemInfoSync().theme||"light"}),wx.onThemeChange&&wx.onThemeChange((function(t){var r=t.theme;e.setData({theme:r})}))}},methods:{init:function(){this.initGL()},render:function(e){this.triggerEvent("monitor",{ocrData:this.data}),this.gl,this.renderGL(e);var t=e.camera;if(t){this.camera.matrixAutoUpdate=!1,this.camera.matrixWorldInverse.fromArray(t.viewMatrix),this.camera.matrixWorld.getInverse(this.camera.matrixWorldInverse);var r=t.getProjectionMatrix(.001,1e3);this.camera.projectionMatrix.fromArray(r),this.camera.projectionMatrixInverse.getInverse(this.camera.projectionMatrix)}this.renderer.autoClearColor=!1,this.renderer.render(this.scene,this.camera),this.renderer.state.setCullFace(this.THREE.CullFaceNone)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/sub-package/components/ocr/index.js'});require("pages/visual/sub-package/components/ocr/index.js");$gwx36_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_5 || [];
function gz$gwx36_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'countdown'])
Z([[7],[3,'dealedStyle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'leftd']]]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_5=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_5_1()
var xIB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,2,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,3,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(r,xIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'] = [$gwx36_XC_5, './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml'] = $gwx36_XC_5( './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
getApp().MovieComponent({properties:{compData:{type:Object,observer(t){const{endTime:e}=t;this.getLeftTime(e),this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String|Object,observer(t){"object"==typeof style&&(t=this.styleObjToString(t)),this.setData({dealedStyle:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{leftd:0,lefth:0,leftm:0,lefts:0,formatLefth:"",formatLeftm:"",formatLefts:""},methods:{getLeftTime(t){if(!t)return void this.setData({formatLefth:"00",formatLeftm:"00",formatLefts:"00"});const e=new Date(t),o=new Date;let a=e.getTime()-o.getTime();a<0&&(a=0);const s=Math.floor(a/864e5),r=Math.floor(a/36e5%24),f=Math.floor(a/6e4%60),m=Math.floor(a/1e3%60),i=t=>{let e=String(t);return e.length<2&&(e="0"+e),e};this.setData({leftd:s,lefth:r,leftm:f,lefts:m,formatLefth:i(r),formatLeftm:i(f),formatLefts:i(m)})},styleObjToString:t=>Object.keys(t).map(e=>{const o=e.replace(/([A-Z])/g,"-$1").toLowerCase();return t[e]?`${o}:${t[e]}!important`:""}).join(";")},lifetimes:{attached(){const{compData:t}=this.data,{endTime:e}=t;setInterval(this.getLeftTime.bind(this,e),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Countdown/index.js");$gwx36_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_6 || [];
function gz$gwx36_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-interact-video container'])
Z([a,[3,'margin:'],[[6],[[7],[3,'compStyle']],[3,'margin']],[3,';background-color:'],[[2,'?:'],[[6],[[7],[3,'compStyle']],[3,'backgroundColor']],[[6],[[7],[3,'compStyle']],[3,'backgroundColor']],[1,'']],[3,';']])
Z([[6],[[7],[3,'compStyle']],[3,'backgroundImageBorder']])
Z([[2,'=='],[[6],[[7],[3,'compData']],[3,'showTitle']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_6=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_6_1()
var hMB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,3,e,s,gg)){cOB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'] = [$gwx36_XC_6, './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml'] = $gwx36_XC_6( './pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t}),this.getVideoSrc()}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:Object,observer(t){this.setData({compStyle:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},attr:{type:Object,observer(t){this.setData({attr:t})}}},methods:{coreBind(t){const{currentTarget:e,target:a,type:s}=t,{dataset:r}=e||a,{attr:o}=r,i=o&&(o["catch"+s]||o["bind"+s]),c={name:i,event:t,dataset:r,isCatch:o&&!!o["catch"+s]};i?this.triggerEvent("bind",c):this.triggerEvent("bind",{event:t,dataset:r})},onBind({detail:t}){t&&this.triggerEvent("bind",t)},onPlay(){this.stats("view","b_movie_tangramVisualVideo_mv")},async getVideoSrc(){const e=this,{src:a,id:s,poster:r}=this.data&&this.data.compData||{};a&&e.setData({src:a,poster:r}),s&&await t.request().get("/sns/common/content/query.json").send({contentId:s}).header("content-type","application/json").host("api").end().then(t=>{const{data:a={},success:s}=t&&t.body||{},{video:o={},title:i}=a,{imgUrl:c="",url:n=""}=o;s?e.setData({title:i,src:n,poster:r||c}):e.reportError({message:"获取视频信息失败",err:t.data})}).catch(t=>{e.reportError({message:"get video url - 获取内容中心视频: "+t.name,err:t})})}},lifetimes:{async ready(){await this.getVideoSrc()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-display/Video/index.js");$gwx36_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_7 || [];
function gz$gwx36_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'custom-lottery-couponlisth scroll-view-stats'])
Z([[7],[3,'dealedContainerStyle']])
Z([3,'titleContainer'])
Z([[6],[[7],[3,'compData']],[3,'titleImg']])
Z([[6],[[7],[3,'compData']],[3,'title']])
Z([[2,'&&'],[[6],[[7],[3,'compData']],[3,'couponList']],[[6],[[6],[[7],[3,'compData']],[3,'couponList']],[3,'length']]])
Z([3,'viewReport'])
Z([3,'list'])
Z([1,true])
Z([[6],[[7],[3,'compData']],[3,'couponList']])
Z([3,'horizontalList'])
Z([[2,'&&'],[[6],[[7],[3,'projectBatchMap']],[[6],[[7],[3,'item']],[3,'projectId']]],[[2,'!=='],[[6],[[6],[[7],[3,'projectBatchMap']],[[6],[[7],[3,'item']],[3,'projectId']]],[3,'value']],[[2,'-'],[1,1]]]])
Z([3,'drawCoupon'])
Z([3,'scroll-view-stats list-item'])
Z([[7],[3,'index']])
Z([3,'b_movie_yrpwkv8l_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'coupon_id',[[6],[[7],[3,'item']],[3,'projectId']]]])
Z([3,'b_movie_yrpwkv8l_mv'])
Z([3,'none'])
Z([[6],[[7],[3,'projectBatchMap']],[[6],[[7],[3,'item']],[3,'projectId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_7=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_7_1()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',3,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,4,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,5,e,s,gg)){oVB.wxVkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,6,e,s,gg)){tSB.wxVkey=1
var xWB=_mz(z,'scroll-view',['bindscroll',7,'class',1,'scrollX',2],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
if(_oz(z,12,h1B,cZB,gg)){o4B.wxVkey=1
var l5B=_mz(z,'view',['catchtap',13,'class',1,'data-index',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6],[],h1B,cZB,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,20,h1B,cZB,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
_(o4B,l5B)
}
o4B.wxXCkey=1
return o2B
}
oXB.wxXCkey=2
_2z(z,10,fYB,e,s,gg,oXB,'item','index','horizontalList')
_(tSB,xWB)
}
tSB.wxXCkey=1
_(lQB,aRB)
}
lQB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.wxml'] = [$gwx36_XC_7, './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.wxml'] = $gwx36_XC_7( './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:Object,observer(t){"string"==typeof t&&(t={style:t});const{bgDecImg:e,...o}=t,s=this.styleObjToString(o);this.setData({bgDecImg:e,dealedContainerStyle:s})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{},methods:{styleObjToString:t=>Object.keys(t).map(e=>{const o=e.replace(/([A-Z])/g,"-$1").toLowerCase();return t[e]?`${o}:${t[e]}!important`:""}).join(";"),drawCoupon(e){if(this.drawing)return;const{dataset:o}=e.currentTarget,{index:s}=o,{couponList:a}=this.data.compData;t.emit("VISUALCOMPDRAWCOUPON",a[s]),this.setTimeout(()=>{this.drawing=!1},1e3)}},lifetimes:{async attached(){t.emit("VISUALCOMPSHOWREGISTER",this.data.compId);const e=t.getApiEnv(),o=this,{couponList:s}=this.data.compData;let a=[];const r={};s.forEach(t=>{a.push(t.projectId)});await t.request().post(`https://${{test:"i.test.maoyan.com",staging:"i.st.maoyan.com",prod:"m.maoyan.com"}[e]}/swan/couponbase/getFullInfoByProjectIds`).header("content-type","application/json").send({projectIds:a}).end().then(t=>{const{projects:e={},success:s}=t.body||{};if(!Object.keys(e).length||!1===s)throw new Error("getFullInfoByProjectIds projects 为空");let c=0;if(a.forEach(t=>{const o=e[t],{batchIdList:s=[],batchs:a={}}=o||[];if(s.length>0&&Object.keys(a).length>0||a[s[0]]){let{value:e,priceLimit:o}=a[s[0]];isNaN(e)||(e=parseFloat(e)/100),r[t]={value:e,priceLimit:o}}else r[t]={value:-1,priceLimit:-1},c+=1}),o.setData({projectBatchMap:r,show:!0}),c>0&&Object.keys(r).length==c)throw new Error("所有发券方案批次都不存在")}).catch(e=>{o.setData({show:!1}),t.emit("VISUALCOMPHIDEREGISTER",o.data.compId),t.emit("VISUALHEIGHTCHANGE"),o.reportError({message:"couponlisth getFullInfoByProjectIds: "+e.name,err:e})})},detached(){this.drawing=!1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/CouponListh/index.js");$gwx36_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_8 || [];
function gz$gwx36_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_8=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'] = [$gwx36_XC_8, './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'] = $gwx36_XC_8( './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:Object,observer(t){const{width:s,scratchWidth:i,scratchHeight:a,scratchTop:h}=t;this.setData({compStyleObj:{...t,width:("number"==typeof s?s:600)+"rpx",scratchWidth:("number"==typeof i?i:480)+"rpx",scratchHeight:("number"==typeof a?a:150)+"rpx",scratchTop:("number"==typeof h?h:70)+"rpx"}})}},compId:{type:String,observer(t){this.setData({compId:t})}}},data:{},methods:{init(){this.show=!1,this.clearPoints=[];this.createSelectorQuery().select("#"+this.canvasId).fields({node:!0,size:!0}).exec(t=>{this.canvas=t[0].node,this.ctx=this.canvas.getContext("2d"),this.canvas.width=t[0].width,this.canvas.height=t[0].height,this.totalArea=this.canvas.width*this.canvas.height,this.drawMask()})},drawMaskColor(){this.ctx.fillStyle=this.maskColor,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.maskTips&&this.drawMaskTips()},async drawMaskImg(){const t=this;let s=this.canvas.createImage();this.maskImg.indexOf("http")>-1?await wx.getImageInfo({src:this.maskImg,success(t){s.src=t.path},fail(t){drawMaskColor()}}):s.src=this.maskImg,s.onload=function(i){t.ctx.drawImage(s,0,0,t.canvas.width,t.canvas.height),t.maskTips&&t.drawMaskTips()},s.onerror=function(t){drawMaskColor()}},drawMaskTips(){this.ctx.font=100*this.maskTipsFontSize+"rpx MaoYanHeiTi-H-H",this.ctx.fillStyle=this.maskTipsColor,this.ctx.textAlign="center",this.ctx.textBaseline="middle";const t=this.canvas.width/2,s=this.canvas.height/2;let i=this.ctx.measureText(this.maskTips);this.ctx.fillText(this.maskTips,t,s,i.width)},drawMask(){this.maskImg?this.drawMaskImg():this.drawMaskColor()},touchStart(t){this.eraser(t,!0)},touchMove(t){this.eraser(t)},touchEnd(){this.show&&(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.couponActivityCode&&this.gotoActivityCounponPage())},eraser(t,s){let i=this.clearPoints.length,a=0,h=t.touches[0].x,e=t.touches[0].y,o=h-this.size,c=e-this.size;s&&this.clearPoints.push({x1:o,y1:c,x2:o+this.r,y2:c+this.r});for(let t of this.clearPoints){if(!(t.x1>h||t.y1>e||t.x2<h||t.y2<e))break;a++}i===a&&this.clearPoints.push({x1:o,y1:c,x2:o+this.r,y2:c+this.r}),this.clearPoints.length&&this.r*this.r*this.clearPoints.length>this.scale*this.totalArea&&(this.show=!0),this.ctx.clearRect(o,c,this.r,this.r)},gotoActivityCounponPage(){t.goto("https://m.maoyan.com/coupon/activity?activity_code="+this.couponActivityCode)}},lifetimes:{attached(){const{couponActivityCode:t,maskColor:s="#ccc",maskImg:i,maskTips:a,maskTipsColor:h="#9a0112",maskTipsFontSize:e=14,scale:o=.75,size:c=6}=this.data.compData||{};this.canvasId=this.data.compId,this.couponActivityCode=t,this.maskColor=s,this.maskImg=i,this.maskTips=a,this.maskTipsColor=h,this.maskTipsFontSize=e||14,this.size=c||6,this.r=2*this.size,this.area=this.r*this.r,this.scale=o||.75},ready(){this.init()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js");$gwx36_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_9 || [];
function gz$gwx36_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'floorList']],[[6],[[7],[3,'floorList']],[3,'length']]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'tabSwitchCompMap']],[[7],[3,'compId']]],[3,'relatedType']],[1,'changeTab']])
Z([3,'floor'])
Z([[7],[3,'floorList']])
Z([3,'index'])
Z([3,'interactionObserverTarget scroll-view-stats'])
Z([[8],'custom',[[8],'id',[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'groupIds']]]])
Z([[6],[[7],[3,'compProps']],[3,'mv']])
Z([[6],[[7],[3,'floor']],[3,'id']])
Z([[6],[[7],[3,'floor']],[3,'titleImage']])
Z([3,'custom-showdeal-floor'])
Z([[7],[3,'style']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']],[[6],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']],[3,'length']]])
Z([[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']])
Z(z[4])
Z([3,'doNothing'])
Z([3,'list-item scroll-view-stats'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'id',[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'groupIds']]]])
Z([3,'b_movie_0mtgnaa9_mc'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'custom',[[8],'id',[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'groupIds']]]]])
Z([3,'b_movie_0mtgnaa9_mv'])
Z([3,'none'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'item-content'])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([3,'price-container'])
Z([a,[3,'price-info '],[[2,'?:'],[[2,'||'],[[2,'=='],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[1,0]],[[2,'<'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'totalPrice']]]]]],[1,'price-info-middle'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'totalPrice']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'originPrice']],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[1,0]]],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'totalPrice']]]]]])
Z([[6],[[7],[3,'compData']],[3,'btnBackgroundImage']])
Z([[2,'||'],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'isLoading']],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'errMsg']]])
Z([[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'paging']])
Z([[6],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'paging']],[3,'hasMore']])
Z(z[5])
Z([[8],'custom',[[8],'id',[[6],[[7],[3,'currentTabData']],[3,'groupIds']]]])
Z(z[7])
Z([[6],[[7],[3,'currentTabData']],[3,'id']])
Z([[6],[[7],[3,'currentTabData']],[3,'titleImage']])
Z(z[10])
Z(z[11])
Z([[2,'&&'],[[6],[[7],[3,'currentTabData']],[3,'list']],[[6],[[6],[[7],[3,'currentTabData']],[3,'list']],[3,'length']]])
Z([[6],[[7],[3,'currentTabData']],[3,'list']])
Z(z[4])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[25])
Z(z[26])
Z([a,z[27][1],z[27][2]])
Z(z[28])
Z(z[29])
Z(z[30])
Z([[2,'||'],[[6],[[7],[3,'currentTabData']],[3,'isLoading']],[[6],[[7],[3,'currentTabData']],[3,'errMsg']]])
Z([[6],[[7],[3,'currentTabData']],[3,'paging']])
Z([[6],[[6],[[7],[3,'currentTabData']],[3,'paging']],[3,'hasMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_9=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_9_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
var o0B=_v()
_(b9B,o0B)
if(_oz(z,1,e,s,gg)){o0B.wxVkey=1
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_mz(z,'view',['class',5,'data-val_lab',1,'data-view_bid',2,'id',3],[],cDC,fCC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,9,cDC,fCC,gg)){oHC.wxVkey=1
}
var lIC=_mz(z,'view',['class',10,'style',1],[],cDC,fCC,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,12,cDC,fCC,gg)){aJC.wxVkey=1
var eLC=_v()
_(aJC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_mz(z,'navigator',['catchtap',15,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6,'url',7],[],xOC,oNC,gg)
var hSC=_n('view')
_rz(z,hSC,'class',23,xOC,oNC,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,25,xOC,oNC,gg)){oTC.wxVkey=1
}
var cUC=_n('view')
_rz(z,cUC,'class',26,xOC,oNC,gg)
var lWC=_n('view')
_rz(z,lWC,'class',27,xOC,oNC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,28,xOC,oNC,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,29,xOC,oNC,gg)){tYC.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
_(cUC,lWC)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,30,xOC,oNC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
_(hSC,cUC)
oTC.wxXCkey=1
_(cRC,hSC)
_(oPC,cRC)
return oPC
}
eLC.wxXCkey=2
_2z(z,13,bMC,cDC,fCC,gg,eLC,'item','index','index')
}
else if(_oz(z,31,cDC,fCC,gg)){aJC.wxVkey=2
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,32,cDC,fCC,gg)){tKC.wxVkey=1
var eZC=_v()
_(tKC,eZC)
if(_oz(z,33,cDC,fCC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
_(cGC,lIC)
oHC.wxXCkey=1
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=2
_2z(z,3,oBC,e,s,gg,xAC,'floor','index','index')
}
else{o0B.wxVkey=2
var b1C=_mz(z,'view',['class',34,'data-val_lab',1,'data-view_bid',2,'id',3],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,38,e,s,gg)){o2C.wxVkey=1
}
var x3C=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,41,e,s,gg)){o4C.wxVkey=1
var c6C=_v()
_(o4C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'navigator',['catchtap',44,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6,'url',7],[],c9C,o8C,gg)
var tCD=_n('view')
_rz(z,tCD,'class',52,c9C,o8C,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,53,c9C,o8C,gg)){eDD.wxVkey=1
}
var bED=_n('view')
_rz(z,bED,'class',54,c9C,o8C,gg)
var xGD=_n('view')
_rz(z,xGD,'class',55,c9C,o8C,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,56,c9C,o8C,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,57,c9C,o8C,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(bED,xGD)
var oFD=_v()
_(bED,oFD)
if(_oz(z,58,c9C,o8C,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
_(tCD,bED)
eDD.wxXCkey=1
_(aBD,tCD)
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,42,h7C,e,s,gg,c6C,'item','index','index')
}
else if(_oz(z,59,e,s,gg)){o4C.wxVkey=2
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,60,e,s,gg)){f5C.wxVkey=1
var cJD=_v()
_(f5C,cJD)
if(_oz(z,61,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
o2C.wxXCkey=1
_(o0B,b1C)
}
o0B.wxXCkey=1
}
b9B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml'] = [$gwx36_XC_9, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml'] = $gwx36_XC_9( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();const e=2;t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{},methods:{getCompTop(){const e=wx.createSelectorQuery().in(this);setTimeout(a=>{e.selectAll(".interactionObserverTarget").boundingClientRect(e=>{const i={};e.forEach(t=>{const{id:e,top:o}=t;"number"!=typeof a&&(a=0),i[e]=a+o});const o=t.get("VISUALCUSTOMCOMPMAP");t.set("VISUALCUSTOMCOMPMAP",{...o,...i})}).exec()},300,this.scrollTop)},getPageParams:()=>getCurrentPages().slice(-1)[0].options,getTargetLink(a,i){const o={1:"maoyan://maoyan.com/web",3:"imeituan://www.meituan.com/web",60002:"dianping://web",70001:"/pages/mt/webview"},s=t.channelId;let r=a;return o[s]&&(r=`${o[s]}?url=${encodeURIComponent(a)}`,70001==s&&(r+="&f_ci=1",i==e&&(r+="&checkMyMiniLogin=1"))),r},dealGroupIds:t=>t.filter(t=>null!=t).join(","),handleError:(t,e,a,i)=>a({[t]:{...e,list:[],paging:null,errMsg:i,isLoading:!1}}),loadMore(a){let i;a&&(i=a.target.dataset.id);const o=this,{compData:s={},compId:r}=this.data;let{floorList:n=[],row:c}=s||{};const l=this.getPageParams(),{poiId:p,itemId:d,userId:h,cityId:m,latitude:g,longitude:u,uuid:I,selectId:b}=l,f=[];if(p&&d){const t=p.split(","),e=d.split(","),a=Math.min(t.length,e.length);for(let i=0;i<a;i++){const a={poiId:t[i],itemId:e[i]};a.selectType=a.itemId===b?1:0,f.push(a)}}const M={userId:h||t.$user.userId||0,cityId:m||(t.$location.city?t.$location.city.id:1),latitude:g||t.$location.latitude||0,longitude:u||t.$location.longitude||0,uuid:I||t.$uuid||0,choseDealStr:f,token:t.$user.token||""},S=t.getApiEnv(),T={test:"http://api.be.avatar.movie.test.sankuai.com/api",staging:"http://api.be.movie.st.sankuai.com/api",prod:"https://api.maoyan.com"};i&&(n=n.filter(t=>t.id===i),this.setData((t={})=>{let e={};return n.forEach(a=>{const{id:i}=a;e={...e,[i]:{...t.floorListMap[i],isLoading:!0}}}),{floorListMap:{...t.floorListMap,...e}}}));const L=n.map(a=>{const{id:i,groupIds:s,type:r=0,sortType:n=0,targetCityId:l,isNationwide:p=!1}=a,d=this.dealGroupIds(s),{paging:h={}}=this.data&&this.data.floorListMap&&this.data.floorListMap[i]||{};let{limit:m,offset:g}=h||{};const u=3*c||m;let I=0;"number"==typeof g&&(I=g+u);const b={...M,sortType:n,limit:u,offset:I,groupIds:d,channelId:t.channelId,type:r,targetCityId:p?0:l||M.cityId};if(r==e){const e=t.store.get("mtAuthToken");b.mtAccessToken=e}return new Promise((t,e)=>{wx.request({url:T[S]+"/avitrade/gateway/entertainment/getEntGroupDeals",data:b,header:{"content-type":"application/json"},success(e){const{data:s,success:n}=e&&e.data||{};if(n){const{entGroupDealList:e,paging:n}=s||{};if(e&&e.length){const s=o.data&&o.data.floorListMap&&o.data.floorListMap[i]&&o.data.floorListMap[i].list||[];let c=(e||[]).map(t=>(t.url=o.getTargetLink(t.jumpUrl,r),t)),l=s.concat(c||[]);l&&l.length?t({[i]:{...a,list:l,paging:n,errMsg:null,isLoading:!1,groupIds:d}}):t({})}else t({})}else o.handleError(i,a,t,"加载失败，请稍后重试")},fail(e){o.handleError(i,a,t,"加载失败，请稍后重试")}})})});wx.showLoading({title:"数据加载中"}),Promise.all(L).then(e=>{let a=o.data.floorListMap,s=o.data.compData&&o.data.compData.floorList||[];e.forEach(t=>{a={...a,...t}});const n=[];s=s.filter(t=>a[t.id]&&a[t.id].list&&!a[t.id].list.length?(n.push(t.id),!1):!!a[t.id]||(n.push(t.id),!1)),t.emit("VISUALHIDEFLOOR",n),s&&s.length||t.emit("VISUALCOMPHIDEREGISTER",this.data.compId),o.setData({floorListMap:a,floorList:s},()=>{const{tabSwitchCompMap:e={}}=this.data;if(e&&!e[r]||e&&e[r]&&"changeTab"!==e[r].relatedType){this.createIntersectionObserver({observeAll:!0}).relativeTo(".interactionObserverTargetRelative").observe(".interactionObserverTarget",e=>{const{id:a,intersectionRatio:i}=e;i>0&&t.emit("VISUALAUTOLIGHT",a)})}else{const t=(s||[]).filter(t=>t.id===(i||this.tabSwitchCompMap&&[r]&&this.tabSwitchCompMap[r].tabSwitchAnchor))[0];if(t&&t.id){const e=a[t.id];o.setData({currentTabData:e})}}})}).finally(()=>{o.getCompTop(),wx.hideLoading(),t.emit("VISUALHEIGHTCHANGE")})}},lifetimes:{attached(){t.emit("VISUALCOMPSHOWREGISTER",this.data.compId),t.on("VISUALSWITCHTABDATA",t=>{const{relatedType:e,relatedCompId:a,tabSwitchAnchor:i}=t||{};if(this.setData({tabSwitchCompMap:{[a]:{relatedType:e,tabSwitchAnchor:i}}}),this.tabSwitchCompMap&&this.tabSwitchCompMap[a]&&this.tabSwitchCompMap[a].tabSwitchAnchor&&"changeTab"===this.tabSwitchCompMap[a].relatedType){const{compData:t={},floorList:e,floorListMap:a={}}=this.data,o=(e||t.floorList||[]).filter(t=>t.id===i)[0];if(o&&o.id){const t=a[o.id];this.setData({currentTabData:t,tabSwitchAnchor:i})}}this.tabSwitchCompMap={[a]:{relatedType:e,tabSwitchAnchor:i}}}),this.loadMore()},detached(){t.remove("VISUALCUSTOMCOMPMAP")},ready(){t.on("VISUALSTICKYTOPCHANGE",(t,e)=>{this.scrollTop=e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listf/index.js");$gwx36_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_10 || [];
function gz$gwx36_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'floorList']],[[6],[[7],[3,'floorList']],[3,'length']]])
Z([3,'floor'])
Z([[7],[3,'floorList']])
Z([3,'interactionObserverTarget scroll-view-stats'])
Z([[6],[[7],[3,'floor']],[3,'id']])
Z([[6],[[7],[3,'floor']],[3,'titleImage']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']],[[6],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']],[3,'length']]])
Z([3,'custom-showdeal-listfhandcoupon'])
Z([[7],[3,'style']])
Z([3,'viewReport'])
Z([1,true])
Z([[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'list']])
Z([3,'verticalList'])
Z([3,'doNothing'])
Z([3,'list-item scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'id',[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'groupIds']]]],[[8],'tangramId',[[6],[[7],[3,'idBox']],[3,'tangramId']]]])
Z([3,'b_movie_xdszgfum_mc'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'custom',[[8],'id',[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'groupIds']]]]])
Z([3,'b_movie_xdszgfum_mv'])
Z([3,'none'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'item-content'])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([a,[3,'price-info '],[[2,'?:'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'originPrice']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'totalPrice']],[[6],[[7],[3,'item']],[3,'originPrice']]]],[1,'price-info-middle'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'totalPrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'originPrice']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'totalPrice']],[[6],[[7],[3,'item']],[3,'originPrice']]]])
Z([[6],[[7],[3,'floor']],[3,'hasCoupon']])
Z([3,'drawCoupon'])
Z([3,'custom-showdeal-listfhandcoupon-couponinfo scroll-view-stats'])
Z([[7],[3,'index']])
Z([[8],'coupon_id',[[6],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'coupon']],[3,'projectId']]])
Z([3,'b_movie_78f0ihkm_mc'])
Z(z[30])
Z([3,'b_movie_78f0ihkm_mv'])
Z([3,'price-container'])
Z([[6],[[6],[[6],[[7],[3,'floorListMap']],[[6],[[7],[3,'floor']],[3,'id']]],[3,'coupon']],[3,'price']])
Z(z[35])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_10=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_10_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_v()
_(oLD,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_mz(z,'view',['class',3,'id',1],[],aPD,lOD,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,aPD,lOD,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(bSD,xUD)
if(_oz(z,6,aPD,lOD,gg)){xUD.wxVkey=1
var oVD=_mz(z,'view',['class',7,'style',1],[],aPD,lOD,gg)
var cXD=_mz(z,'scroll-view',['bindscroll',9,'scrollX',1],[],aPD,lOD,gg)
var hYD=_v()
_(cXD,hYD)
var oZD=function(o2D,c1D,l3D,gg){
var t5D=_mz(z,'navigator',['catchtap',13,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6,'url',7],[],o2D,c1D,gg)
var e6D=_n('view')
_rz(z,e6D,'class',21,o2D,c1D,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,22,o2D,c1D,gg)){b7D.wxVkey=1
}
var o8D=_n('view')
_rz(z,o8D,'class',23,o2D,c1D,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,24,o2D,c1D,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,25,o2D,c1D,gg)){o0D.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
_(e6D,o8D)
b7D.wxXCkey=1
_(t5D,e6D)
_(l3D,t5D)
return l3D
}
hYD.wxXCkey=2
_2z(z,11,oZD,aPD,lOD,gg,hYD,'item','index','verticalList')
_(oVD,cXD)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,26,aPD,lOD,gg)){fWD.wxVkey=1
var fAE=_mz(z,'view',['catchtap',27,'class',1,'data-index',2,'data-tag_lab',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6],[],aPD,lOD,gg)
var cBE=_n('view')
_rz(z,cBE,'class',34,aPD,lOD,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,35,aPD,lOD,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,36,aPD,lOD,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(fAE,cBE)
_(fWD,fAE)
}
fWD.wxXCkey=1
_(xUD,oVD)
}
oTD.wxXCkey=1
xUD.wxXCkey=1
_(tQD,bSD)
return tQD
}
cMD.wxXCkey=2
_2z(z,2,oND,e,s,gg,cMD,'floor','index','')
}
oLD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.wxml'] = [$gwx36_XC_10, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.wxml'] = $gwx36_XC_10( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();const e=2;t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}},idBox:{type:Object}},data:{},methods:{drawCoupon(e){if(this.drawing)return;this.drawing=!0;const{dataset:o}=e.currentTarget,{index:i}=o,{floorList:a}=this.data.compData;t.emit("VISUALCOMPDRAWCOUPON",a[i].coupon),this.setTimeout(()=>{this.drawing=!1},1e3)},getCompTop(){const e=wx.createSelectorQuery().in(this);setTimeout(o=>{e.selectAll(".interactionObserverTarget").boundingClientRect(e=>{const i={};e.forEach(t=>{const{id:e,top:a}=t;"number"!=typeof o&&(o=0),i[e]=o+a});const a=t.get("VISUALCUSTOMCOMPMAP");t.set("VISUALCUSTOMCOMPMAP",{...a,...i})}).exec()},300,this.scrollTop)},getPageParams:()=>getCurrentPages().slice(-1)[0].options,getTargetLink(o,i){const a={1:"maoyan://maoyan.com/web",3:"imeituan://www.meituan.com/web",60002:"dianping://web",70001:"/pages/mt/webview"},s=t.channelId;let r=o;return a[s]&&(r=`${a[s]}?url=${encodeURIComponent(o)}`,70001==s&&(r+="&f_ci=1",i==e&&(r+="&checkMyMiniLogin=1"))),r},dealGroupIds:t=>t.filter(t=>null!=t).join(","),handleError:(t,e,o,i)=>o({[t]:{...e,list:[],paging:null,errMsg:i,isLoading:!1}}),loadMore(o){let i;o&&(i=o.target.dataset.id);const a=this,{compData:s={}}=this.data;let{floorList:r=[],row:n}=s;const l=this.getPageParams(),{poiId:c,itemId:d,userId:p,cityId:g,latitude:m,longitude:u,uuid:h,selectId:I}=l,L=[];if(c&&d){const t=c.split(","),e=d.split(","),o=Math.min(t.length,e.length);for(let i=0;i<o;i++){const o={poiId:t[i],itemId:e[i]};o.selectType=o.itemId===I?1:0,L.push(o)}}const f={userId:p||t.$user.userId||0,cityId:g||(t.$location.city?t.$location.city.id:1),latitude:m||t.$location.latitude||0,longitude:u||t.$location.longitude||0,uuid:h||t.$uuid||0,choseDealStr:L,token:t.$user.token||""},y=t.getApiEnv(),T={test:"http://api.be.avatar.movie.test.sankuai.com/api",staging:"http://api.be.movie.st.sankuai.com/api",prod:"https://api.maoyan.com"};i&&(r=r.filter(t=>t.id===i),this.setData((t={})=>{let e={};return r.forEach(o=>{const{id:i}=o;e={...e,[i]:{...t.floorListMap[i],isLoading:!0}}}),{floorListMap:{...t.floorListMap,...e}}}));const M=r.map(o=>{const{id:i,groupIds:s,limit:r=20,type:n=0,sortType:l=0,targetCityId:c,url:d}=o,p=this.dealGroupIds(s),g={...f,sortType:l,limit:r,offset:0,groupIds:p,channelId:t.channelId,type:n,targetCityId:c||f.cityId};if(n==e){const e=t.store.get("mtAuthToken");g.mtAccessToken=e}return new Promise((t,e)=>{wx.request({url:T[y]+"/avitrade/gateway/entertainment/getEntGroupDeals",data:g,header:{"content-type":"application/json"},success(e){const{data:s,success:r}=e&&e.data||{};if(r){const{entGroupDealList:e,paging:r}=s||{};if(e&&e.length){const s=a.data&&a.data.floorListMap&&a.data.floorListMap[i]&&a.data.floorListMap[i].list||[];let l=(e||[]).map(t=>(t.url=a.getTargetLink(t.jumpUrl,n),t)),c=s.concat(l);!c||!c.length||c.length<3?t({}):t({[i]:{...o,list:c,paging:r,errMsg:null,isLoading:!1,groupIds:p,url:a.getTargetLink(d)}})}else t({})}else t({})},fail(e){t({})}})})});wx.showLoading({title:"数据加载中"}),Promise.all(M).then(e=>{let o=a.data.floorListMap,i=a.data.compData.floorList;e.forEach(t=>{o={...o,...t}});const s=[];i=i.filter(t=>!!o[t.id]||(s.push(t.id),!1)),t.emit("VISUALHIDEFLOOR",s),i&&i.length||t.emit("VISUALCOMPHIDEREGISTER",this.data.compId),a.setData({floorListMap:o,floorList:i},()=>{this.createIntersectionObserver({observeAll:!0}).relativeTo(".interactionObserverTargetRelative").observe(".interactionObserverTarget",e=>{const{id:o,intersectionRatio:i}=e;i>0&&t.emit("VISUALAUTOLIGHT",o)})})}).finally(()=>{a.getCompTop(),wx.hideLoading(),t.emit("VISUALHEIGHTCHANGE")})}},lifetimes:{attached(){t.emit("VISUALCOMPSHOWREGISTER",this.data.compId),this.loadMore(),this.setData({floorList:this.data.compData.floorList})},detached(){t.remove("VISUALCUSTOMCOMPMAP"),this.drawing=!1},ready(){t.on("VISUALSTICKYTOPCHANGE",(t,e)=>{this.scrollTop=e})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listfhandcoupon/index.js");$gwx36_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_11 || [];
function gz$gwx36_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-showdeal-horizontal scroll-view-stats'])
Z([[8],'custom',[[8],'id',[[7],[3,'groupIds']]]])
Z([[6],[[7],[3,'compProps']],[3,'mv']])
Z([[7],[3,'style']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'compData']],[3,'link']],[[7],[3,'paging']]],[[2,'>'],[[6],[[7],[3,'paging']],[3,'total']],[1,10]]])
Z([[2,'&&'],[[6],[[7],[3,'compData']],[3,'list']],[[6],[[6],[[7],[3,'compData']],[3,'list']],[3,'length']]])
Z([3,'viewReport'])
Z([3,'list'])
Z([1,true])
Z([[6],[[7],[3,'compData']],[3,'list']])
Z([3,'horizontalList'])
Z(z[5])
Z([3,'doNothing'])
Z([3,'scroll-view-stats list-item'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'id',[[7],[3,'groupIds']]]])
Z([3,'b_movie_s1rf7iqw_mc'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'custom',[[8],'id',[[7],[3,'groupIds']]]]])
Z([3,'b_movie_s1rf7iqw_mv'])
Z([3,'none'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([3,'price'])
Z([a,[3,'background-image:url('],[[6],[[7],[3,'compData']],[3,'btnBackgroundImage']],[3,')']])
Z([[6],[[7],[3,'item']],[3,'totalPrice']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'originPrice']],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[1,0]]],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'totalPrice']]]]]])
Z([[2,'||'],[[7],[3,'isLoading']],[[7],[3,'errMsg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_11=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_11_1()
var oFE=_mz(z,'view',['class',0,'data-val_lab',1,'data-view_bid',1,'style',2],[],e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,4,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,5,e,s,gg)){aHE.wxVkey=1
var tIE=_mz(z,'scroll-view',['bindscroll',6,'class',1,'scrollX',2],[],e,s,gg)
var eJE=_v()
_(tIE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_v()
_(oNE,cPE)
if(_oz(z,11,xME,oLE,gg)){cPE.wxVkey=1
var hQE=_mz(z,'navigator',['catchtap',12,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6,'url',7],[],xME,oLE,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,20,xME,oLE,gg)){oRE.wxVkey=1
}
var cSE=_mz(z,'view',['class',21,'style',1],[],xME,oLE,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,23,xME,oLE,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,24,xME,oLE,gg)){lUE.wxVkey=1
}
oTE.wxXCkey=1
lUE.wxXCkey=1
_(hQE,cSE)
oRE.wxXCkey=1
_(cPE,hQE)
}
cPE.wxXCkey=1
return oNE
}
eJE.wxXCkey=2
_2z(z,9,bKE,e,s,gg,eJE,'item','index','horizontalList')
_(aHE,tIE)
}
else if(_oz(z,25,e,s,gg)){aHE.wxVkey=2
}
lGE.wxXCkey=1
aHE.wxXCkey=1
_(r,oFE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml'] = [$gwx36_XC_11, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml'] = $gwx36_XC_11( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();const e=2;t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{},methods:{dealGroupIds:t=>t.filter(t=>null!=t).join(","),getPageParams:()=>getCurrentPages().slice(-1)[0].options,getTargetLink(a,i){const s={1:"maoyan://maoyan.com/web",3:"imeituan://www.meituan.com/web",60002:"dianping://web",70001:"/pages/mt/webview"},o=t.channelId;let n=a;return s[o]&&(n=`${s[o]}?url=${encodeURIComponent(a)}`,70001==o&&(n+="&f_ci=1",i==e&&(n+="&checkMyMiniLogin=1"))),n}},lifetimes:{attached(){t.emit("VISUALCOMPSHOWREGISTER",this.data.compId);const{compData:a={}}=this.data,i=this,{urlList:s=[],groupIds:o,type:n=0,sortType:r=1,targetCityId:c}=a;let d="";s.forEach(e=>{const{channel:a,url:i}=e;t&&t.channelId==a&&(d=i)});const p=this.dealGroupIds(o),l=this.getPageParams(),{poiId:m,itemId:g,userId:u,cityId:I,latitude:h,longitude:y,uuid:D,selectId:E}=l,L=[];if(m&&g){const t=m.split(","),e=g.split(","),a=Math.min(t.length,e.length);for(let i=0;i<a;i++){const a={poiId:t[i],itemId:e[i]};a.selectType=a.itemId===E?1:0,L.push(a)}}const H={userId:u||t.$user.userId||0,cityId:I||(t.$location.city?t.$location.city.id:1),latitude:h||t.$location.latitude||0,longitude:y||t.$location.longitude||0,uuid:D||t.$uuid||0,choseDealStr:L,token:t.$user.token||""},b=t.getApiEnv();wx.showLoading({title:"数据加载中"}),this.setData({isLoading:!0});const A={...H,sortType:r,limit:10,offset:0,groupIds:p,channelId:t.channelId,type:n,targetCityId:c||H.cityId};if(n==e){const e=t.store.get("mtAuthToken");A.mtAccessToken=e}wx.request({url:{test:"http://api.be.avatar.movie.test.sankuai.com/api",staging:"http://api.be.movie.st.sankuai.com/api",prod:"https://api.maoyan.com"}[b]+"/avitrade/gateway/entertainment/getEntGroupDeals",data:A,header:{"content-type":"application/json"},success(e){const{data:s,success:o}=e&&e.data||{};if(o){const{entGroupDealList:e,paging:o}=s||{};if(e&&e.length){let s=(e||[]).map(t=>(t.url=i.getTargetLink(t.jumpUrl,n),t));i.setData({errMsg:null,compData:{...a,list:s,link:d},groupIds:p,paging:o},()=>{t.emit("VISUALHEIGHTCHANGE")})}else i.setData({errMsg:"暂无数据"},()=>{t.emit("VISUALCOMPHIDEREGISTER",i.data.compId),t.emit("VISUALHEIGHTCHANGE")})}else i.setData({errMsg:"加载失败，请稍后重试"},()=>{t.emit("VISUALHEIGHTCHANGE")});wx.hideLoading(),i.setData({isLoading:!1},()=>{t.emit("VISUALHEIGHTCHANGE")})},fail(e){wx.hideLoading(),i.setData({isLoading:!1},()=>{t.emit("VISUALHEIGHTCHANGE")}),i.toast("加载失败，请稍后重试")}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listh/index.js");$gwx36_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_12 || [];
function gz$gwx36_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-showdeal-vertical scroll-view-stats'])
Z([[8],'custom',[[8],'id',[[7],[3,'groupIds']]]])
Z([[6],[[7],[3,'compProps']],[3,'mv']])
Z([[7],[3,'style']])
Z([[2,'&&'],[[6],[[7],[3,'compData']],[3,'list']],[[6],[[6],[[7],[3,'compData']],[3,'list']],[3,'length']]])
Z([[6],[[7],[3,'compData']],[3,'list']])
Z([3,'verticalList'])
Z([3,'doNothing'])
Z([3,'list-item scroll-view-stats'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'id',[[7],[3,'groupIds']]]])
Z([3,'b_movie_f65f9at6_mc'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'deal_id',[[6],[[7],[3,'item']],[3,'itemId']]]],[[8],'custom',[[8],'id',[[7],[3,'groupIds']]]]])
Z([3,'b_movie_f65f9at6_mv'])
Z([3,'none'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([3,'row price-container'])
Z([3,'price-info'])
Z([3,'row'])
Z([3,'align-items: baseline;'])
Z([[6],[[7],[3,'item']],[3,'totalPrice']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'originPrice']],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[1,0]]],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'totalPrice']]]]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'activityPrice']],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'activityPrice']]]],[1,0]]],[[2,'>'],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'originPrice']]]],[[12],[[6],[[7],[3,'h']],[3,'toNumber']],[[5],[[6],[[7],[3,'item']],[3,'totalPrice']]]]]])
Z([[6],[[7],[3,'item']],[3,'salesNumYearDesc']])
Z([[2,'||'],[[7],[3,'isLoading']],[[7],[3,'errMsg']]])
Z([[7],[3,'paging']])
Z([3,'more-container'])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]],[[6],[[7],[3,'compData']],[3,'showNomore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_12=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_12_1()
var tWE=_mz(z,'view',['class',0,'data-val_lab',1,'data-view_bid',1,'style',2],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,4,e,s,gg)){eXE.wxVkey=1
var oZE=_v()
_(eXE,oZE)
var x1E=function(f3E,o2E,c4E,gg){
var o6E=_mz(z,'navigator',['catchtap',7,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6,'url',7],[],f3E,o2E,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,15,f3E,o2E,gg)){c7E.wxVkey=1
}
var o8E=_n('view')
_rz(z,o8E,'class',16,f3E,o2E,gg)
var a0E=_n('view')
_rz(z,a0E,'class',17,f3E,o2E,gg)
var eBF=_mz(z,'view',['class',18,'style',1],[],f3E,o2E,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,20,f3E,o2E,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,21,f3E,o2E,gg)){oDF.wxVkey=1
}
bCF.wxXCkey=1
oDF.wxXCkey=1
_(a0E,eBF)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,22,f3E,o2E,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
_(o8E,a0E)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,23,f3E,o2E,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
_(o6E,o8E)
c7E.wxXCkey=1
_(c4E,o6E)
return c4E
}
oZE.wxXCkey=2
_2z(z,5,x1E,e,s,gg,oZE,'item','index','verticalList')
}
else if(_oz(z,24,e,s,gg)){eXE.wxVkey=2
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,25,e,s,gg)){bYE.wxVkey=1
var xEF=_n('view')
_rz(z,xEF,'class',26,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,27,e,s,gg)){oFF.wxVkey=1
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,28,e,s,gg)){fGF.wxVkey=1
}
oFF.wxXCkey=1
fGF.wxXCkey=1
_(bYE,xEF)
}
eXE.wxXCkey=1
bYE.wxXCkey=1
_(r,tWE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml'] = [$gwx36_XC_12, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml'] = $gwx36_XC_12( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();const e=2;t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}},visualListenActive:{type:Array,observer(t){let{compProps:e={},compData:a={}}=this.data||{};const{listen:o=[]}=e;for(let e of o){const{id:o,groupIds:s}=e;if(t.includes(o)&&a.groupIds.toString()!==s.toString()){a.groupIds=s,this.setData({compData:a}),this.loadMore({offset:0});break}}}}},data:{},methods:{getPageParams:()=>getCurrentPages().slice(-1)[0].options,getTargetLink(a,o){const s={1:"maoyan://maoyan.com/web",3:"imeituan://www.meituan.com/web",60002:"dianping://web",70001:"/pages/mt/webview"},i=t.channelId;let n=a;return s[i]&&(n=`${s[i]}?url=${encodeURIComponent(a)}`,70001==i&&(n+="&f_ci=1",o==e&&(n+="&checkMyMiniLogin=1"))),n},dealGroupIds:t=>t.filter(t=>null!=t).join(","),showErrMsg(t){const{compData:e}=this.data;this.setData({isLoading:!1,paging:null,errMsg:t,compData:{...e,list:[]}})},loadMore(a){const o=this,{offset:s}=a||{},{compData:i={},compProps:n,paging:r={}}=this.data,{limit:p,list:c=[],type:d=0,sortType:l=0,targetCityId:g}=i;let{groupIds:m=[]}=i;const{listen:u=[]}=n;a||m.length||!u.length||(m=u[0].groupIds);let{hasMore:h,limit:I,offset:y,total:f}=r||{};const D=p||I||5;let b=0;"number"==typeof s?b=s:"number"==typeof y&&(b=y+D);const w=this.dealGroupIds(m);this.setData({groupIds:w});const E=this.getPageParams(),{poiId:L,itemId:M,userId:v,cityId:A,latitude:S,longitude:G,uuid:T,selectId:H}=E,P=[];if(L&&M){const t=L.split(","),e=M.split(","),a=Math.min(t.length,e.length);for(let o=0;o<a;o++){const a={poiId:t[o],itemId:e[o]};a.selectType=a.itemId===H?1:0,P.push(a)}}const k={userId:v||t.$user.userId||0,cityId:A||(t.$location.city?t.$location.city.id:1),latitude:S||t.$location.latitude||0,longitude:G||t.$location.longitude||0,uuid:T||t.$uuid||0,choseDealStr:P,token:t.$user.token||""},C=t.getApiEnv();wx.showLoading({title:"数据加载中"}),this.setData({isLoading:!0});const $={...k,sortType:l,limit:D,offset:b,groupIds:w,channelId:t.channelId,type:d,targetCityId:g||k.cityId};if(d==e){const e=t.store.get("mtAuthToken");$.mtAccessToken=e}wx.request({url:{test:"http://api.be.avatar.movie.test.sankuai.com/api",staging:"http://api.be.movie.st.sankuai.com/api",prod:"https://api.maoyan.com"}[C]+"/avitrade/gateway/entertainment/getEntGroupDeals",data:$,header:{"content-type":"application/json"},success(e){const{data:a,success:s}=e&&e.data||{};if(s){const{entGroupDealList:e,paging:s}=a||{};if(e&&e.length){let a=(e||[]).map(t=>(t.url=o.getTargetLink(t.jumpUrl,d),t)),n=[];0!==b&&(n=c),o.setData({compData:{...i,list:n.concat(a)},groupIds:w,paging:s,errMsg:null,isLoading:!1},()=>{t.emit("VISUALHEIGHTCHANGE")})}else o.showErrMsg("暂无数据"),u.length||t.emit("VISUALCOMPHIDEREGISTER",o.data.compId)}else t.emit("VISUALHEIGHTCHANGE"),o.showErrMsg("加载失败，请稍后重试");wx.hideLoading()},fail(e){t.emit("VISUALHEIGHTCHANGE"),o.showErrMsg("加载失败，请稍后重试"),wx.hideLoading()}})}},lifetimes:{attached(){t.emit("VISUALCOMPSHOWREGISTER",this.data.compId),this.loadMore()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Listv/index.js");$gwx36_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_13 || [];
function gz$gwx36_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tabItems']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_13=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_13_1()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'] = [$gwx36_XC_13, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'] = $gwx36_XC_13( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){require("../../../../../scripts/utils");let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{tabStyle:"",checkedStyle:"",containerStyle:"",containerHeight:""},methods:{changeChecked(e){if(this.lock)return;let o;const{compData:a}=this.data,c=t.get("VISUALCUSTOMCOMPMAP");if("string"==typeof e)o=e;else{this.lock=!0;const{tab:t}=e.target.dataset,{anchor:a}=t;o=a}this.anchorList.includes(o)&&this.setData({checkedItemAnchor:o,toView:`${this.data.compId}-${o}`}),"changeTab"===a.relatedType&&a.relatedCompId?(this.lock=!1,o&&t.emit("VISUALSWITCHTABDATA",{tabSwitchAnchor:o,relatedType:a.relatedType,relatedCompId:a.relatedCompId})):"string"!=typeof e&&wx.pageScrollTo({scrollTop:c[o]-this.scrollOffsetTop,duration:300,complete:()=>{setTimeout(()=>{this.lock=!1},100)}})}},lifetimes:{attached(){let t="";const{compData:e,compProps:o,tabItems:a}=this.data;if(e.checkedBackgroundColor||e.tabCheckedFontColor){const t=`background-color: ${e.checkedBackgroundColor} !important; color: ${e.tabCheckedFontColor};`;this.setData({checkedStyle:t})}"multipleRow"==e.arrangeType&&e.tabItems.length>4&&(t=84*Math.ceil((a||e.tabItems).length/5)),this.setData({tabStyle:";color: "+e.tabFontColor,containerHeight:t?`;height:${t}rpx`:"",containerStyle:";background-color: "+e.tabBackgroundColor})},ready(){const{compData:e,tabItems:o}=this.data,a=wx.createSelectorQuery().in(this),c=()=>{setTimeout(e=>{a.select(".custom-showdeal-tab-container").boundingClientRect(o=>{"number"!=typeof e&&(e=0),o&&(this.compTop=e+o.top,this.compHeight||(this.compHeight=o.height,this.scrollOffsetTop=t.stickyTop+this.compHeight+t.rpx2px(20)))}).exec()},300,this.scrollTop)};c(),t.on("VISUALSTICKYTOPCHANGE",(e,o)=>{this.scrollTop=o,this.needScrollTop=e;(()=>{const e=this.needScrollTop>this.compTop;this.setData({isFix:e,customStyle:e?`top:${t.stickyTop}px`:""})})()}),t.on("VISUALHEIGHTCHANGE",()=>{c()}),"changeTab"===e.relatedType&&e.relatedCompId?setTimeout(()=>{t.emit("VISUALSWITCHTABDATA",{relatedType:e.relatedType,relatedCompId:e.relatedCompId,tabSwitchAnchor:(e.tabItems[0]||{}).anchor})},100):t.on("VISUALPAGEREACHBOTTOM",t=>{if(!this.lock&&t){const t=this.anchorList[this.anchorList.length-1];this.changeChecked(t)}}),t.on("VISUALHIDEFLOOR",t=>{const{checkedItemAnchor:a=""}=this.data;let c="",s=(o||e.tabItems||[]).filter(e=>!t.includes(e.anchor));if("anchorTab"===e.relatedType&&s.length<3&&(s=[]),"multipleRow"==e.arrangeType&&s.length>4&&(c=84*Math.ceil(s.length/5)),this.anchorList=s.map(t=>t.anchor),"changeTab"===e.relatedType&&e.relatedCompId&&!a&&this.anchorList.length){const t=this.anchorList[0];this.changeChecked(t)}this.setData({tabItems:s,containerHeight:c?`;height: ${c}rpx`:""})}),setTimeout(()=>{t.on("VISUALAUTOLIGHT",t=>{this.changeChecked(t)})},500),this.anchorList=e.tabItems.map(t=>t.anchor)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js");$gwx36_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_14 || [];
function gz$gwx36_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-showdeal-tag-multiple-row'])
Z([a,[3,'custom-showdeal-tag-container '],[[6],[[7],[3,'compData']],[3,'arrangeType']]])
Z([[7],[3,'compId']])
Z([a,[[7],[3,'style']],[[7],[3,'containerStyle']]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'compData']],[3,'arrangeType']],[1,'multipleRow']],[[7],[3,'isFix']]])
Z([3,'viewReport'])
Z([a,[3,'custom-showdeal-tag '],[[2,'?:'],[[7],[3,'isFix']],[1,'sticky'],[1,'']]])
Z([[7],[3,'toView']])
Z([1,true])
Z([[2,'?:'],[[7],[3,'isFix']],[[7],[3,'stickyTop']],[1,'']])
Z([[6],[[7],[3,'compData']],[3,'canUnfold']])
Z([[9],[[9],[[8],'tagItems',[[6],[[7],[3,'compData']],[3,'tagItems']]],[[8],'checkedItemIndex',[[7],[3,'checkedItemIndex']]]],[[8],'checkedStyle',[[7],[3,'checkedStyle']]]])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'compData']],[3,'canUnfold']],[[7],[3,'isFix']]])
Z([[2,'&&'],[[6],[[7],[3,'compData']],[3,'canUnfold']],[[2,'==='],[[6],[[7],[3,'compData']],[3,'arrangeType']],[1,'singleRow']]])
Z([[7],[3,'unfoldStatus']])
Z([3,'hideUnfoldPanel'])
Z([3,'doNothing'])
Z([3,'unfold-container'])
Z([[7],[3,'stickyTop']])
Z(z[17])
Z([3,'unfold-box'])
Z(z[11])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_14=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml'];d_[x[0]]={}
d_[x[0]]["custom-showdeal-tag-multiple-row"]=function(e,s,r,gg){
var z=gz$gwx36_XC_14_1()
var b=x[0]+':custom-showdeal-tag-multiple-row'
r.wxVkey=b
gg.f=$gdc(f_["./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_14_1()
var oLF=_mz(z,'view',['class',1,'id',1,'style',2],[],e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,4,e,s,gg)){lMF.wxVkey=1
var ePF=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',5,'class',1,'scrollIntoView',2,'scrollX',3,'style',4],[],e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,10,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
_(lMF,ePF)
}
else{lMF.wxVkey=2
var oRF=_v()
_(lMF,oRF)
var xSF=_oz(z,12,e,s,gg)
var oTF=_gd(x[0],xSF,e_,d_)
if(oTF){
var fUF=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
oRF.wxXCkey=3
oTF(fUF,fUF,oRF,gg)
gg.f=cur_globalf
}
else _w(xSF,x[0],33,18)
}
var aNF=_v()
_(oLF,aNF)
if(_oz(z,13,e,s,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(oLF,tOF)
if(_oz(z,14,e,s,gg)){tOF.wxVkey=1
}
lMF.wxXCkey=1
aNF.wxXCkey=1
tOF.wxXCkey=1
_(r,oLF)
var cKF=_v()
_(r,cKF)
if(_oz(z,15,e,s,gg)){cKF.wxVkey=1
var cVF=_mz(z,'view',['catchtap',16,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var hWF=_mz(z,'view',['catchtap',20,'class',1],[],e,s,gg)
var oXF=_v()
_(hWF,oXF)
var cYF=_oz(z,23,e,s,gg)
var oZF=_gd(x[0],cYF,e_,d_)
if(oZF){
var l1F=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
oXF.wxXCkey=3
oZF(l1F,l1F,oXF,gg)
gg.f=cur_globalf
}
else _w(cYF,x[0],46,20)
_(cVF,hWF)
_(cKF,cVF)
}
cKF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml'] = [$gwx36_XC_14, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml'] = $gwx36_XC_14( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){const t=require("../../../../../scripts/utils");let e=getApp();e.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t+";"})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{checkedItemIndex:0,checkedStyle:"",foldIcon:"https://p0.pipi.cn/tangram/test/1eb51ee44a5e6d63f719524f7cc53fcf.png?imageMogr2/thumbnail/2500x2500%3E",unfoldIcon:"https://p0.pipi.cn/tangram/prod/57dfbda6bf46efe7b197e7a5bfb99993.png?imageMogr2/thumbnail/2500x2500%3E",stickyTop:`top: ${e.stickyTop}px`},methods:{changeChecked(t){const{tag:o,index:a}=t.target.dataset;this.setData({checkedItemIndex:a,toView:`${this.data.compId}-${a}`,unfoldStatus:!1}),this.data.isFix&&wx.pageScrollTo({selector:"#tangramVisual >>> #"+this.data.compId,offsetTop:-(e.stickyTop+30)});const{compData:s}=this.data,i=e.get("visualListenActive")||[],c=(s.tagItems||[]).map(t=>t.id);let p=i.filter(t=>!c.includes(t));p.push(o.id),e.set("visualListenActive",p),this.triggerEvent("listenActiveChange",{},{bubbles:!0,composed:!0})},showUnfoldPanel(){this.setData({unfoldStatus:!0}),wx.pageScrollTo({selector:"#tangramVisual >>> #"+this.data.compId,offsetTop:-(e.stickyTop+30)})},hideUnfoldPanel(){this.setData({unfoldStatus:!1})}},lifetimes:{attached(){const{compData:t,compProps:e}=this.data;if(t.checkedBackgroundColor){const e=`background-color: ${t.checkedBackgroundColor} !important;`;this.setData({checkedStyle:e})}let o="56";"multipleRow"==t.arrangeType&&(o=72*Math.ceil(t.tagItems.length/5)),this.setData({containerStyle:`height:${o}rpx`})},ready(){const o=wx.createSelectorQuery().in(this),a=()=>{setTimeout(t=>{o.select(".custom-showdeal-tag-container").boundingClientRect(e=>{"number"!=typeof t&&(t=0),e&&(this.compTop=t+e.top,this.compHeight||(this.compHeight=e.height))}).exec()},300,this.scrollTop)};a(),e.on("VISUALSTICKYTOPCHANGE",(e,o)=>{this.scrollTop=o,this.needScrollTop=e;t.throttle(()=>{const t=this.needScrollTop>this.compTop;this.setData({isFix:t})},300)()}),e.on("VISUALHEIGHTCHANGE",t.throttle(()=>{a()},300))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tag/index.js");