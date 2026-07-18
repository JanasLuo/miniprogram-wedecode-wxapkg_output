var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.json'] = {"component":true,"usingComponents":{"invite":"./Invite","call":"./Call","toast":"./Toast"}};
		__wxAppCode__['jdrtcCallKit/page/call/call.json'] = {"usingComponents":{"jdrtcCallKit":"../../miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__=__wxAppCode__||{};var __mainPageFrameReady__=__globalThis.__mainPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22miniprogram_npm/@vant/weapp/goods-action-button/index\x22]{-webkit-flex:1;flex:1}\n[is\x3d\x22miniprogram_npm/@vant/weapp/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22miniprogram_npm/@vant/weapp/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22miniprogram_npm/@vant/weapp/tabbar-item/index\x22]{-webkit-flex:1;flex:1}\n",])();setCssToHead([],undefined,{path:"./jdrtcCallKit/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__mainPageFrameReady__();$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'multi']],[1,'timer-multi'],[1,'timer-single']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleVideo']])
Z([[7],[3,'isCountdown']])
Z([[7],[3,'isPartnerJoined']])
Z([[2,'>='],[[7],[3,'countDownCallTimerCount']],[1,0]])
Z([a,[3,'剩余通话时长 '],[[7],[3,'countDownCallTimerCountFormat']]])
Z([3,'已超出预约通话时长'])
Z([a,[[7],[3,'callTimerCountFormat']]])
Z([a,z[8][1]])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleAudio']])
Z([3,'otoaudio-container'])
Z([[6],[[7],[3,'pusher']],[3,'audioQuality']])
Z([[6],[[7],[3,'pusher']],[3,'audioVolumeType']])
Z([[6],[[7],[3,'pusher']],[3,'enableAutoFocus']])
Z([[6],[[7],[3,'pusher']],[3,'autopush']])
Z([3,'_pusherAudioVolumeNotify'])
Z([3,'_pusherErrorHandler'])
Z([3,'_pusherNetStatusHandler'])
Z([3,'_pusherStateChangeHandler'])
Z([[6],[[7],[3,'pusher']],[3,'frontCamera']])
Z([[6],[[7],[3,'pusher']],[3,'enableAgc']])
Z([[6],[[7],[3,'pusher']],[3,'enableAns']])
Z([[6],[[7],[3,'pusher']],[3,'enableCamera']])
Z([[6],[[7],[3,'pusher']],[3,'enableEarMonitor']])
Z([[6],[[7],[3,'pusher']],[3,'enableMic']])
Z([[6],[[7],[3,'pusher']],[3,'localMirror']])
Z([[6],[[7],[3,'pusher']],[3,'maxBitrate']])
Z([[6],[[7],[3,'pusher']],[3,'minBitrate']])
Z([3,'RTC'])
Z([3,'display: none; width:100%; height:100%;'])
Z([[6],[[7],[3,'pusher']],[3,'url']])
Z([[6],[[7],[3,'pusher']],[3,'enableZoom']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'autoplay']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'enableBackgroundMute']])
Z([3,'_playerAudioVolumeNotify'])
Z([3,'_playerErrorHandler'])
Z([3,'_playerFullscreenChange'])
Z([3,'_playerNetStatus'])
Z([3,'_playerStateChange'])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'streamID']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'userID']])
Z([[6],[[7],[3,'partner']],[3,'id']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'maxCache']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'minCache']])
Z(z[29])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'muteAudio']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'muteVideo']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'objectFit']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'orientation']])
Z([[6],[[6],[[7],[3,'partner']],[3,'stream']],[3,'soundMode']])
Z([[6],[[7],[3,'partner']],[3,'pullUrl']])
Z(z[30])
Z([3,'icon-size-138 otoaudio-partner-avatar'])
Z([3,'otoaudio-partner-avatar-img'])
Z([[2,'?:'],[[7],[3,'partnerAvatar']],[[7],[3,'partnerAvatar']],[[7],[3,'defaultAvatar']]])
Z([3,'otoaudio-partner-name'])
Z([a,[[2,'?:'],[[7],[3,'partnerName']],[[7],[3,'partnerName']],[1,'对方']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joining']],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'inviting']]],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'answer']]])
Z([3,'otoaudio-wait-join'])
Z([3,'正在等待对方接受邀请...'])
Z([3,'otoaudio-ops'])
Z([3,'_tapMicrophone'])
Z([3,'otoauido-op-container'])
Z([[7],[3,'micOn']])
Z([3,'size-62'])
Z([3,'aspectFill'])
Z([3,'./svgs/microphone-on.svg'])
Z([[2,'!'],[[7],[3,'micOn']]])
Z(z[65])
Z(z[66])
Z([3,'./svgs/microphone-off.svg'])
Z([3,'otoaudio-op-text'])
Z([3,'麦克风'])
Z([3,'_tapHungup'])
Z(z[63])
Z(z[65])
Z(z[66])
Z([3,'./svgs/hungup.svg'])
Z(z[72])
Z([3,'挂断'])
Z(z[2])
Z([3,'otovideo-container'])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'_handlePusherFloat'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'pusherFloat']]],[1,'full-screen'],[1,'float-window']])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z([[6],[[7],[3,'pusher']],[3,'fps']])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,[3,'display: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joined']],[1,'block'],[1,'none']],[3,';']])
Z(z[31])
Z([[6],[[7],[3,'pusher']],[3,'videoHeight']])
Z([[6],[[7],[3,'pusher']],[3,'videoWidth']])
Z(z[32])
Z([[2,'!'],[[7],[3,'playerPause']]])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z([3,'_handlePlayerFloat'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'playerFloat']]],[1,'full-screen'],[1,'float-window']])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[29])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[50])
Z([[2,'?:'],[[2,'!'],[[7],[3,'playerPause']]],[[6],[[7],[3,'partner']],[3,'pullUrl']],[1,'']])
Z([a,z[104][1],[[2,'?:'],[[6],[[7],[3,'partner']],[3,'videoState']],[1,'block'],[1,'none']],z[104][3]])
Z([[2,'==='],[[7],[3,'theme']],[1,'cm']])
Z([[2,'!=='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joined']])
Z([3,'otovideo-wait-join'])
Z([3,'otovideo-partner-infos'])
Z([3,'otovideo-partner-infos-name'])
Z([a,z[57][1]])
Z([3,'otovideo-partner-infos-join'])
Z([3,'正在等待对方接收邀请...'])
Z([3,'icon-size-65'])
Z(z[55])
Z([3,'width:100%; height:100%;'])
Z([[2,'==='],[[7],[3,'theme']],[1,'hy']])
Z(z[133])
Z([3,'otovideo-pusher-mask'])
Z([3,'otovideo-hytheme-profile'])
Z([3,'otovideo-hytheme-profile-avatar'])
Z(z[55])
Z([3,'otovideo-hytheme-profile-name'])
Z([a,z[57][1]])
Z([3,'otovideo-hytheme-wait-join'])
Z([3,'otovideo-hytheme-wait-join-title'])
Z([3,'otovideo-hytheme-wait-join-title-img'])
Z([3,'./svgs/clock.svg'])
Z([3,'ellipsis-ani'])
Z([3,'视频连接中'])
Z([3,'otovideo-hytheme-wait-join-tip'])
Z([a,[[7],[3,'callingText']]])
Z([[7],[3,'showUrgeBtn']])
Z([[2,'!'],[[7],[3,'urgeBtnClicked']]])
Z([3,'_tapUrge'])
Z([3,'otovideo-hytheme-prompt'])
Z([3,'催对方上线'])
Z([3,'otovideo-hytheme-prompted'])
Z([3,'已催促'])
Z([3,'otovideo-ops'])
Z(z[62])
Z([3,'otovideo-op-container'])
Z(z[64])
Z([3,'size-40'])
Z([3,'aspectFit'])
Z(z[67])
Z(z[68])
Z(z[170])
Z(z[171])
Z(z[71])
Z(z[64])
Z([3,'otovideo-op-text'])
Z([3,'麦克风已开'])
Z(z[68])
Z(z[178])
Z([3,'麦克风已关'])
Z(z[74])
Z(z[168])
Z(z[170])
Z(z[171])
Z(z[78])
Z(z[178])
Z(z[80])
Z([3,'_switchFrontBackCamera'])
Z(z[168])
Z(z[170])
Z(z[171])
Z([3,'./svgs/switch-camera.svg'])
Z(z[178])
Z([3,'切换摄像头'])
Z([[2,'==='],[[7],[3,'mode']],[1,'multi']])
Z([3,'multi'])
Z([3,'header'])
Z([3,'height: 36rpx;'])
Z(z[190])
Z([3,'icon-size-24'])
Z(z[66])
Z([3,'./svgs/switch-camera-white.svg'])
Z([3,'position: absolute; right: 36rpx;'])
Z([3,'wall'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'pusherZooming']],[[7],[3,'camOn']]],[1,'view-fullsize'],[[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'peersNum']],[1,0]],[[2,'<='],[[7],[3,'peersNum']],[1,3]]],[1,'view-size-175'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'peersNum']],[1,3]],[[2,'<='],[[7],[3,'peersNum']],[1,8]]],[1,'view-size-115'],[1,'view-size-85']]]])
Z([a,[3,'position: '],[[2,'?:'],[[2,'&&'],[[7],[3,'pusherZooming']],[[7],[3,'camOn']]],[1,'absolute'],[1,'relative']],[3,'; margin: 5rpx;']])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'_handlePusherZooming'])
Z([3,'multiple-livepusher'])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,z[104][1],[[2,'?:'],[[7],[3,'camOn']],[1,'block'],[1,'none']],[3,'; z-index: '],[[2,'&&'],[[7],[3,'pusherZooming']],[1,101]],[3,'; width: 100%; height: 100%;']])
Z(z[31])
Z(z[32])
Z([[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'peersNum']],[1,0]],[[2,'<='],[[7],[3,'peersNum']],[1,3]]],[1,'view-size-175'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'peersNum']],[1,3]],[[2,'<='],[[7],[3,'peersNum']],[1,8]]],[1,'view-size-115'],[1,'view-size-85']]])
Z([a,z[104][1],[[2,'?:'],[[2,'!'],[[7],[3,'camOn']]],[1,'block'],[1,'none']],z[104][3]])
Z([3,''])
Z(z[234])
Z([3,'false'])
Z(z[66])
Z([[2,'?:'],[[7],[3,'avatar']],[[7],[3,'avatar']],[[7],[3,'defaultAvatar']]])
Z(z[142])
Z(z[234])
Z(z[234])
Z([3,'icon-size-24 voice'])
Z(z[236])
Z(z[66])
Z([3,'./svgs/trumpet.svg'])
Z([a,z[104][1],[[2,'?:'],[[6],[[7],[3,'pusher']],[3,'volume']],[1,'block'],[1,'none']]])
Z(z[234])
Z(z[234])
Z(z[242])
Z(z[236])
Z(z[66])
Z([3,'./svgs/muted.svg'])
Z([a,z[104][1],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'pusher']],[3,'enableMic']]],[1,'block'],[1,'none']]])
Z([3,'key'])
Z([3,'value'])
Z([[7],[3,'peersArray']])
Z([3,'id'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'view-fullsize'],[[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'peersNum']],[1,0]],[[2,'<='],[[7],[3,'peersNum']],[1,3]]],[1,'view-size-175'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'peersNum']],[1,3]],[[2,'<='],[[7],[3,'peersNum']],[1,8]]],[1,'view-size-115'],[1,'view-size-85']]]])
Z([a,z[208][1],[[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'absolute'],[1,'relative']],z[208][3]])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'autoplay']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'enableBackgroundMute']])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z([3,'_handlePlayerZooming'])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'streamID']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'userID']])
Z([[6],[[7],[3,'value']],[3,'id']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'maxCache']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'minCache']])
Z(z[29])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'muteAudio']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'muteVideo']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'objectFit']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'orientation']])
Z([[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'soundMode']])
Z([[6],[[7],[3,'value']],[3,'pullUrl']])
Z([a,z[104][1],[[2,'?:'],[[6],[[7],[3,'value']],[3,'videoState']],[1,'block'],[1,'none']],z[229][3],[[2,'&&'],[[2,'&&'],[[7],[3,'playerZooming']],[[2,'==='],[[7],[3,'playerZoomingId']],[[6],[[6],[[7],[3,'value']],[3,'stream']],[3,'userID']]]],[1,100]],z[229][5]])
Z(z[232])
Z([a,z[104][1],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'block'],[1,'none']]])
Z(z[234])
Z(z[234])
Z(z[236])
Z(z[66])
Z([[2,'?:'],[[6],[[6],[[7],[3,'value']],[3,'externalInfo']],[3,'AVATAR']],[[6],[[6],[[7],[3,'value']],[3,'externalInfo']],[3,'AVATAR']],[[7],[3,'defaultAvatar']]])
Z(z[142])
Z(z[234])
Z(z[234])
Z(z[242])
Z(z[236])
Z(z[66])
Z(z[252])
Z([a,z[104][1],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'value']],[3,'micState']]],[1,'block'],[1,'none']]])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'peerState']],[1,'inviting']])
Z([3,'loading'])
Z([3,'position:absolute;/*top:0*//*left:0*//*margin:auto;*/position: absolute;left: 40%;top: 50%;transform: translate(-50%, -50%);/* 50%为自身尺寸的一半 */'])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'pstn']])
Z([3,'display: flex; position:absolute;/*top:0*//*left:0*//*margin:auto;*/position: absolute;left: 50%;top: 50%;transform: translate(-55%, -50%);/* 50%为自身尺寸的一半 */'])
Z([3,'font-size: 24rpx; color: white;'])
Z([a,[[6],[[7],[3,'value']],[3,'pin']]])
Z(z[234])
Z(z[234])
Z([3,'icon-size-16'])
Z(z[236])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080596-dd7fd76a252e51cb495766c3770f662b.svg'])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'jdh.jiayi_dyf']])
Z([3,'display: flex; position: absolute; bottom:10rpx; left: 14rpx;'])
Z([3,'font-size: 24rpx; color: white; margin-right: 6rpx;'])
Z([a,[[6],[[7],[3,'value']],[3,'peerName']]])
Z(z[234])
Z(z[234])
Z(z[305])
Z(z[236])
Z(z[66])
Z(z[308])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'options']],[[6],[[7],[3,'options']],[3,'addMember']]],[[2,'!'],[[7],[3,'bubbleDisplayed']]]])
Z([3,'position: absolute; bottom: 255rpx; left: 250rpx;'])
Z([3,'bubble'])
Z([3,'display:flex; justify-content: center; align-items: center; font-size: 22rpx; color: #262626;'])
Z([3,'邀请成员加入通话'])
Z([3,'multi-ops'])
Z(z[62])
Z([3,'muti-op-container'])
Z(z[64])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080605-7204f9fb606ab01e89c87cb5b49ef837.svg'])
Z(z[68])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080610-65aab71d1a35d3cff19bb0db4f8d986a.svg'])
Z([3,'icon-label'])
Z(z[73])
Z([3,'_tapCamera'])
Z(z[326])
Z([[7],[3,'camOn']])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080595-8757b485ca163cbc0f2280f9aba1ce9a.svg'])
Z([[2,'!'],[[7],[3,'camOn']]])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080602-adeec7f4a0e5663534019cd91a4c9b54.svg'])
Z(z[335])
Z([3,'摄像头'])
Z([[6],[[7],[3,'options']],[3,'addMember']])
Z([3,'_tapAddMember'])
Z(z[326])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640169245049-e83ac66981d0c1628785be3d6f054a34.svg'])
Z(z[335])
Z([3,'添加成员'])
Z(z[74])
Z(z[326])
Z(z[202])
Z(z[66])
Z([3,'https://storage.360buyimg.com/material-files/1640168080614-c76f82eb6804895ba9557ec695a5384b.svg'])
Z(z[335])
Z([3,'挂断通话'])
Z([3,'multi-tips'])
Z([3,'温馨提醒：通话过程中返回小程序其他页面，通话会挂断'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
var lK=_v()
_(oJ,lK)
if(_oz(z,4,e,s,gg)){lK.wxVkey=1
var aL=_n('view')
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
var eN=_n('view')
var bO=_oz(z,6,e,s,gg)
_(eN,bO)
_(tM,eN)
}
else{tM.wxVkey=2
var oP=_n('view')
var xQ=_oz(z,7,e,s,gg)
_(oP,xQ)
_(tM,oP)
}
tM.wxXCkey=1
_(lK,aL)
}
lK.wxXCkey=1
_(cI,oJ)
}
else{cI.wxVkey=2
var oR=_n('view')
var fS=_oz(z,8,e,s,gg)
_(oR,fS)
_(cI,oR)
}
cI.wxXCkey=1
_(hG,oH)
}
else{hG.wxVkey=2
var cT=_n('view')
var hU=_oz(z,9,e,s,gg)
_(cT,hU)
_(hG,cT)
}
hG.wxXCkey=1
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',11,e,s,gg)
var oX=_mz(z,'live-pusher',['audioQuality',12,'audioVolumeType',1,'autoFocus',2,'autopush',3,'bindaudiovolumenotify',4,'binderror',5,'bindnetstatus',6,'bindstatechange',7,'devicePosition',8,'enableAgc',9,'enableAns',10,'enableCamera',11,'enableEarMonitor',12,'enableMic',13,'localMirror',14,'maxBitrate',15,'minBitrate',16,'mode',17,'style',18,'url',19,'zoom',20],[],e,s,gg)
_(oV,oX)
var lY=_mz(z,'live-player',['autoplay',33,'backgroundMute',1,'bindaudiovolumenotify',2,'binderror',3,'bindfullscreenchange',4,'bindnetstatus',5,'bindstatechange',6,'data-stream-i-d',7,'data-user-i-d',8,'id',9,'maxCache',10,'minCache',11,'mode',12,'muteAudio',13,'muteVideo',14,'objectFit',15,'orientation',16,'soundMode',17,'src',18,'style',19],[],e,s,gg)
_(oV,lY)
var aZ=_n('view')
_rz(z,aZ,'class',53,e,s,gg)
var t1=_mz(z,'image',['class',54,'src',1],[],e,s,gg)
_(aZ,t1)
_(oV,aZ)
var e2=_n('view')
_rz(z,e2,'class',56,e,s,gg)
var b3=_oz(z,57,e,s,gg)
_(e2,b3)
_(oV,e2)
var cW=_v()
_(oV,cW)
if(_oz(z,58,e,s,gg)){cW.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',59,e,s,gg)
var x5=_oz(z,60,e,s,gg)
_(o4,x5)
_(cW,o4)
}
var o6=_n('view')
_rz(z,o6,'class',61,e,s,gg)
var f7=_mz(z,'view',['catchtap',62,'class',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,64,e,s,gg)){c8.wxVkey=1
var o0=_mz(z,'image',['class',65,'mode',1,'src',2],[],e,s,gg)
_(c8,o0)
}
var h9=_v()
_(f7,h9)
if(_oz(z,68,e,s,gg)){h9.wxVkey=1
var cAB=_mz(z,'image',['class',69,'mode',1,'src',2],[],e,s,gg)
_(h9,cAB)
}
var oBB=_n('text')
_rz(z,oBB,'class',72,e,s,gg)
var lCB=_oz(z,73,e,s,gg)
_(oBB,lCB)
_(f7,oBB)
c8.wxXCkey=1
h9.wxXCkey=1
_(o6,f7)
var aDB=_mz(z,'view',['catchtap',74,'class',1],[],e,s,gg)
var tEB=_mz(z,'image',['class',76,'mode',1,'src',2],[],e,s,gg)
_(aDB,tEB)
var eFB=_n('text')
_rz(z,eFB,'class',79,e,s,gg)
var bGB=_oz(z,80,e,s,gg)
_(eFB,bGB)
_(aDB,eFB)
_(o6,aDB)
_(oV,o6)
cW.wxXCkey=1
_(xC,oV)
}
var oD=_v()
_(oB,oD)
if(_oz(z,81,e,s,gg)){oD.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',82,e,s,gg)
var cLB=_mz(z,'live-pusher',['audioQuality',83,'audioVolumeType',1,'autoFocus',2,'autopush',3,'bindaudiovolumenotify',4,'binderror',5,'bindnetstatus',6,'bindstatechange',7,'bindtap',8,'class',9,'devicePosition',10,'enableAgc',11,'enableAns',12,'enableCamera',13,'enableEarMonitor',14,'enableMic',15,'fps',16,'localMirror',17,'maxBitrate',18,'minBitrate',19,'mode',20,'style',21,'url',22,'videoHeight',23,'videoWidth',24,'zoom',25],[],e,s,gg)
_(oHB,cLB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,109,e,s,gg)){xIB.wxVkey=1
var hMB=_mz(z,'live-player',['autoplay',110,'backgroundMute',1,'bindaudiovolumenotify',2,'binderror',3,'bindfullscreenchange',4,'bindnetstatus',5,'bindstatechange',6,'bindtap',7,'class',8,'data-stream-i-d',9,'data-user-i-d',10,'id',11,'maxCache',12,'minCache',13,'mode',14,'muteAudio',15,'muteVideo',16,'objectFit',17,'orientation',18,'soundMode',19,'src',20,'style',21],[],e,s,gg)
_(xIB,hMB)
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,132,e,s,gg)){oJB.wxVkey=1
var oNB=_v()
_(oJB,oNB)
if(_oz(z,133,e,s,gg)){oNB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',134,e,s,gg)
var oPB=_n('view')
_rz(z,oPB,'class',135,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',136,e,s,gg)
var aRB=_oz(z,137,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_n('view')
_rz(z,tSB,'class',138,e,s,gg)
var eTB=_oz(z,139,e,s,gg)
_(tSB,eTB)
_(oPB,tSB)
_(cOB,oPB)
var bUB=_n('view')
_rz(z,bUB,'class',140,e,s,gg)
var oVB=_mz(z,'image',['src',141,'style',1],[],e,s,gg)
_(bUB,oVB)
_(cOB,bUB)
_(oNB,cOB)
}
oNB.wxXCkey=1
}
var fKB=_v()
_(oHB,fKB)
if(_oz(z,143,e,s,gg)){fKB.wxVkey=1
var xWB=_v()
_(fKB,xWB)
if(_oz(z,144,e,s,gg)){xWB.wxVkey=1
var oXB=_n('view')
var cZB=_n('view')
_rz(z,cZB,'class',145,e,s,gg)
_(oXB,cZB)
var h1B=_n('view')
_rz(z,h1B,'class',146,e,s,gg)
var o2B=_mz(z,'image',['class',147,'src',1],[],e,s,gg)
_(h1B,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',149,e,s,gg)
var o4B=_oz(z,150,e,s,gg)
_(c3B,o4B)
_(h1B,c3B)
_(oXB,h1B)
var l5B=_n('view')
_rz(z,l5B,'class',151,e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',152,e,s,gg)
var t7B=_mz(z,'image',['class',153,'src',1],[],e,s,gg)
_(a6B,t7B)
var e8B=_n('view')
_rz(z,e8B,'class',155,e,s,gg)
var b9B=_oz(z,156,e,s,gg)
_(e8B,b9B)
_(a6B,e8B)
_(l5B,a6B)
var o0B=_n('view')
_rz(z,o0B,'class',157,e,s,gg)
var xAC=_oz(z,158,e,s,gg)
_(o0B,xAC)
_(l5B,o0B)
_(oXB,l5B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,159,e,s,gg)){fYB.wxVkey=1
var oBC=_v()
_(fYB,oBC)
if(_oz(z,160,e,s,gg)){oBC.wxVkey=1
var fCC=_mz(z,'button',['bindtap',161,'class',1],[],e,s,gg)
var cDC=_oz(z,163,e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
}
else{oBC.wxVkey=2
var hEC=_n('button')
_rz(z,hEC,'class',164,e,s,gg)
var oFC=_oz(z,165,e,s,gg)
_(hEC,oFC)
_(oBC,hEC)
}
oBC.wxXCkey=1
}
fYB.wxXCkey=1
_(xWB,oXB)
}
xWB.wxXCkey=1
}
var cGC=_n('view')
_rz(z,cGC,'class',166,e,s,gg)
var oHC=_mz(z,'view',['catchtap',167,'class',1],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,169,e,s,gg)){lIC.wxVkey=1
var bMC=_mz(z,'image',['class',170,'mode',1,'src',2],[],e,s,gg)
_(lIC,bMC)
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,173,e,s,gg)){aJC.wxVkey=1
var oNC=_mz(z,'image',['class',174,'mode',1,'src',2],[],e,s,gg)
_(aJC,oNC)
}
var tKC=_v()
_(oHC,tKC)
if(_oz(z,177,e,s,gg)){tKC.wxVkey=1
var xOC=_n('text')
_rz(z,xOC,'class',178,e,s,gg)
var oPC=_oz(z,179,e,s,gg)
_(xOC,oPC)
_(tKC,xOC)
}
var eLC=_v()
_(oHC,eLC)
if(_oz(z,180,e,s,gg)){eLC.wxVkey=1
var fQC=_n('text')
_rz(z,fQC,'class',181,e,s,gg)
var cRC=_oz(z,182,e,s,gg)
_(fQC,cRC)
_(eLC,fQC)
}
lIC.wxXCkey=1
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
_(cGC,oHC)
var hSC=_mz(z,'view',['catchtap',183,'class',1],[],e,s,gg)
var oTC=_mz(z,'image',['class',185,'mode',1,'src',2],[],e,s,gg)
_(hSC,oTC)
var cUC=_n('text')
_rz(z,cUC,'class',188,e,s,gg)
var oVC=_oz(z,189,e,s,gg)
_(cUC,oVC)
_(hSC,cUC)
_(cGC,hSC)
var lWC=_mz(z,'view',['catchtap',190,'class',1],[],e,s,gg)
var aXC=_mz(z,'image',['class',192,'mode',1,'src',2],[],e,s,gg)
_(lWC,aXC)
var tYC=_n('text')
_rz(z,tYC,'class',195,e,s,gg)
var eZC=_oz(z,196,e,s,gg)
_(tYC,eZC)
_(lWC,tYC)
_(cGC,lWC)
_(oHB,cGC)
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
_(oD,oHB)
}
var fE=_v()
_(oB,fE)
if(_oz(z,197,e,s,gg)){fE.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',198,e,s,gg)
var x3C=_mz(z,'view',['class',199,'style',1],[],e,s,gg)
var o4C=_mz(z,'image',['catchtap',201,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(x3C,o4C)
_(b1C,x3C)
var f5C=_n('view')
_rz(z,f5C,'class',206,e,s,gg)
var c6C=_mz(z,'view',['class',207,'style',1],[],e,s,gg)
var h7C=_mz(z,'live-pusher',['audioQuality',209,'audioVolumeType',1,'autoFocus',2,'autopush',3,'bindaudiovolumenotify',4,'binderror',5,'bindnetstatus',6,'bindstatechange',7,'bindtap',8,'class',9,'devicePosition',10,'enableAgc',11,'enableAns',12,'enableCamera',13,'enableEarMonitor',14,'enableMic',15,'localMirror',16,'maxBitrate',17,'minBitrate',18,'mode',19,'style',20,'url',21,'zoom',22],[],e,s,gg)
_(c6C,h7C)
var o8C=_mz(z,'view',['class',232,'style',1],[],e,s,gg)
var c9C=_mz(z,'image',['binderror',234,'bindload',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(o8C,c9C)
_(c6C,o8C)
var o0C=_mz(z,'image',['binderror',240,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],e,s,gg)
_(c6C,o0C)
var lAD=_mz(z,'image',['binderror',247,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],e,s,gg)
_(c6C,lAD)
_(f5C,c6C)
var aBD=_v()
_(f5C,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_mz(z,'view',['class',258,'style',1],[],bED,eDD,gg)
var oLD=_mz(z,'live-player',['autoplay',260,'backgroundMute',1,'bindaudiovolumenotify',2,'binderror',3,'bindfullscreenchange',4,'bindnetstatus',5,'bindstatechange',6,'bindtap',7,'data-stream-i-d',8,'data-user-i-d',9,'id',10,'maxCache',11,'minCache',12,'mode',13,'muteAudio',14,'muteVideo',15,'objectFit',16,'orientation',17,'soundMode',18,'src',19,'style',20],[],bED,eDD,gg)
_(oHD,oLD)
var cMD=_mz(z,'view',['class',281,'style',1],[],bED,eDD,gg)
var oND=_mz(z,'image',['binderror',283,'bindload',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],bED,eDD,gg)
_(cMD,oND)
_(oHD,cMD)
var lOD=_mz(z,'image',['binderror',289,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],bED,eDD,gg)
_(oHD,lOD)
var fID=_v()
_(oHD,fID)
if(_oz(z,296,bED,eDD,gg)){fID.wxVkey=1
var aPD=_mz(z,'text',['class',297,'style',1],[],bED,eDD,gg)
_(fID,aPD)
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,299,bED,eDD,gg)){cJD.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'style',300,bED,eDD,gg)
var eRD=_n('text')
_rz(z,eRD,'style',301,bED,eDD,gg)
var bSD=_oz(z,302,bED,eDD,gg)
_(eRD,bSD)
_(tQD,eRD)
var oTD=_mz(z,'image',['binderror',303,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],bED,eDD,gg)
_(tQD,oTD)
_(cJD,tQD)
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,309,bED,eDD,gg)){hKD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'style',310,bED,eDD,gg)
var oVD=_n('text')
_rz(z,oVD,'style',311,bED,eDD,gg)
var fWD=_oz(z,312,bED,eDD,gg)
_(oVD,fWD)
_(xUD,oVD)
var cXD=_mz(z,'image',['binderror',313,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],bED,eDD,gg)
_(xUD,cXD)
_(hKD,xUD)
}
fID.wxXCkey=1
cJD.wxXCkey=1
hKD.wxXCkey=1
_(oFD,oHD)
return oFD
}
aBD.wxXCkey=2
_2z(z,256,tCD,e,s,gg,aBD,'value','key','id')
_(b1C,f5C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,319,e,s,gg)){o2C.wxVkey=1
var hYD=_n('view')
_rz(z,hYD,'style',320,e,s,gg)
var oZD=_mz(z,'view',['class',321,'style',1],[],e,s,gg)
var c1D=_oz(z,323,e,s,gg)
_(oZD,c1D)
_(hYD,oZD)
_(o2C,hYD)
}
var o2D=_n('view')
_rz(z,o2D,'class',324,e,s,gg)
var a4D=_mz(z,'view',['catchtap',325,'class',1],[],e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,327,e,s,gg)){t5D.wxVkey=1
var b7D=_mz(z,'image',['class',328,'mode',1,'src',2],[],e,s,gg)
_(t5D,b7D)
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,331,e,s,gg)){e6D.wxVkey=1
var o8D=_mz(z,'image',['class',332,'mode',1,'src',2],[],e,s,gg)
_(e6D,o8D)
}
var x9D=_n('text')
_rz(z,x9D,'class',335,e,s,gg)
var o0D=_oz(z,336,e,s,gg)
_(x9D,o0D)
_(a4D,x9D)
t5D.wxXCkey=1
e6D.wxXCkey=1
_(o2D,a4D)
var fAE=_mz(z,'view',['catchtap',337,'class',1],[],e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,339,e,s,gg)){cBE.wxVkey=1
var oDE=_mz(z,'image',['class',340,'mode',1,'src',2],[],e,s,gg)
_(cBE,oDE)
}
var hCE=_v()
_(fAE,hCE)
if(_oz(z,343,e,s,gg)){hCE.wxVkey=1
var cEE=_mz(z,'image',['class',344,'mode',1,'src',2],[],e,s,gg)
_(hCE,cEE)
}
var oFE=_n('text')
_rz(z,oFE,'class',347,e,s,gg)
var lGE=_oz(z,348,e,s,gg)
_(oFE,lGE)
_(fAE,oFE)
cBE.wxXCkey=1
hCE.wxXCkey=1
_(o2D,fAE)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,349,e,s,gg)){l3D.wxVkey=1
var aHE=_mz(z,'view',['catchtap',350,'class',1],[],e,s,gg)
var tIE=_mz(z,'image',['class',352,'mode',1,'src',2],[],e,s,gg)
_(aHE,tIE)
var eJE=_n('text')
_rz(z,eJE,'class',355,e,s,gg)
var bKE=_oz(z,356,e,s,gg)
_(eJE,bKE)
_(aHE,eJE)
_(l3D,aHE)
}
var oLE=_mz(z,'view',['catchtap',357,'class',1],[],e,s,gg)
var xME=_mz(z,'image',['class',359,'mode',1,'src',2],[],e,s,gg)
_(oLE,xME)
var oNE=_n('text')
_rz(z,oNE,'class',362,e,s,gg)
var fOE=_oz(z,363,e,s,gg)
_(oNE,fOE)
_(oLE,oNE)
_(o2D,oLE)
l3D.wxXCkey=1
_(b1C,o2D)
var cPE=_n('view')
_rz(z,cPE,'class',364,e,s,gg)
var hQE=_oz(z,365,e,s,gg)
_(cPE,hQE)
_(b1C,cPE)
o2C.wxXCkey=1
_(fE,b1C)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'] = [$gwx6_XC_0, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml'] = $gwx6_XC_0( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxss'] = setCssToHead([".",[1],"size-120{height:",[0,240],";width:",[0,240],"}\n.",[1],"size-40{height:",[0,80],";width:",[0,80],"}\n.",[1],"size-52{height:",[0,104],";width:",[0,104],"}\n.",[1],"size-62{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-22{height:",[0,44],";width:",[0,44],"}\n.",[1],"icon-size-16{height:",[0,32],";width:",[0,32],"}\n.",[1],"icon-size-24{height:",[0,48],";width:",[0,48],"}\n.",[1],"icon-size-30{height:",[0,60],";width:",[0,60],"}\n.",[1],"icon-size-39{height:",[0,78],";width:",[0,78],"}\n.",[1],"icon-size-49{height:",[0,98],";width:",[0,98],"}\n.",[1],"icon-size-65{height:",[0,130],";width:",[0,130],"}\n.",[1],"icon-size-73{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-97{height:",[0,194],";width:",[0,194],"}\n.",[1],"view-size-85{height:",[0,170],";width:",[0,170],"}\n.",[1],"view-size-115{height:",[0,230],";width:",[0,230],"}\n.",[1],"icon-size-127{height:",[0,254],";width:",[0,254],"}\n.",[1],"icon-size-138{height:",[0,276],";width:",[0,276],"}\n.",[1],"view-size-175{height:",[0,350],";width:",[0,350],"}\n.",[1],"view-fullsize{height:100%;width:100%}\n.",[1],"bubble{background:#fff;border-radius:",[0,14],";height:",[0,62],";position:relative;width:",[0,224],"}\n.",[1],"bubble::after{border:",[0,18]," solid transparent;border-bottom-color:#fff;bottom:",[0,-31],";content:\x22\x22;height:0;left:",[0,150],";position:absolute;-webkit-transform:rotate(180deg);transform:rotate(180deg);width:0;z-index:2}\n.",[1],"otoaudio-container{height:100%;position:relative;width:100%}\n.",[1],"otoaudio-partner-avatar{left:50%;position:absolute;top:",[0,320],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otoaudio-partner-avatar-img{height:100%;width:100%}\n.",[1],"otoaudio-partner-name{font-size:",[0,60],";top:",[0,582],"}\n.",[1],"otoaudio-partner-name,.",[1],"otoaudio-wait-join{color:#fff;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otoaudio-wait-join{font-size:",[0,34],";top:",[0,700],"}\n.",[1],"otoaudio-ops{bottom:",[0,138],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,436],"}\n.",[1],"otoaudio-ops,.",[1],"otoauido-op-container{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"otoauido-op-container{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;height:",[0,184],"}\n.",[1],"otoaudio-op-text{color:#fff;font-size:",[0,26],"}\n.",[1],"otovideo-container{height:100%;position:relative;width:100%}\n.",[1],"otovideo-pusher-mask{background:rgba(0,0,0,.8);height:100%;left:0;position:fixed;top:0;width:100%;z-index:99}\n.",[1],"otovideo-wait-join{border-radius:",[0,20],";display:-webkit-flex;display:flex;position:absolute;right:",[0,48],";top:",[0,198],";z-index:9999}\n.",[1],"otovideo-partner-infos{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-right:",[0,12],"}\n.",[1],"otovideo-partner-infos-name{-webkit-align-self:flex-end;align-self:flex-end;color:#fff;font-size:",[0,44],"}\n.",[1],"otovideo-partner-infos-join{color:#fff;font-size:",[0,28],";margin-top:",[0,14],";white-space:nowrap}\n.",[1],"otovideo-hytheme-wait-join{bottom:",[0,689],"}\n.",[1],"otovideo-hytheme-profile,.",[1],"otovideo-hytheme-wait-join{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:999}\n.",[1],"otovideo-hytheme-profile{top:",[0,198],"}\n.",[1],"otovideo-hytheme-profile-avatar{border-radius:50%;height:",[0,84],";width:",[0,84],"}\n.",[1],"otovideo-hytheme-profile-name{color:#fff;margin-top:",[0,16],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:",[0,470],"}\n.",[1],"otovideo-hytheme-wait-join-title{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,34],";font-weight:500;-webkit-justify-content:center;justify-content:center}\n.",[1],"ellipsis-ani{font-size:",[0,34],";width:",[0,235],"}\n.",[1],"ellipsis-ani::after{-webkit-animation:ellipsis 1.5s steps(4) infinite;animation:ellipsis 1.5s steps(4) infinite;content:\x22\\2026\x22;display:inline-block;overflow:hidden;vertical-align:bottom;width:0}\n@-webkit-keyframes ellipsis{to{width:1.25em}\n}@keyframes ellipsis{to{width:1.25em}\n}.",[1],"otovideo-hytheme-wait-join-title-img{height:",[0,36],";margin:0 ",[0,12],";width:",[0,36],"}\n.",[1],"otovideo-hytheme-wait-join-tip{color:hsla(0,0%,100%,.5);font-size:",[0,24],";font-weight:500;margin-top:",[0,12],";text-align:center;width:",[0,528],"}\n.",[1],"otovideo-hytheme-prompt{color:#fff}\n.",[1],"otovideo-hytheme-prompt,.",[1],"otovideo-hytheme-prompted{background:0 0;border:1px solid #979797;border-radius:",[0,28],";bottom:",[0,581],";font-size:",[0,26],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:999}\n.",[1],"otovideo-hytheme-prompted{color:#979797}\n.",[1],"otovideo-ops{bottom:",[0,134],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,492],";z-index:999}\n.",[1],"otovideo-op-container,.",[1],"otovideo-ops{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"otovideo-op-container{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;height:",[0,132],"}\n.",[1],"otovideo-op-text{color:#fff;font-size:",[0,22],"}\n.",[1],"container{background-color:#333;height:100%;left:0;position:fixed;top:0;width:100%;z-index:9999}\n.",[1],"header{color:#fff;font-size:",[0,36],";margin-top:",[0,20],";position:relative;text-align:center}\n.",[1],"wall{-webkit-align-content:flex-start;align-content:flex-start;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";min-height:",[0,720],";position:relative}\n.",[1],"multi-ops,.",[1],"wall{display:-webkit-flex;display:flex}\n.",[1],"multi-ops{-webkit-align-items:center;align-items:center;background:#191919;border-radius:",[0,52],";bottom:",[0,100],";height:",[0,102],";-webkit-justify-content:space-around;justify-content:space-around;left:0;margin:auto;padding:",[0,12],";position:absolute;right:0;width:",[0,475],"}\n.",[1],"muti-op-container{-webkit-flex-direction:column;flex-direction:column;height:",[0,186],"}\n.",[1],"multi-tips,.",[1],"muti-op-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"multi-tips{bottom:",[0,55],";color:#fff;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;font-size:",[0,16],";left:0;margin:auto;position:absolute;right:0;text-align:center}\n.",[1],"operation-text{color:#fff;font-size:",[0,26],";white-space:nowrap}\n.",[1],"voice{bottom:",[0,14],";position:absolute;right:",[0,16],"}\n.",[1],"icon-label{color:#fff;font-size:",[0,20],";margin-top:",[0,4],"}\n.",[1],"loading:after{-webkit-animation:dots 1s steps(5) infinite;animation:dots 1s steps(5) infinite;color:#fff;content:\x22·\x22;font:3em Impact}\n@-webkit-keyframes dots{0%,20%{color:transparent;text-shadow:.25em 0 0 transparent,.5em 0 0 transparent}\n40%{color:#fff;text-shadow:.25em 0 0 transparent,.5em 0 0 transparent}\n60%{text-shadow:.25em 0 0 #fff,.5em 0 0 transparent}\n100%,80%{text-shadow:.25em 0 0 #fff,.5em 0 0 #fff}\n}@keyframes dots{0%,20%{color:transparent;text-shadow:.25em 0 0 transparent,.5em 0 0 transparent}\n40%{color:#fff;text-shadow:.25em 0 0 transparent,.5em 0 0 transparent}\n60%{text-shadow:.25em 0 0 #fff,.5em 0 0 transparent}\n100%,80%{text-shadow:.25em 0 0 #fff,.5em 0 0 #fff}\n}.",[1],"float-window{border-radius:",[0,20],";height:",[0,260],";position:absolute;right:",[0,48],";top:",[0,198],";width:",[0,158],";z-index:9999}\n.",[1],"full-screen{height:100%;width:100%}\n.",[1],"timer-single{bottom:",[0,376],";z-index:10}\n.",[1],"timer-multi,.",[1],"timer-single{color:#fff;font-size:",[0,36],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap}\n.",[1],"timer-multi{margin-top:",[0,20],"}\n",],undefined,{path:"./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Call.wxss"});
}$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleAudio']])
Z([3,'width:100%; height: 100%;'])
Z([3,'size-120 otoaudio-avatar'])
Z([3,'otoaudio-avatar-img'])
Z([3,'aspectFill'])
Z([[2,'?:'],[[6],[[7],[3,'inviteInfos']],[3,'AVATAR']],[[6],[[7],[3,'inviteInfos']],[3,'AVATAR']],[[7],[3,'defaultAvatar']]])
Z([3,'otoaudio-name'])
Z([a,[[2,'?:'],[[6],[[7],[3,'inviteInfos']],[3,'NAME']],[[6],[[7],[3,'inviteInfos']],[3,'NAME']],[1,'对方']]])
Z([3,'otoaudio-invite-infos'])
Z([3,'邀请你语音通话...'])
Z([3,'otoaudio-ops'])
Z([3,'_tapReject'])
Z([3,'otoauido-op-container'])
Z([3,'size-62'])
Z([3,'aspectFit'])
Z([3,'./svgs/reject.svg'])
Z([3,'otoaudio-op-text'])
Z([3,'拒绝'])
Z([3,'_tapAccept'])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'./svgs/answer-audio.svg'])
Z(z[17])
Z([3,'接通'])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleVideo']])
Z(z[2])
Z([3,'size-120 otovideo-avatar'])
Z([3,'otovideo-avatar-img'])
Z(z[5])
Z(z[6])
Z([3,'otovideo-name'])
Z([a,z[8][1]])
Z([3,'otovideo-invite-infos'])
Z([3,'邀请你视频通话...'])
Z([3,'otovideo-ops'])
Z(z[12])
Z([3,'otovideo-op-container'])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'otovideo-op-text'])
Z(z[18])
Z(z[19])
Z(z[38])
Z(z[14])
Z(z[15])
Z([3,'./svgs/answer-video.svg'])
Z(z[42])
Z(z[25])
Z([[2,'==='],[[7],[3,'mode']],[1,'multi']])
Z([3,'header'])
Z([3,'wait-for-answer'])
Z([3,'等待接听'])
Z([3,'invite-info'])
Z([3,'icon-size-127'])
Z([3,''])
Z(z[57])
Z([3,'false'])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'inviteInfos']],[3,'AVATAR']],[[7],[3,'defaultAvatar']]])
Z([3,'width:100%; height:100%; border-radius: 20rpx;'])
Z([3,'invitor-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'inviteInfos']],[3,'NAME']],[1,'对方']]])
Z([3,'meeting-type'])
Z([3,'邀请你加入语音通话'])
Z([3,'participants-count'])
Z([a,[3,'参与通话的还有'],[[6],[[7],[3,'users']],[3,'length']],[3,'人']])
Z([3,'participants-wall'])
Z([3,'key'])
Z([3,'value'])
Z([[7],[3,'users']])
Z([3,'userPin'])
Z(z[57])
Z(z[57])
Z([3,'icon-size-39'])
Z(z[59])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'value']],[3,'photoUrl']],[[7],[3,'defaultAvatar']]])
Z([3,'border-radius: 10rpx; margin-right: 20rpx;'])
Z([3,'operation'])
Z(z[57])
Z(z[57])
Z(z[12])
Z([3,'icon-size-73'])
Z(z[59])
Z(z[5])
Z(z[16])
Z(z[57])
Z(z[57])
Z(z[19])
Z(z[85])
Z(z[59])
Z(z[5])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var cSE=_n('view')
_rz(z,cSE,'class',0,e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,1,e,s,gg)){oTE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'style',2,e,s,gg)
var eXE=_n('view')
_rz(z,eXE,'class',3,e,s,gg)
var bYE=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(eXE,bYE)
_(tWE,eXE)
var oZE=_n('view')
_rz(z,oZE,'class',7,e,s,gg)
var x1E=_oz(z,8,e,s,gg)
_(oZE,x1E)
_(tWE,oZE)
var o2E=_n('view')
_rz(z,o2E,'class',9,e,s,gg)
var f3E=_oz(z,10,e,s,gg)
_(o2E,f3E)
_(tWE,o2E)
var c4E=_n('view')
_rz(z,c4E,'class',11,e,s,gg)
var h5E=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var o6E=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(h5E,o6E)
var c7E=_n('view')
_rz(z,c7E,'class',17,e,s,gg)
var o8E=_oz(z,18,e,s,gg)
_(c7E,o8E)
_(h5E,c7E)
_(c4E,h5E)
var l9E=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var a0E=_mz(z,'image',['class',21,'mode',1,'src',2],[],e,s,gg)
_(l9E,a0E)
var tAF=_n('view')
_rz(z,tAF,'class',24,e,s,gg)
var eBF=_oz(z,25,e,s,gg)
_(tAF,eBF)
_(l9E,tAF)
_(c4E,l9E)
_(tWE,c4E)
_(oTE,tWE)
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,26,e,s,gg)){lUE.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'style',27,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',28,e,s,gg)
var xEF=_mz(z,'image',['class',29,'mode',1,'src',2],[],e,s,gg)
_(oDF,xEF)
_(bCF,oDF)
var oFF=_n('view')
_rz(z,oFF,'class',32,e,s,gg)
var fGF=_oz(z,33,e,s,gg)
_(oFF,fGF)
_(bCF,oFF)
var cHF=_n('view')
_rz(z,cHF,'class',34,e,s,gg)
var hIF=_oz(z,35,e,s,gg)
_(cHF,hIF)
_(bCF,cHF)
var oJF=_n('view')
_rz(z,oJF,'class',36,e,s,gg)
var cKF=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var oLF=_mz(z,'image',['class',39,'mode',1,'src',2],[],e,s,gg)
_(cKF,oLF)
var lMF=_n('view')
_rz(z,lMF,'class',42,e,s,gg)
var aNF=_oz(z,43,e,s,gg)
_(lMF,aNF)
_(cKF,lMF)
_(oJF,cKF)
var tOF=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
var ePF=_mz(z,'image',['class',46,'mode',1,'src',2],[],e,s,gg)
_(tOF,ePF)
var bQF=_n('view')
_rz(z,bQF,'class',49,e,s,gg)
var oRF=_oz(z,50,e,s,gg)
_(bQF,oRF)
_(tOF,bQF)
_(oJF,tOF)
_(bCF,oJF)
_(lUE,bCF)
}
var aVE=_v()
_(cSE,aVE)
if(_oz(z,51,e,s,gg)){aVE.wxVkey=1
var xSF=_n('view')
var oTF=_n('view')
_rz(z,oTF,'class',52,e,s,gg)
var fUF=_n('text')
_rz(z,fUF,'class',53,e,s,gg)
var cVF=_oz(z,54,e,s,gg)
_(fUF,cVF)
_(oTF,fUF)
_(xSF,oTF)
var hWF=_n('view')
_rz(z,hWF,'class',55,e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'class',56,e,s,gg)
var cYF=_mz(z,'image',['binderror',57,'bindload',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(oXF,cYF)
_(hWF,oXF)
var oZF=_n('text')
_rz(z,oZF,'class',63,e,s,gg)
var l1F=_oz(z,64,e,s,gg)
_(oZF,l1F)
_(hWF,oZF)
var a2F=_n('text')
_rz(z,a2F,'class',65,e,s,gg)
var t3F=_oz(z,66,e,s,gg)
_(a2F,t3F)
_(hWF,a2F)
var e4F=_n('text')
_rz(z,e4F,'class',67,e,s,gg)
var b5F=_oz(z,68,e,s,gg)
_(e4F,b5F)
_(hWF,e4F)
var o6F=_n('view')
_rz(z,o6F,'class',69,e,s,gg)
var x7F=_v()
_(o6F,x7F)
var o8F=function(c0F,f9F,hAG,gg){
var cCG=_n('view')
var oDG=_mz(z,'image',['binderror',74,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],c0F,f9F,gg)
_(cCG,oDG)
_(hAG,cCG)
return hAG
}
x7F.wxXCkey=2
_2z(z,72,o8F,e,s,gg,x7F,'value','key','userPin')
_(hWF,o6F)
_(xSF,hWF)
var lEG=_n('view')
_rz(z,lEG,'class',81,e,s,gg)
var aFG=_mz(z,'image',['binderror',82,'bindload',1,'bindtap',2,'class',3,'lazyLoad',4,'mode',5,'src',6],[],e,s,gg)
_(lEG,aFG)
var tGG=_mz(z,'image',['binderror',89,'bindload',1,'bindtap',2,'class',3,'lazyLoad',4,'mode',5,'src',6],[],e,s,gg)
_(lEG,tGG)
_(xSF,lEG)
_(aVE,xSF)
}
oTE.wxXCkey=1
lUE.wxXCkey=1
aVE.wxXCkey=1
_(r,cSE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxml'] = [$gwx6_XC_1, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxml'] = $gwx6_XC_1( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxss'] = setCssToHead([".",[1],"size-120{height:",[0,240],";width:",[0,240],"}\n.",[1],"size-40{height:",[0,80],";width:",[0,80],"}\n.",[1],"size-52{height:",[0,104],";width:",[0,104],"}\n.",[1],"size-62{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-22{height:",[0,44],";width:",[0,44],"}\n.",[1],"icon-size-16{height:",[0,32],";width:",[0,32],"}\n.",[1],"icon-size-24{height:",[0,48],";width:",[0,48],"}\n.",[1],"icon-size-30{height:",[0,60],";width:",[0,60],"}\n.",[1],"icon-size-39{height:",[0,78],";width:",[0,78],"}\n.",[1],"icon-size-49{height:",[0,98],";width:",[0,98],"}\n.",[1],"icon-size-65{height:",[0,130],";width:",[0,130],"}\n.",[1],"icon-size-73{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-97{height:",[0,194],";width:",[0,194],"}\n.",[1],"view-size-85{height:",[0,170],";width:",[0,170],"}\n.",[1],"view-size-115{height:",[0,230],";width:",[0,230],"}\n.",[1],"icon-size-127{height:",[0,254],";width:",[0,254],"}\n.",[1],"icon-size-138{height:",[0,276],";width:",[0,276],"}\n.",[1],"view-size-175{height:",[0,350],";width:",[0,350],"}\n.",[1],"view-fullsize{height:100%;width:100%}\n.",[1],"bubble{background:#fff;border-radius:",[0,14],";height:",[0,62],";position:relative;width:",[0,224],"}\n.",[1],"bubble::after{border:",[0,18]," solid transparent;border-bottom-color:#fff;bottom:",[0,-31],";content:\x22\x22;height:0;left:",[0,150],";position:absolute;-webkit-transform:rotate(180deg);transform:rotate(180deg);width:0;z-index:2}\n.",[1],"otoaudio-avatar{left:50%;position:absolute;top:",[0,320],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otoaudio-avatar-img{border-radius:",[0,8],";height:100%;width:100%}\n.",[1],"otoaudio-name{font-size:",[0,60],";overflow:hidden;text-align:center;text-overflow:ellipsis;top:",[0,582],";white-space:nowrap;width:80%}\n.",[1],"otoaudio-invite-infos,.",[1],"otoaudio-name{color:#fff;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otoaudio-invite-infos{font-size:",[0,34],";top:",[0,700],"}\n.",[1],"otoaudio-ops{bottom:",[0,138],";left:50%;position:absolute;text-align:center;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,436],"}\n.",[1],"otoaudio-op-container,.",[1],"otoaudio-ops{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"otoaudio-op-container{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;height:",[0,184],"}\n.",[1],"otoaudio-op-text{color:#fff;font-size:",[0,26],"}\n.",[1],"otovideo-avatar{left:50%;position:absolute;top:",[0,318],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otovideo-avatar-img{border-radius:",[0,8],";height:100%;width:100%}\n.",[1],"otovideo-name{font-size:",[0,60],";overflow:hidden;text-align:center;text-overflow:ellipsis;top:",[0,582],";white-space:nowrap;width:80%}\n.",[1],"otovideo-invite-infos,.",[1],"otovideo-name{color:#fff;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"otovideo-invite-infos{font-size:",[0,34],";top:",[0,700],"}\n.",[1],"otovideo-ops{bottom:",[0,138],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,436],"}\n.",[1],"otovideo-op-container,.",[1],"otovideo-ops{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"otovideo-op-container{-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;height:",[0,184],";text-align:center}\n.",[1],"otovideo-op-text{color:#fff;font-size:",[0,26],"}\n.",[1],"container{background-color:#333;height:100%;left:0;position:absolute;top:0;width:100%;z-index:9999}\n.",[1],"header{font-size:",[0,36],";margin-top:",[0,20],"}\n.",[1],"header,.",[1],"invite-info{color:#fff;text-align:center}\n.",[1],"invite-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-top:",[0,108],"}\n.",[1],"invitor-name{font-size:",[0,60],";margin-top:",[0,34],"}\n.",[1],"meeting-type{color:#999;font-size:",[0,32],";margin-top:",[0,48],"}\n.",[1],"participants-count{color:#999;font-size:",[0,28],";margin-top:",[0,110],"}\n.",[1],"participants-wall{margin-top:",[0,44],"}\n.",[1],"operation,.",[1],"participants-wall{display:-webkit-flex;display:flex}\n.",[1],"operation{-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,242]," ",[0,150]," 0;text-align:center}\n",],undefined,{path:"./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Invite.wxss"});
}$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'custom_toast'])
Z([a,[[7],[3,'msg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var bIG=_v()
_(r,bIG)
if(_oz(z,0,e,s,gg)){bIG.wxVkey=1
var oJG=_n('view')
_rz(z,oJG,'class',1,e,s,gg)
var xKG=_oz(z,2,e,s,gg)
_(oJG,xKG)
_(bIG,oJG)
}
bIG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxml'] = [$gwx6_XC_2, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxml'] = $gwx6_XC_2( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxss'] = setCssToHead([".",[1],"custom_toast{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.6);border-radius:",[0,20],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,24],";-webkit-justify-content:center;justify-content:center;left:50%;padding:",[0,20],";position:fixed;text-align:justify;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:40%;z-index:99999}\n",],undefined,{path:"./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/Toast.wxss"});
}$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapCallPageHungup'])
Z([3,'onCallingPageDetached'])
Z([3,'onTapInvitePageAccept'])
Z([3,'onTapInvitePageReject'])
Z([3,'onInvitePageTimeout'])
Z([3,'onInvitePageDetached'])
Z([3,'onSwitchToAudio'])
Z([3,'ToastComponent'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z([[7],[3,'avatar']])
Z([3,'InviteComponent'])
Z([[7],[3,'inviteInfos']])
Z([[7],[3,'invitee']])
Z([[7],[3,'mode']])
Z([[7],[3,'users']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'invitedRoom']],[[2,'!'],[[7],[3,'currentRoom']]]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'multi']]])
Z(z[9])
Z([3,'CallComponent'])
Z(z[13])
Z([[7],[3,'name']])
Z([[7],[3,'options']])
Z([[7],[3,'peersArray']])
Z([[7],[3,'peersNum']])
Z([[7],[3,'theme']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleAudio']]])
Z(z[9])
Z(z[31])
Z([[7],[3,'isPartnerJoined']])
Z(z[13])
Z(z[33])
Z(z[34])
Z([[7],[3,'partner']])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'invitedRoom']]],[[7],[3,'currentRoom']]],[[2,'==='],[[7],[3,'mode']],[1,'singleVideo']]])
Z(z[9])
Z(z[31])
Z(z[41])
Z(z[13])
Z(z[33])
Z(z[34])
Z(z[45])
Z(z[35])
Z(z[36])
Z(z[37])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var fMG=_mz(z,'view',['bind:call-page-taphungup',0,'bind:calling-page-detached',1,'bind:invite-page-tapaccept',1,'bind:invite-page-tapreject',2,'bind:invite-page-timeout',3,'bind:inviting-page-detached',4,'bind:switchto-audio',5],[],e,s,gg)
var aTG=_n('toast')
_rz(z,aTG,'id',7,e,s,gg)
_(fMG,aTG)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,8,e,s,gg)){cNG.wxVkey=1
var tUG=_mz(z,'invite',['avatar',9,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(cNG,tUG)
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,15,e,s,gg)){hOG.wxVkey=1
var eVG=_mz(z,'invite',['avatar',16,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(hOG,eVG)
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,22,e,s,gg)){oPG.wxVkey=1
var bWG=_mz(z,'invite',['avatar',23,'id',1,'inviteInfos',2,'invitee',3,'mode',4,'users',5],[],e,s,gg)
_(oPG,bWG)
}
var cQG=_v()
_(fMG,cQG)
if(_oz(z,29,e,s,gg)){cQG.wxVkey=1
var oXG=_mz(z,'call',['avatar',30,'id',1,'mode',2,'name',3,'options',4,'peersArray',5,'peersNum',6,'theme',7],[],e,s,gg)
_(cQG,oXG)
}
var oRG=_v()
_(fMG,oRG)
if(_oz(z,38,e,s,gg)){oRG.wxVkey=1
var xYG=_mz(z,'call',['avatar',39,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(oRG,xYG)
}
var lSG=_v()
_(fMG,lSG)
if(_oz(z,49,e,s,gg)){lSG.wxVkey=1
var oZG=_mz(z,'call',['avatar',50,'id',1,'isPartnerJoined',2,'mode',3,'name',4,'options',5,'partner',6,'peersArray',7,'peersNum',8,'theme',9],[],e,s,gg)
_(lSG,oZG)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
hOG.wxXCkey=1
hOG.wxXCkey=3
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
cQG.wxXCkey=3
oRG.wxXCkey=1
oRG.wxXCkey=3
lSG.wxXCkey=1
lSG.wxXCkey=3
_(r,fMG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = [$gwx6_XC_3, './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'];else __wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml'] = $gwx6_XC_3( './jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxss'] = setCssToHead([".",[1],"size-120{height:",[0,240],";width:",[0,240],"}\n.",[1],"size-40{height:",[0,80],";width:",[0,80],"}\n.",[1],"size-52{height:",[0,104],";width:",[0,104],"}\n.",[1],"size-62{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-22{height:",[0,44],";width:",[0,44],"}\n.",[1],"icon-size-16{height:",[0,32],";width:",[0,32],"}\n.",[1],"icon-size-24{height:",[0,48],";width:",[0,48],"}\n.",[1],"icon-size-30{height:",[0,60],";width:",[0,60],"}\n.",[1],"icon-size-39{height:",[0,78],";width:",[0,78],"}\n.",[1],"icon-size-49{height:",[0,98],";width:",[0,98],"}\n.",[1],"icon-size-65{height:",[0,130],";width:",[0,130],"}\n.",[1],"icon-size-73{height:",[0,124],";width:",[0,124],"}\n.",[1],"icon-size-97{height:",[0,194],";width:",[0,194],"}\n.",[1],"view-size-85{height:",[0,170],";width:",[0,170],"}\n.",[1],"view-size-115{height:",[0,230],";width:",[0,230],"}\n.",[1],"icon-size-127{height:",[0,254],";width:",[0,254],"}\n.",[1],"icon-size-138{height:",[0,276],";width:",[0,276],"}\n.",[1],"view-size-175{height:",[0,350],";width:",[0,350],"}\n.",[1],"view-fullsize{height:100%;width:100%}\n.",[1],"bubble{background:#fff;border-radius:",[0,14],";height:",[0,62],";position:relative;width:",[0,224],"}\n.",[1],"bubble::after{border:",[0,18]," solid transparent;border-bottom-color:#fff;bottom:",[0,-31],";content:\x22\x22;height:0;left:",[0,150],";position:absolute;-webkit-transform:rotate(180deg);transform:rotate(180deg);width:0;z-index:2}\n",],undefined,{path:"./jdrtcCallKit/miniprogram_npm/@jdrtc/callkit-miniprogram/rtcview.wxss"});
}$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./jdrtcCallKit/page/call/call.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var c2G=_n('jdrtcCallKit')
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['jdrtcCallKit/page/call/call.wxml'] = [$gwx6_XC_4, './jdrtcCallKit/page/call/call.wxml'];else __wxAppCode__['jdrtcCallKit/page/call/call.wxml'] = $gwx6_XC_4( './jdrtcCallKit/page/call/call.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['jdrtcCallKit/page/call/call.wxss'] = setCssToHead([],undefined,{path:"./jdrtcCallKit/page/call/call.wxss"});
}