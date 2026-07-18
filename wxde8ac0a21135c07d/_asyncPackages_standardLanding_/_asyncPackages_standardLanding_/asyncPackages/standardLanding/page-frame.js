var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/00a6',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0506',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/06c4',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0842',{"component":true,"usingComponents":{"ejdi":"./2d96","daca":"./5aea","fadb":"./4805","gefc":"./9d3e","aaee":"./bf27"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0ea1',{"component":true,"usingComponents":{"dfec":"./14a3"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/14a3',{"component":true,"usingComponents":{"aebi":"./2d7d","gfdd":"./77d2","ceic":"./0506","behg":"./d018"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/1d18',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/20cf',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2635',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/29c5',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2bb2',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2d7d',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2d96',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/45e8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/4805',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/52bf',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/548a',{"component":true,"usingComponents":{"gadc":"./5bd2","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/582d',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5aea',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5bd2',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5f2e',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/6011',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/61b3',{"component":true,"usingComponents":{"jafa":"./0842","fafi":"./bbc6","iidg":"./d5ef","edfa":"./6011","fgbf":"./582d","gbia":"./52bf","ehdb":"./e023","bbaf":"./8444","bjaj":"./c89f","bdjf":"./c501","cfib":"./d424","efed":"./c82d","ddjh":"./8ec3","dadd":"./ea36","cbde":"./8a2e"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/77d2',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8444',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8a2e',{"component":true,"usingComponents":{"gadc":"./5bd2","aebi":"./2d7d","ejff":"./0506","gfdd":"./77d2"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8ec3',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ceic":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9b1b',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9d3e',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9e66',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/a1f2',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/a365',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/abfd',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/alita',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/bbc6',{"component":true,"usingComponents":{"ejff":"./0506","aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/bf27',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","gfdd":"./77d2"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c501',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c670',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c82d',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c89f',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d018',{"component":true,"usingComponents":{"aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d424',{"component":true,"usingComponents":{"cjcb":"./2bb2","bacb":"./20cf","dafe":"./2635","adcf":"./c670","eefa":"./45e8","cida":"./06c4","agea":"./29c5","bgdf":"./a365","acig":"./e789","fbbf":"./9e66","ijdc":"./a1f2","aaeh":"./e2f8","bjic":"./abfd","aeef":"./5f2e","eebi":"./9b1b","fcif":"./f7b8"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d5ef',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e023',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e2f8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e789',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/ea36',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/f7b8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/index',{"navigationBarTitleText":"频道组空壳页面","usingComponents":{"bbce":"./61b3"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/prefetcher',{"navigationBarTitleText":"空壳页面","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/06c4",["asyncPackages/standardLanding/8fea"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/0e8d",["asyncPackages/standardLanding/7fa4"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/25cf",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/29c5",["asyncPackages/standardLanding/d3a8"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/2bb2",["asyncPackages/standardLanding/6497"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/45e8",["asyncPackages/standardLanding/25cf"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/6497",["asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/544b","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/a7a9","asyncPackages/standardLanding/f993"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/7461",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/8fea",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/a365",["asyncPackages/standardLanding/7461"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/aa0d",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9","asyncPackages/standardLanding/9b0f"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/bbc6",["asyncPackages/standardLanding/0e8d","asyncPackages/standardLanding/7fa4","asyncPackages/standardLanding/ef63"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/c501",["asyncPackages/standardLanding/173c"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/d3a8",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/e789",["asyncPackages/standardLanding/aa0d"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/ef63",["asyncPackages/standardLanding/7fa4"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43 || [];
function gz$gwx43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_1
__WXML_GLOBAL__.ops_cached.$gwx43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomStickersRow'])
Z([[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']])
Z([3,'selling-points-sticker'])
Z([1,true])
Z([[2,'||'],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[7],[3,'stickerStyle']]])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
Z([[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']])
Z([3,'promotion-advance-notice'])
Z([[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']])
Z([3,'promotion-advance-notice-bg'])
Z(z[3])
Z([3,'https://p0.meituan.net/groceryimages/74042d018a9bc354bc3a1bd3321187204670.png'])
Z([[8],'isAuto',[1,true]])
Z([3,'seckill-time'])
Z([a,[[2,'||'],[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'startTime']],[3,'text']],[1,'']]])
Z([3,'seckill-tag-price'])
Z([3,'seckill-tag'])
Z([a,[[2,'||'],[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'priceTag']],[3,'text']],[1,'']]])
Z([3,'seckill-price'])
Z([a,[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'price']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_1
}
function gz$gwx43_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_2)return __WXML_GLOBAL__.ops_cached.$gwx43_2
__WXML_GLOBAL__.ops_cached.$gwx43_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sudoku'])
Z([[9],[[10],[[7],[3,'background']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'img'])
Z([3,'prizes'])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[10],[[7],[3,'btn']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z([[7],[3,'prizeItems']])
Z([3,'prizeItems'])
Z([a,[3,'width: '],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'size']],[3,'width']],[1,0]],[3,'rpx; height: '],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'size']],[3,'height']],[1,0]],[3,'rpx;']])
Z(z[7])
Z([3,'index'])
Z([a,[3,'prizeItem '],[[2,'?:'],[[2,'?:'],[[7],[3,'sudokuRollEnd']],[[2,'!=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]]],[1,'prizeItem-active'],[1,'']]])
Z([[12],[[6],[[7],[3,'sudoku']],[3,'getPosition']],[[5],[[5],[[5],[[7],[3,'index']]],[[6],[[7],[3,'prize']],[3,'size']]],[[6],[[7],[3,'prize']],[3,'spacing']]]])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'prizeItem'])
Z(z[15])
Z([[7],[3,'content']])
Z(z[11])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_2);return __WXML_GLOBAL__.ops_cached.$gwx43_2
}
function gz$gwx43_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_3)return __WXML_GLOBAL__.ops_cached.$gwx43_3
__WXML_GLOBAL__.ops_cached.$gwx43_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'baseImage'])
Z([3,'onSkuImgLoad'])
Z([3,'base-image'])
Z([1,true])
Z([1,false])
Z([[2,'||'],[[7],[3,'baseImageUrl']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[2,'?:'],[[7],[3,'positionStyle']],[[2,'+'],[[2,'+'],[1,'position: '],[[7],[3,'positionStyle']]],[1,';']],[1,'']]],[[7],[3,'otherStyle']]])
Z([[7],[3,'styleStr']])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_3);return __WXML_GLOBAL__.ops_cached.$gwx43_3
}
function gz$gwx43_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_4)return __WXML_GLOBAL__.ops_cached.$gwx43_4
__WXML_GLOBAL__.ops_cached.$gwx43_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dropItem'])
Z([3,'drop-item'])
Z([3,'drop-item-content'])
Z([3,'drop-bg'])
Z([3,'https://p0.meituan.net/groceryimages/9b8f44d2f55c242ff2baaab800b57007991.png'])
Z([3,'drop-content-left'])
Z([[2,'==='],[[7],[3,'platformType']],[1,2]])
Z([3,'brand-money'])
Z([3,'品牌礼金'])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,0]])
Z([3,'price-unit'])
Z([3,'￥'])
Z([3,'text-reduce'])
Z([a,[[7],[3,'reducePrice']]])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,1]])
Z(z[12])
Z([a,[[7],[3,'reducePriceNumber']]])
Z(z[10])
Z([a,[[7],[3,'reducePriceLast']]])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,2]])
Z(z[12])
Z([a,z[13][1]])
Z([[7],[3,'afterTag']])
Z([3,'price-unit after'])
Z([3,'折'])
Z([3,'text-describe left'])
Z([a,[[7],[3,'priceLimit']]])
Z([3,'drop-content-right'])
Z([3,'drop-title'])
Z([[7],[3,'tag']])
Z([3,'drop-title-tag'])
Z([a,[[7],[3,'tag']]])
Z([a,[[7],[3,'title']]])
Z([3,'text-describe right'])
Z([a,[[7],[3,'validTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_4);return __WXML_GLOBAL__.ops_cached.$gwx43_4
}
function gz$gwx43_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_5)return __WXML_GLOBAL__.ops_cached.$gwx43_5
__WXML_GLOBAL__.ops_cached.$gwx43_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleCol3'])
Z([3,'title'])
Z([[7],[3,'skuTitleStyle']])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'title-icon-adapter'])
Z([3,'title-icon'])
Z([3,'max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'30rpx']])
Z([a,[[2,'||'],[[7],[3,'skuTitleText']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_5);return __WXML_GLOBAL__.ops_cached.$gwx43_5
}
function gz$gwx43_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_6)return __WXML_GLOBAL__.ops_cached.$gwx43_6
__WXML_GLOBAL__.ops_cached.$gwx43_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_6);return __WXML_GLOBAL__.ops_cached.$gwx43_6
}
function gz$gwx43_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_7)return __WXML_GLOBAL__.ops_cached.$gwx43_7
__WXML_GLOBAL__.ops_cached.$gwx43_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleRow'])
Z([3,'row-title'])
Z([[7],[3,'skuTitleStyle']])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'row-title-icon-adapter'])
Z([3,'row-title-icon'])
Z([3,'row-max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'28rpx']])
Z([[7],[3,'sellingPointInfo']])
Z([3,'row-prefixText'])
Z([3,'【'])
Z([a,[[7],[3,'sellingPointInfo']]])
Z([3,'row-afterText'])
Z([3,'】'])
Z([a,[[2,'||'],[[7],[3,'skuTitleText']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_7);return __WXML_GLOBAL__.ops_cached.$gwx43_7
}
function gz$gwx43_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_8)return __WXML_GLOBAL__.ops_cached.$gwx43_8
__WXML_GLOBAL__.ops_cached.$gwx43_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'floatTagsRow'])
Z([3,'float-tags-row-container'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[2,'+'],[[2,'+'],[1,'font-size: '],[[2,'||'],[[7],[3,'fontSizeStyle']],[1,26]]],[1,'rpx;']]],[[2,'+'],[[2,'+'],[1,'line-height: '],[[2,'||'],[[7],[3,'lineHeight']],[1,30]]],[1,'rpx;']]])
Z([3,'float-tags-image'])
Z([1,true])
Z([[2,'||'],[[6],[[7],[3,'floatTagsRow']],[3,'img']],[1,'']])
Z([[8],'isAuto',[1,true]])
Z([[2,'==='],[[6],[[7],[3,'floatTagsRow']],[3,'type']],[1,1]])
Z([3,'ratio-desc'])
Z([[6],[[7],[3,'floatTagsRow']],[3,'tagText']])
Z([3,'ratio-tag'])
Z([a,[[6],[[7],[3,'floatTagsRow']],[3,'tagText']]])
Z([[6],[[7],[3,'floatTagsRow']],[3,'extraInfo']])
Z([a,[[6],[[7],[3,'floatTagsRow']],[3,'extraInfo']]])
Z([[2,'==='],[[6],[[7],[3,'floatTagsRow']],[3,'type']],[1,4]])
Z([3,'promotion-tag'])
Z([3,'promotion-tag-text'])
Z([[2,'+'],[[2,'+'],[1,'width:'],[[2,'||'],[[7],[3,'promotionWidthPre']],[1,76]]],[1,'%;']])
Z([a,[[6],[[7],[3,'floatTagsRow']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_8);return __WXML_GLOBAL__.ops_cached.$gwx43_8
}
function gz$gwx43_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_9)return __WXML_GLOBAL__.ops_cached.$gwx43_9
__WXML_GLOBAL__.ops_cached.$gwx43_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellPriceCol3'])
Z([3,'g-price-new'])
Z([[7],[3,'sellPriceStyle']])
Z([3,'g-price-unit-new'])
Z([[7],[3,'sellPriceUnitStyle']])
Z([3,'¥'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[7],[3,'price']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_9);return __WXML_GLOBAL__.ops_cached.$gwx43_9
}
function gz$gwx43_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_10)return __WXML_GLOBAL__.ops_cached.$gwx43_10
__WXML_GLOBAL__.ops_cached.$gwx43_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuName']],[[2,'!'],[[7],[3,'isRow']]]])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuName']],[[7],[3,'isRow']]])
Z([[10],[[9],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]],[[8],'titleIconList',[[6],[[7],[3,'sku']],[3,'skuTitleInfoList']]]]])
Z([3,'skuTitleRow'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_10);return __WXML_GLOBAL__.ops_cached.$gwx43_10
}
function gz$gwx43_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_11)return __WXML_GLOBAL__.ops_cached.$gwx43_11
__WXML_GLOBAL__.ops_cached.$gwx43_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_11);return __WXML_GLOBAL__.ops_cached.$gwx43_11
}
function gz$gwx43_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_12)return __WXML_GLOBAL__.ops_cached.$gwx43_12
__WXML_GLOBAL__.ops_cached.$gwx43_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'img'])
Z([[7],[3,'url']])
Z([3,'imageLoad'])
Z([[2,'||'],[[7],[3,'tapEvent']],[1,'noEvent']])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z([[9],[[10],[[7],[3,'dataset']]],[[8],'id',[[7],[3,'id']]]])
Z([1,true])
Z([3,'transparent'])
Z(z[1])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[7],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[7],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[7],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[7],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
Z([3,'text'])
Z(z[3])
Z([a,[3,'render-text '],[[7],[3,'textClass']]])
Z(z[6])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],[3,'rpx);color:'],[[2,'||'],[[7],[3,'color']],[1,'black']],[3,';font-size:'],[[2,'||'],[[7],[3,'fontsize']],[1,28]],[3,'rpx;font-weight:'],[[2,'||'],[[7],[3,'fontWeight']],[1,500]],[3,';']])
Z([a,[[7],[3,'content']]])
Z([3,'view'])
Z([[2,'||'],[[7],[3,'tapEvent']],[1,'noEvent']])
Z([a,[3,'render-view '],[[7],[3,'mode']]])
Z([a,[3,'width:'],[[2,'||'],[[6],[[7],[3,'size']],[3,'width']],[1,0]],[3,'rpx; height:'],[[2,'||'],[[6],[[7],[3,'size']],[3,'height']],[1,0]],[3,'rpx;margin:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'margin']],[1,'']],[3,';padding:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'padding']],[1,'']],[3,';transform: translateX('],z[10][2],z[10][3],z[10][4],[3,'rpx);border-radius:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'borderRadius']],[1,0]],[3,'rpx;background-color:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'backgroundColor']],[1,'transparent']],z[16][11]])
Z([[7],[3,'content']])
Z(z[22])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([3,'countDown'])
Z([3,'render-countDown'])
Z([a,z[10][1],z[10][2],z[10][3],z[10][4],z[16][5],[[2,'||'],[[7],[3,'textColor']],[1,'black']]])
Z([a,[[7],[3,'front']]])
Z([[7],[3,'backGroudColor']])
Z([3,'grey-dot'])
Z([3,'grey-num'])
Z([[7],[3,'endTime']])
Z([1,false])
Z([3,'new-custom'])
Z([[7],[3,'textColor']])
Z([a,[[7],[3,'behind']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_12);return __WXML_GLOBAL__.ops_cached.$gwx43_12
}
function gz$gwx43_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_13)return __WXML_GLOBAL__.ops_cached.$gwx43_13
__WXML_GLOBAL__.ops_cached.$gwx43_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_13);return __WXML_GLOBAL__.ops_cached.$gwx43_13
}
function gz$gwx43_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_14)return __WXML_GLOBAL__.ops_cached.$gwx43_14
__WXML_GLOBAL__.ops_cached.$gwx43_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleRow'])
Z([3,'row-title'])
Z([[7],[3,'skuTitleStyle']])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'row-title-icon-adapter'])
Z([3,'row-title-icon'])
Z([3,'row-max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'28rpx']])
Z([[7],[3,'sellingPointInfo']])
Z([3,'row-prefixText'])
Z([3,'【'])
Z([a,[[7],[3,'sellingPointInfo']]])
Z([3,'row-afterText'])
Z([3,'】'])
Z([a,[[2,'||'],[[7],[3,'skuTitleText']],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_14);return __WXML_GLOBAL__.ops_cached.$gwx43_14
}
function gz$gwx43_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_15)return __WXML_GLOBAL__.ops_cached.$gwx43_15
__WXML_GLOBAL__.ops_cached.$gwx43_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellPriceCol3'])
Z([3,'g-price-new'])
Z([[7],[3,'sellPriceStyle']])
Z([3,'g-price-unit-new'])
Z([[7],[3,'sellPriceUnitStyle']])
Z([3,'¥'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[7],[3,'price']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_15);return __WXML_GLOBAL__.ops_cached.$gwx43_15
}
function gz$gwx43_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_16)return __WXML_GLOBAL__.ops_cached.$gwx43_16
__WXML_GLOBAL__.ops_cached.$gwx43_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]],[[8],'titleIconList',[[6],[[7],[3,'sku']],[3,'skuTitleInfoList']]]]])
Z([3,'skuTitleRow'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_16);return __WXML_GLOBAL__.ops_cached.$gwx43_16
}
function gz$gwx43_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_17)return __WXML_GLOBAL__.ops_cached.$gwx43_17
__WXML_GLOBAL__.ops_cached.$gwx43_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([3,'info-bottom-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_17);return __WXML_GLOBAL__.ops_cached.$gwx43_17
}
function gz$gwx43_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_18)return __WXML_GLOBAL__.ops_cached.$gwx43_18
__WXML_GLOBAL__.ops_cached.$gwx43_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'turnTable'])
Z([[9],[[10],[[7],[3,'background']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'img'])
Z([[2,'&&'],[[7],[3,'trunTable']],[[6],[[7],[3,'trunTable']],[3,'size']]])
Z([3,'turnTable-body'])
Z([a,[3,'width: '],[[2,'||'],[[6],[[6],[[7],[3,'trunTable']],[3,'size']],[3,'width']],[1,0]],[3,'rpx; height: '],[[2,'||'],[[6],[[6],[[7],[3,'trunTable']],[3,'size']],[3,'height']],[1,0]],[3,'rpx; transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'trunTable']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'trunTable']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([3,'truntable'])
Z([[7],[3,'id']])
Z([a,[3,'transform: rotate('],[[2,'||'],[[6],[[6],[[7],[3,'turnTableAni']],[[7],[3,'id']]],[3,'rotation']],[1,0]],[3,'deg);']])
Z([[9],[[9],[[10],[[7],[3,'trunTable']]],[[8],'id',[[7],[3,'id']]]],[[8],'position',[[9],[[8],'x',[1,0]],[[8],'y',[1,0]]]]])
Z(z[2])
Z([[7],[3,'prizeItems']])
Z([3,'prizeItems'])
Z([a,z[5][1],z[5][2],z[5][3],z[5][4],[3,'rpx;']])
Z(z[11])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'turnTablePrizeItem'])
Z([[9],[[10],[[7],[3,'btn']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z([[9],[[10],[[7],[3,'arrow']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z(z[16])
Z([3,'prizeItem'])
Z([a,[3,'transform:rotate('],[[7],[3,'rotate']],[3,'deg)']])
Z([[7],[3,'content']])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_18);return __WXML_GLOBAL__.ops_cached.$gwx43_18
}
function gz$gwx43_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_19)return __WXML_GLOBAL__.ops_cached.$gwx43_19
__WXML_GLOBAL__.ops_cached.$gwx43_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomStickersRow'])
Z([[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']])
Z([3,'selling-points-sticker'])
Z([1,true])
Z([[2,'||'],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[7],[3,'stickerStyle']]])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
Z([[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']])
Z([3,'promotion-advance-notice'])
Z([[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']])
Z([3,'promotion-advance-notice-bg'])
Z(z[3])
Z([3,'https://p0.meituan.net/groceryimages/74042d018a9bc354bc3a1bd3321187204670.png'])
Z([[8],'isAuto',[1,true]])
Z([3,'seckill-time'])
Z([a,[[2,'||'],[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'startTime']],[3,'text']],[1,'']]])
Z([3,'seckill-tag-price'])
Z([3,'seckill-tag'])
Z([a,[[2,'||'],[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'priceTag']],[3,'text']],[1,'']]])
Z([3,'seckill-price'])
Z([a,[[6],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']],[3,'price']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_19);return __WXML_GLOBAL__.ops_cached.$gwx43_19
}
__WXML_GLOBAL__.ops_set.$gwx43=z;
__WXML_GLOBAL__.ops_init.$gwx43=true;
var nv_require=function(){var nnm={"m_./asyncPackages/standardLanding/59e9.wxml:tools":np_5,"m_./asyncPackages/standardLanding/8a2e.wxml:tools":np_10,"m_./asyncPackages/standardLanding/bf27.wxml:utils":np_18,"p_./asyncPackages/standardLanding/0040.wxs":np_0,"p_./asyncPackages/standardLanding/2139.wxs":np_1,"p_./asyncPackages/standardLanding/31a4.wxs":np_2,"p_./asyncPackages/standardLanding/4d0a.wxs":np_3,"p_./asyncPackages/standardLanding/4d61.wxs":np_4,"p_./asyncPackages/standardLanding/61e8.wxs":np_6,"p_./asyncPackages/standardLanding/7158.wxs":np_7,"p_./asyncPackages/standardLanding/72f9.wxs":np_8,"p_./asyncPackages/standardLanding/7be1.wxs":np_9,"p_./asyncPackages/standardLanding/8f4f.wxs":np_11,"p_./asyncPackages/standardLanding/901f.wxs":np_12,"p_./asyncPackages/standardLanding/9900.wxs":np_13,"p_./asyncPackages/standardLanding/a056.wxs":np_14,"p_./asyncPackages/standardLanding/b207.wxs":np_15,"p_./asyncPackages/standardLanding/bdc1.wxs":np_16,"p_./asyncPackages/standardLanding/beba.wxs":np_17,"p_./asyncPackages/standardLanding/c50e.wxs":np_19,"p_./asyncPackages/standardLanding/c5aa.wxs":np_20,"p_./asyncPackages/standardLanding/d457.wxs":np_21,"p_./asyncPackages/standardLanding/ddc9.wxs":np_22,"p_./asyncPackages/standardLanding/e023.wxs":np_23,"p_./asyncPackages/standardLanding/e0dc.wxs":np_24,"p_./asyncPackages/standardLanding/e293.wxs":np_25,"p_./asyncPackages/standardLanding/f7b8.wxs":np_26,"p_./asyncPackages/standardLanding/f8fd.wxs":np_27,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./asyncPackages/standardLanding/0040.wxs'] = nv_require("p_./asyncPackages/standardLanding/0040.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_e = 3;var nv_t = 9;var nv_r = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(0,nv_r):nv_n)};var nv_n = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(nv_r + 1):"")};var nv_a = function nv_t(nv_n){var nv_a = nv_r(nv_n);return(nv_a.nv_length >= nv_e ? "font-size: 38rpx":"")};var nv_i = function nv_e(nv_r,nv_n){function nv_e(nv_e){var nv_r = nv_getDate(nv_e);var nv_n = nv_r.nv_getFullYear();var nv_a = nv_r.nv_getMonth() + 1 > nv_t ? nv_r.nv_getMonth() + 1:"0" + (nv_r.nv_getMonth() + 1);var nv_i = nv_r.nv_getDate() > nv_t ? nv_r.nv_getDate():"0" + nv_r.nv_getDate();return(nv_n + "." + nv_a + "." + nv_i)};var nv_a = nv_e(nv_r);var nv_i = nv_e(nv_n);var nv_f = nv_e(nv_getDate());if (nv_i === nv_f){return("今天过期")} else {return(nv_a + "~" + nv_i)}};var nv_f = function nv_e(nv_t){var nv_r = nv_t ? nv_t.nv_indexOf("折"):-1;if (nv_r !== -1){return(nv_t.nv_slice(0,nv_r))};return(nv_t)};nv_module.nv_exports = ({"nv_formatDate":nv_i,"nv_fontSizeStr":nv_f,"nv_getCouponPriceStyle":nv_a,"nv_getIntSection":nv_r,"nv_getDecimalSection":nv_n,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/06c4.wxml']={};
f_['./asyncPackages/standardLanding/06c4.wxml']['tool'] =f_['./asyncPackages/standardLanding/31a4.wxs'] || nv_require("p_./asyncPackages/standardLanding/31a4.wxs");
f_['./asyncPackages/standardLanding/06c4.wxml']['tool']();

f_['./asyncPackages/standardLanding/0e8d.wxml']={};
f_['./asyncPackages/standardLanding/0e8d.wxml']['sudoku'] =f_['./asyncPackages/standardLanding/beba.wxs'] || nv_require("p_./asyncPackages/standardLanding/beba.wxs");
f_['./asyncPackages/standardLanding/0e8d.wxml']['sudoku']();

f_['./asyncPackages/standardLanding/14a3.wxml']={};
f_['./asyncPackages/standardLanding/14a3.wxml']['utils'] =f_['./asyncPackages/standardLanding/0040.wxs'] || nv_require("p_./asyncPackages/standardLanding/0040.wxs");
f_['./asyncPackages/standardLanding/14a3.wxml']['utils']();

f_['./asyncPackages/standardLanding/1d18.wxml']={};
f_['./asyncPackages/standardLanding/1d18.wxml']['mtools'] =f_['./asyncPackages/standardLanding/d457.wxs'] || nv_require("p_./asyncPackages/standardLanding/d457.wxs");
f_['./asyncPackages/standardLanding/1d18.wxml']['mtools']();

f_['./asyncPackages/standardLanding/20cf.wxml']={};
f_['./asyncPackages/standardLanding/20cf.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/20cf.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['tools']();
f_['./asyncPackages/standardLanding/20cf.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['cdn']();

f_['./asyncPackages/standardLanding/2139.wxs'] = nv_require("p_./asyncPackages/standardLanding/2139.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){var nv_i = [];if (!nv_e){return(nv_i)};nv_e = nv_e.nv_toString();var nv_n = nv_e.nv_indexOf("{");var nv_s = nv_e.nv_indexOf("}");if (nv_n < 0 || nv_s < 0){nv_i.nv_push(nv_e);return(nv_i)};nv_i.nv_push(nv_e.nv_slice(0,nv_n));nv_i.nv_push(nv_e.nv_slice(nv_n + 1,nv_s));nv_i.nv_push(nv_e.nv_slice(nv_s + 1));return(nv_i)};function nv_e(nv_r,nv_e,nv_i){var nv_n = [];if (!nv_r){return(nv_n)};nv_r = nv_r.nv_toString();var nv_s = nv_r.nv_indexOf(nv_e);var nv_t = nv_r.nv_indexOf(nv_i);if (nv_s === 0 && nv_t < 0){nv_n.nv_push(nv_r.nv_slice(0,nv_s));nv_n.nv_push(nv_r.nv_slice(nv_s + 2));return(nv_n)} else if (nv_s < 0 || nv_t < 0){nv_n.nv_push(nv_r);return(nv_n)};nv_n.nv_push(nv_r.nv_slice(0,nv_s));nv_n.nv_push(nv_r.nv_slice(nv_s + 2,nv_t));nv_n.nv_push(nv_r.nv_slice(nv_t + 2));return(nv_n)};function nv_i(nv_r,nv_e,nv_i){nv_r = nv_r.nv_toString();if (nv_r.nv_indexOf(nv_e) < 0 && nv_r.nv_indexOf(nv_i) < 0){return(true)};return(false)};function nv_n(nv_r,nv_e,nv_i){nv_r = nv_r.nv_toString();if (nv_r.nv_indexOf(nv_e) > -1 && nv_r.nv_indexOf(nv_i) < 0){return(true)};return(false)};nv_module.nv_exports = ({"nv_splitDollors":nv_r,"nv_replaceChars":nv_e,"nv_isOnlyCharExist":nv_n,"nv_isCharExist":nv_i,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/2635.wxml']={};
f_['./asyncPackages/standardLanding/2635.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/2635.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['tools']();
f_['./asyncPackages/standardLanding/2635.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['cdn']();

f_['./asyncPackages/standardLanding/29c5.wxml']={};
f_['./asyncPackages/standardLanding/29c5.wxml']['tool'] =f_['./asyncPackages/standardLanding/e0dc.wxs'] || nv_require("p_./asyncPackages/standardLanding/e0dc.wxs");
f_['./asyncPackages/standardLanding/29c5.wxml']['tool']();

f_['./asyncPackages/standardLanding/2bb2.wxml']={};
f_['./asyncPackages/standardLanding/2bb2.wxml']['tool'] =f_['./asyncPackages/standardLanding/8f4f.wxs'] || nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
f_['./asyncPackages/standardLanding/2bb2.wxml']['tool']();

f_['./asyncPackages/standardLanding/2d7d.wxml']={};
f_['./asyncPackages/standardLanding/2d7d.wxml']['tools'] =f_['./asyncPackages/standardLanding/4d0a.wxs'] || nv_require("p_./asyncPackages/standardLanding/4d0a.wxs");
f_['./asyncPackages/standardLanding/2d7d.wxml']['tools']();

f_['./asyncPackages/standardLanding/2d96.wxml']={};
f_['./asyncPackages/standardLanding/2d96.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/2d96.wxml']['tools']();

f_['./asyncPackages/standardLanding/31a4.wxs'] = nv_require("p_./asyncPackages/standardLanding/31a4.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_t = ({"nv_sku":({"nv_card":"width: 270rpx;height: 352rpx;flex-direction: column;align-items: center;justify-content: center;border-radius: 18rpx;","nv_img":({"nv_style":"width: 246rpx;height: 246rpx;border-radius: 18rpx;",}),"nv_info":({"nv_style":"height: 80rpx;width: 270rpx;padding: 6rpx 12rpx 8rpx 12rpx;","nv_info_top":({"nv_style":"width: 100%;margin-bottom: -4rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 26rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 36rpx;letter-spacing: 0;","nv_price_unit":"font-size: 24rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_t.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/45e8.wxml']={};
f_['./asyncPackages/standardLanding/45e8.wxml']['tool'] =f_['./asyncPackages/standardLanding/b207.wxs'] || nv_require("p_./asyncPackages/standardLanding/b207.wxs");
f_['./asyncPackages/standardLanding/45e8.wxml']['tool']();

f_['./asyncPackages/standardLanding/4d0a.wxs'] = nv_require("p_./asyncPackages/standardLanding/4d0a.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_minLength = 50;var nv_maxLength = 180;var nv_venusReg = nv_getRegExp('//(p0|p1|p2|osp|img).meituan.net');var nv_imgReg = nv_getRegExp('.(gif|jpg|jpeg|png|GIF|JPG|PNG)');var nv_isGifReg = nv_getRegExp('.(gif|GIF)$');var nv_isPreGifReg = nv_getRegExp('.(gif_1)$');var nv_httpReg = nv_getRegExp('^http:','i');var nv_defaultSrc = 'https://p0.meituan.net/mallimgs/11a2db776e3d83d0f2be72d2a8e4ffcd9552.png';function nv_isVenus(nv_src){return(nv_venusReg.nv_test(nv_src))};function nv_isGif(nv_src){return(nv_isGifReg.nv_test(nv_src))};function nv_isWebp(nv_src){return(nv_src.nv_indexOf('.webp') > -1 || nv_src.nv_indexOf('format\x3dwebp') > -1)};function nv_isPreGif(nv_src){return(nv_isPreGifReg.nv_test(nv_src))};function nv_leadoffFrame(nv_src){if (nv_isGif(nv_src)){nv_src += '@format\x3dpng'};return(nv_src)};function nv_parseLenStr(nv_numStr,nv_deviceW,nv_radix){if (!nv_radix)nv_radix = 0;;var nv_newStr = '' + nv_numStr;if (nv_newStr.nv_lastIndexOf('px') === -1 && nv_newStr.nv_lastIndexOf('rpx') === -1){return(0)};var nv_n = 1;if (nv_newStr.nv_lastIndexOf('rpx') !== -1){if (nv_deviceW > 0){nv_n = nv_deviceW / 750}} else {if (nv_newStr.nv_lastIndexOf('px') !== -1){nv_n = 2}};var nv_parsed = nv_parseFloat(nv_parseInt(nv_numStr,nv_radix || 0) * nv_n).nv_toFixed(0);if (nv_isNaN(nv_parsed))return(0);;return(nv_parsed)};function nv_getDefaultQuality(nv_deviceGrading){var nv_result = 75;if (nv_deviceGrading === 0){nv_result = 40};if (nv_deviceGrading === 1){nv_result = 45};return(nv_result)};function nv_getPNGDefaultQuality(nv_deviceGrading){var nv_result = 85;if (nv_deviceGrading === 0){nv_result = 50};if (nv_deviceGrading === 1){nv_result = 55};return(nv_result)};function nv_transformSrc(nv_src,nv_conf,nv_useWebpUrl,nv_deviceW,nv_deviceGrading,nv_imgUpgrade,nv_imgDegradeMode){var nv_enableClip = true;if (!nv_src || !nv_imgReg.nv_test(nv_src) || nv_src === nv_defaultSrc){return(({nv_url:nv_defaultSrc,}))};var nv_newUrl = nv_src.nv_trim().nv_replace(nv_httpReg,'https:');if (!nv_isVenus(nv_newUrl) || nv_isWebp(nv_newUrl) || nv_isPreGif(nv_newUrl) || nv_newUrl.nv_indexOf('@') > -1){return(({nv_url:nv_newUrl,nv_progressiveUrl:nv_newUrl,}))};nv_useWebpUrl = nv_conf.nv_useWebp === false ? false:nv_useWebpUrl;if (nv_isGif(nv_newUrl)){return(({nv_url:nv_useWebpUrl ? nv_img2Webp(nv_newUrl):nv_newUrl,nv_progressiveUrl:nv_leadoffFrame(nv_newUrl),}))};var nv_progressiveUrl = nv_newUrl;var nv_width = nv_conf.nv_width || 0;var nv_height = nv_conf.nv_height || 0;var nv_quality = nv_conf.nv_quality || 0;var nv_watermark = nv_conf.nv_watermark || 0;var nv_minify = nv_conf.nv_minify || 0;var nv_w = nv_parseLenStr(nv_width,nv_deviceW);var nv_h = nv_parseLenStr(nv_height,nv_deviceW);var nv_isProgressive = nv_conf.nv_isProgressive;var nv_progressiveWith = nv_conf.nv_progressiveWith || 0;var nv_progressiveHeight = nv_conf.nv_progressiveHeight || 0;var nv_pw = nv_isProgressive ? nv_parseLenStr(nv_progressiveWith,nv_deviceW):0;var nv_ph = nv_isProgressive ? nv_parseLenStr(nv_progressiveHeight,nv_deviceW):0;var nv_DEFAULT_QUALITY = nv_getDefaultQuality(nv_deviceGrading) || 75;var nv_PNG_DEFAULT_QUALITY = nv_getPNGDefaultQuality(nv_deviceGrading) || 85;if (nv_enableClip && (nv_w || nv_quality || nv_minify || nv_watermark)){nv_newUrl += '@';nv_progressiveUrl += '@';if (nv_w){if (nv_imgUpgrade || nv_imgDegradeMode !== 'degrade'){nv_newUrl += nv_w + 'w';nv_progressiveUrl += nv_pw ? nv_pw + 'w':nv_parseInt(nv_w / 7.5) + 'w'} else {nv_newUrl += nv_parseInt(nv_w / 3) + 'w'};if (nv_h){if (nv_imgUpgrade || nv_imgDegradeMode !== 'degrade'){nv_newUrl += '_' + nv_h + 'h';nv_progressiveUrl += '_' + (nv_ph ? nv_ph + 'h':nv_parseInt(nv_h / 7.5) + 'h')} else {nv_newUrl += '_' + nv_parseInt(nv_h / 3) + 'h'}};nv_newUrl += '_1e_1l';nv_progressiveUrl += '_1e_1l'};if (nv_quality){nv_newUrl += '_' + nv_quality + 'Q';nv_progressiveUrl += '_' + nv_parseInt(nv_quality / 1.6) + 'Q'} else if (nv_newUrl.nv_indexOf('.png') > -1){nv_newUrl += '_' + nv_PNG_DEFAULT_QUALITY + 'Q';nv_progressiveUrl += '_' + nv_PNG_DEFAULT_QUALITY + 'Q'} else {nv_newUrl += '_' + nv_DEFAULT_QUALITY + 'Q';nv_progressiveUrl += '_' + nv_DEFAULT_QUALITY + 'Q'};if (nv_minify){nv_newUrl += '_' + nv_minify + 'm';nv_progressiveUrl += '_' + nv_parseInt(nv_minify * 7.5) + 'm'};if (nv_watermark){nv_newUrl += '|' + nv_watermark;nv_progressiveUrl += '|' + nv_watermark}};if (nv_useWebpUrl){nv_newUrl = nv_img2Webp(nv_newUrl);nv_progressiveUrl = nv_img2Webp(nv_progressiveUrl)};return(({nv_url:nv_newUrl,nv_progressiveUrl:nv_progressiveUrl,}))};function nv_img2Webp(nv_url){return(nv_url + '.webp')};function nv_openWebpAttr(nv_src,nv_useWebpUrl){if (!nv_src || !nv_imgReg.nv_test(nv_src) || nv_src === nv_defaultSrc){return(false)};var nv_newUrl = nv_src.nv_trim().nv_replace(nv_httpReg,'https:');if (!nv_isVenus(nv_newUrl) || nv_isWebp(nv_newUrl) || nv_newUrl.nv_lastIndexOf('.gif') !== -1 || nv_newUrl.nv_indexOf('@') > -1){return(nv_isWebp(nv_newUrl) && nv_useWebpUrl)};return(nv_useWebpUrl)};function nv_getPlaceHolderSize(nv_conf){var nv_width = nv_conf.nv_width || 0;var nv_height = nv_conf.nv_height || 0;var nv_w = nv_parseLenStr(nv_width,0);var nv_h = nv_parseLenStr(nv_height,0);var nv_placeHolderSize = Math.nv_min(nv_w,nv_h) / 2;if (nv_placeHolderSize < nv_minLength){nv_placeHolderSize = 0};if (nv_placeHolderSize > nv_maxLength){nv_placeHolderSize = nv_maxLength};return(nv_placeHolderSize)};function nv_isML(nv_cfg){if (!nv_cfg){return(false)};return(nv_parseInt(nv_cfg.nv_width,10) >= 80 || nv_parseInt(nv_cfg.nv_height,10) >= 80)};function nv_webpLoadSuccessForOriginQuality(nv_e,nv_ins){nv_ins.nv_callMethod('webpLoadSuccess');nv_ins.nv_requestAnimationFrame((function (){var nv_lowImg = nv_ins.nv_selectComponent('.low-quality');nv_lowImg && nv_lowImg.nv_addClass('hidden')}))};nv_module.nv_exports = ({nv_isML:nv_isML,nv_transformSrc:nv_transformSrc,nv_getPlaceHolderSize:nv_getPlaceHolderSize,nv_openWebpAttr:nv_openWebpAttr,nv_webpLoadSuccessForOriginQuality:nv_webpLoadSuccessForOriginQuality,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/4d61.wxs'] = nv_require("p_./asyncPackages/standardLanding/4d61.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_t,nv_a,nv_e){var nv_n = "40vw";var nv_o = "calc(" + (nv_t || 40 + nv_a || 40) + "px + 24rpx - 50vh)";if (nv_e){nv_n = (nv_e.nv_x || 0) + "rpx";nv_o = (nv_e.nv_y || 0) + "rpx"};return("transform: translateX(" + nv_n + ") translateY(" + nv_o + ")")};nv_module.nv_exports = ({"nv_getClosePosition":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/582d.wxml']={};
f_['./asyncPackages/standardLanding/582d.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/582d.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/59e9.wxml']={};
f_['./asyncPackages/standardLanding/59e9.wxml']['tools'] =nv_require("m_./asyncPackages/standardLanding/59e9.wxml:tools");
function np_5(){var nv_module={nv_exports:{}};var nv_slice = (function (nv_str){if (!nv_str)return('');;if (nv_str && ['¥','￥'].nv_indexOf(nv_str[(0)]) > -1){return(nv_str.nv_slice(1))} else {return(nv_str)}});nv_module.nv_exports.nv_slice = nv_slice;return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/5bd2.wxml']={};
f_['./asyncPackages/standardLanding/5bd2.wxml']['tools'] =f_['./asyncPackages/standardLanding/7be1.wxs'] || nv_require("p_./asyncPackages/standardLanding/7be1.wxs");
f_['./asyncPackages/standardLanding/5bd2.wxml']['tools']();

f_['./asyncPackages/standardLanding/5f2e.wxml']={};
f_['./asyncPackages/standardLanding/5f2e.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/5f2e.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/6011.wxml']={};
f_['./asyncPackages/standardLanding/6011.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/6011.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/61b3.wxml']={};
f_['./asyncPackages/standardLanding/61b3.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/61b3.wxml']['tools']();

f_['./asyncPackages/standardLanding/61e8.wxs'] = nv_require("p_./asyncPackages/standardLanding/61e8.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");nv_i = nv_n.nv_slice(0,nv_t).nv_join("");return(nv_i)};return(nv_e)};var nv_e = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");if (nv_t >= 0){nv_i = nv_n.nv_slice(nv_t + 1).nv_join("");return(nv_i)}};return("")};var nv_i = function nv_r(nv_e){return("z-index: " + (3 - nv_e) + ";")};nv_module.nv_exports = ({"nv_getPreTitle":nv_r,"nv_getAfterTitle":nv_e,"nv_calItemIndex":nv_i,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7158.wxs'] = nv_require("p_./asyncPackages/standardLanding/7158.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_t":function nv_e(nv_t,nv_f){if (!nv_f)nv_f = ".png";;return("https://s3plus.meituan.net/v1/mss_1f3dca8fe8534e6fa640054bf3ad2ba6/grocery-fe-cdn/mpimages/" + nv_t + nv_f)},});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/72f9.wxs'] = nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_r(nv_r){nv_r = nv_r.nv_toString();return(nv_r[(1)] ? nv_r:"0" + nv_r)};var nv_t = function nv_t(nv_e){if (!nv_e)return("");;var nv_o = nv_getDate(nv_e);var nv_n = nv_o.nv_getFullYear();var nv_a = nv_o.nv_getMonth() + 1;var nv_u = nv_o.nv_getDate();var nv_i = nv_r(nv_o.nv_getHours());var nv_f = nv_r(nv_o.nv_getMinutes());return([nv_n,nv_a,nv_u].nv_join("/") + " " + [nv_i,nv_f].nv_join(":"))};var nv_e = function nv_t(nv_e,nv_o){var nv_n = ({"nv_hour":"00","nv_minute":"00","nv_second":"00",});if (nv_e && nv_o && nv_o > nv_e){var nv_a = Math.nv_floor((nv_o - nv_e) / 1000);var nv_u = nv_o - nv_e;if (nv_u > 0){nv_n.nv_hour = nv_r(Math.nv_floor(nv_a / 3600));nv_n.nv_minute = nv_r(Math.nv_floor(nv_a / 60 % 60));nv_n.nv_second = nv_r(nv_a % 60)}};return(nv_n)};nv_module.nv_exports = ({"nv_formatTimestampToMinute":nv_t,"nv_formatCountTime":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7be1.wxs'] = nv_require("p_./asyncPackages/standardLanding/7be1.wxs");
function np_9(){var nv_module={nv_exports:{}};function nv_r(nv_r,nv_t,nv_e,nv_o){if (nv_r && nv_t === "bottom"){if (nv_e && nv_o){return("168rpx")} else if (nv_e){return("68rpx")}};return(nv_o ? "98rpx":"0")};nv_module.nv_exports = ({"nv_calBottom":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7fa4.wxml']={};
f_['./asyncPackages/standardLanding/7fa4.wxml']['base'] =f_['./asyncPackages/standardLanding/4d61.wxs'] || nv_require("p_./asyncPackages/standardLanding/4d61.wxs");
f_['./asyncPackages/standardLanding/7fa4.wxml']['base']();

f_['./asyncPackages/standardLanding/8444.wxml']={};
f_['./asyncPackages/standardLanding/8444.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/8444.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['tools']();
f_['./asyncPackages/standardLanding/8444.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['cdn']();

f_['./asyncPackages/standardLanding/8a2e.wxml']={};
f_['./asyncPackages/standardLanding/8a2e.wxml']['tools'] =nv_require("m_./asyncPackages/standardLanding/8a2e.wxml:tools");
function np_10(){var nv_module={nv_exports:{}};function nv_transformSubTitle(nv_subTitle){if (nv_subTitle){return(nv_subTitle.nv_split(','))};return([])};nv_module.nv_exports = ({nv_transformSubTitle:nv_transformSubTitle,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/8ec3.wxml']={};
f_['./asyncPackages/standardLanding/8ec3.wxml']['mod'] =f_['./asyncPackages/standardLanding/c50e.wxs'] || nv_require("p_./asyncPackages/standardLanding/c50e.wxs");
f_['./asyncPackages/standardLanding/8ec3.wxml']['mod']();

f_['./asyncPackages/standardLanding/8f4f.wxs'] = nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_r = nv_require("p_./asyncPackages/standardLanding/f8fd.wxs")();var nv_e = function nv_r(nv_e){if (!nv_e)return("");;if (nv_e && ["¥","￥"].nv_indexOf(nv_e[(0)]) > -1){return(nv_e.nv_slice(1))} else {return(nv_e)}};var nv_t = function nv_e(nv_t){switch(nv_t){case 1:return(nv_r.nv_TWO.nv_popContainer);case 2:return(nv_r.nv_THREE.nv_popContainer);case 3:return(nv_r.nv_FOUR.nv_popContainer);case 4:return(nv_r.nv_ANIMATION.nv_popContainer);case 5:return(nv_r.nv_SIX.nv_popContainer);}};var nv_n = function nv_r(nv_e){switch(nv_e){case 1:return("top: 48rpx;right: 20rpx;");case 2:return("top: 48rpx;right: 20rpx;");case 3:return("top: 88rpx;right: 20rpx;");case 4:return("top: 48rpx;right: 20rpx;");case 5:return("top: 48rpx;right: 20rpx;");default:return("top: 0rpx;right: 20rpx;");}};var nv_a = function nv_r(nv_e){switch(nv_e){case 1:return(({"nv_width":"624rpx","nv_height":"824rpx",}));case 2:return(({"nv_width":"624rpx","nv_height":"690rpx",}));case 3:return(({"nv_width":"624rpx","nv_height":"1090rpx",}));case 4:return(({"nv_width":"624rpx","nv_height":"824rpx",}));case 5:return(({"nv_width":"624rpx","nv_height":"922rpx",}));}};var nv_p = function nv_r(nv_e){switch(nv_e){case 1:return("height: 700rpx;margin-top: -700rpx;");case 2:return("height: 566rpx;margin-top: -566rpx;");case 3:return("height: 967rpx;margin-top: -967rpx;");case 4:return("height: 700rpx;margin-top: -700rpx;");case 5:return("height: 798rpx;margin-top: -798rpx;");}};var nv_i = function nv_r(nv_e){switch(nv_e){case 1:return("margin-top:30rpx;");case 2:return("margin-top:30rpx;");case 3:return("margin-top:30rpx;");case 4:return("margin-top:24rpx;");case 5:return("margin-top:24rpx;");}};var nv_c = function nv_e(nv_t){switch(nv_t){case 1:return(nv_r.nv_TWO.nv_sku);case 2:return(nv_r.nv_THREE.nv_sku);case 3:return(nv_r.nv_FOUR.nv_sku);case 4:return(nv_r.nv_ANIMATION.nv_sku);case 5:return(nv_r.nv_SIX.nv_sku);}};var nv_s = function nv_r(nv_e){switch(nv_e){case 1:return("");case 2:return("");case 3:return("margin-top:40rpx;");case 4:return("");case 5:return("");}};var nv_u = function nv_r(nv_e,nv_t,nv_n,nv_a){var nv_p = 1;var nv_i = 0;var nv_c = -1;if (!nv_a){nv_e = nv_e + nv_t.nv_length - 1};if (nv_n === nv_t.nv_length - 1 && nv_e === 0)nv_c = nv_t.nv_length - 1;;if (nv_e === nv_t.nv_length - 1 && nv_n === 0)nv_p = 1 - nv_t.nv_length;;var nv_s = nv_n - nv_e % nv_t.nv_length === nv_i;var nv_u = nv_n - nv_e % nv_t.nv_length === nv_c;var nv_o = nv_n - nv_e % nv_t.nv_length === nv_p;if (nv_s)return(({"nv_cardStyle":"transform: none;border-radius: 18rpx;box-shadow: 0 6px 25px -5px #FF3E31;z-index:5;","nv_imgStyle":"border-radius: 16rpx;",}));;if (nv_u)return(({"nv_cardStyle":"transform: scale(0.763358) translate(-90%, 0);border-radius: 13.85rpx;z-index:3;","nv_imgStyle":"border-radius: 12rpx;",}));;if (nv_o)return(({"nv_cardStyle":"transform: scale(0.763358) translate(90%, 0);border-radius: 13.85rpx;z-index:4;","nv_imgStyle":"border-radius: 12rpx;",}));;return(({"nv_cardStyle":"transform: none;opacity:0;z-index:2;","nv_imgStyle":"",}))};var nv_o = "https://p1.meituan.net/travelcube/41c90fd1ca1c0411934e6c6b1a07311a12481.png";var nv_x = "https://p0.meituan.net/ingee/6cbd4684410183938053c70c798cc4cb119550.png";nv_module.nv_exports = ({"nv_slice":nv_e,"nv_calBGImgType":nv_a,"nv_titleImg":nv_o,"nv_btnImg":nv_x,"nv_calNewItemStyle":nv_u,"nv_calPopContentStyle":nv_t,"nv_calCloseBtnStyle":nv_n,"nv_calBtnStyle":nv_i,"nv_calSkuStyle":nv_c,"nv_calBgImgStyle":nv_p,"nv_calBasePop":nv_s,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/901f.wxs'] = nv_require("p_./asyncPackages/standardLanding/901f.wxs");
function np_12(){var nv_module={nv_exports:{}};function nv_r(){var nv_r = "position: absolute;margin-right: 0;border: none;overflow: hidden;border-radius: 15rpx 15rpx 15rpx 14rpx;";return(nv_r)};function nv_e(nv_r,nv_e){var nv_n = "position: absolute;width: 240rpx; height: 240rpx;transition: transform 0.3s, z-index 0.1s, filter 0.3s;border: none;overflow: hidden;border-radius: 16rpx;";if ((nv_r + nv_e) % 4 === 0)nv_n += "transform: translate3d(150rpx, 0, 0) scale(1.167) ;z-index: 4;padding: 2rpx;background-image: linear-gradient(90deg, #FF6F11, #FF1105);"; else if ((nv_r + nv_e) % 4 === 3)nv_n += "transform: translate3d(278rpx, 0, 0) scale(0.833);z-index: 3;padding: 2rpx;filter: brightness(0.8);background-color: #FFD1A6"; else if ((nv_r + nv_e) % 4 === 2)nv_n += "transform: translate3d(316rpx, 0, 0) scale(0.677);z-index: 1;padding: 2rpx;filter: brightness(0.6);background-color: #FFD1A6;opacity: 0.6;"; else if ((nv_r + nv_e) % 4 === 1)nv_n += "transform: translate3d(0, 0, 0) scale(0.833);z-index: 2;filter: brightness(0.8);padding: 2rpx;background-color: #FFD1A6";;return(nv_n)};nv_module.nv_exports = ({"nv_getSkuStyle":nv_r,"nv_getWrapStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/9900.wxs'] = nv_require("p_./asyncPackages/standardLanding/9900.wxs");
function np_13(){var nv_module={nv_exports:{}};var nv_e = ({"nv_couponList":"查看红包","nv_close":"立即使用",});function nv_r(nv_r){if (nv_r !== "useNow"){return(nv_e[((nt_0=(nv_r),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || "查看红包")}};function nv_i(nv_e){nv_console.nv_log(127,nv_JSON.nv_stringify(nv_e));for(var nv_r = 0;nv_r < nv_e.nv_length;nv_r++){var nv_i = nv_e[((nt_1=(nv_r),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];if (nv_i.nv_title){var nv_t = nv_i.nv_title;if (nv_t[(0)] === "【"){nv_i.nv_tag = nv_t.nv_split("】")[(0)].nv_slice(1) || "";nv_i.nv_title = nv_t.nv_split("】")[(1)]}};if (nv_i.nv_reducePrice){var nv_c = nv_i.nv_reducePrice;var nv_u = nv_c.nv_length;if (nv_c[((nt_5=(nv_u - 1),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] === "折"){nv_i.nv_reducePrice = nv_c.nv_split("折")[(0)];nv_i.nv_afterTag = "折"}};if (nv_i.nv_reducePriceType === 1){nv_i.nv_reducePriceNumber = nv_i.nv_reducePrice.nv_substring(0,nv_i.nv_reducePrice.nv_length - 1);nv_i.nv_reducePriceLast = nv_i.nv_reducePrice.nv_substring(nv_i.nv_reducePrice.nv_length - 1,nv_i.nv_reducePrice.nv_length)}};nv_console.nv_log(128,nv_JSON.nv_stringify(nv_e));return(nv_e || [])};nv_module.nv_exports = ({"nv_formatLists":nv_i,"nv_getBtnText":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/9b1b.wxml']={};
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools']();
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools'] =f_['./asyncPackages/standardLanding/a056.wxs'] || nv_require("p_./asyncPackages/standardLanding/a056.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools']();
f_['./asyncPackages/standardLanding/9b1b.wxml']['seperation'] =f_['./asyncPackages/standardLanding/2139.wxs'] || nv_require("p_./asyncPackages/standardLanding/2139.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['seperation']();

f_['./asyncPackages/standardLanding/a056.wxs'] = nv_require("p_./asyncPackages/standardLanding/a056.wxs");
function np_14(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_image":function nv_e(nv_t,nv_n,nv_u){nv_n = nv_n || 0;nv_u = nv_u || "png";return("https://p" + nv_n + ".meituan.net/travelcube/" + nv_t + "." + nv_u)},});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/a365.wxml']={};
f_['./asyncPackages/standardLanding/a365.wxml']['tool'] =f_['./asyncPackages/standardLanding/ddc9.wxs'] || nv_require("p_./asyncPackages/standardLanding/ddc9.wxs");
f_['./asyncPackages/standardLanding/a365.wxml']['tool']();

f_['./asyncPackages/standardLanding/a7a9.wxml']={};
f_['./asyncPackages/standardLanding/a7a9.wxml']['tools'] =f_['./asyncPackages/standardLanding/8f4f.wxs'] || nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
f_['./asyncPackages/standardLanding/a7a9.wxml']['tools']();

f_['./asyncPackages/standardLanding/b207.wxs'] = nv_require("p_./asyncPackages/standardLanding/b207.wxs");
function np_15(){var nv_module={nv_exports:{}};var nv_r = ({"nv_sku":({"nv_card":"align-items: center;justify-content: center;width: 262rpx;height: 398rpx;transition: all 0.7s linear 0s;flex-direction: column;position: relative;","nv_img":({"nv_style":"width: 238rpx;height: 238rpx;",}),"nv_info":({"nv_style":"height: 133rpx;width: 238rpx;padding: 4rpx 12rpx 12rpx 12rpx;","nv_info_top":({"nv_style":"","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;display: -webkit-box; overflow: hidden;-webkit-line-clamp: 2;-webkit-box-orient: vertical;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_r.nv_sku)};var nv_t = function nv_r(nv_e,nv_t,nv_i,nv_n){var nv_a = 1;var nv_l = 0;var nv_o = -1;if (!nv_n){nv_e = nv_e + nv_t.nv_length - 1};if (nv_i === nv_t.nv_length - 1 && nv_e === 0)nv_o = nv_t.nv_length - 1;;if (nv_e === nv_t.nv_length - 1 && nv_i === 0)nv_a = 1 - nv_t.nv_length;;var nv_s = nv_i - nv_e % nv_t.nv_length === nv_l;var nv_d = nv_i - nv_e % nv_t.nv_length === nv_o;var nv_p = nv_i - nv_e % nv_t.nv_length === nv_a;if (nv_s)return(({"nv_cardStyle":"transform: none;border-radius: 18rpx;box-shadow: 0 6px 25px -5px #FF3E31;z-index:5;","nv_imgStyle":"border-radius: 16rpx;",}));;if (nv_d)return(({"nv_cardStyle":"transform: scale(0.763358) translate(-90%, 0);border-radius: 13.85rpx;z-index:3;","nv_imgStyle":"border-radius: 12rpx;",}));;if (nv_p)return(({"nv_cardStyle":"transform: scale(0.763358) translate(90%, 0);border-radius: 13.85rpx;z-index:4;","nv_imgStyle":"border-radius: 12rpx;",}));;return(({"nv_cardStyle":"transform: none;opacity:0;z-index:2;","nv_imgStyle":"",}))};nv_module.nv_exports = ({"nv_calNewItemStyle":nv_t,"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/bdc1.wxs'] = nv_require("p_./asyncPackages/standardLanding/bdc1.wxs");
function np_16(){var nv_module={nv_exports:{}};var nv_e = 3;var nv_t = 9;var nv_r = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(0,nv_r):nv_n)};var nv_n = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(nv_r + 1):"")};var nv_i = function nv_t(nv_n){var nv_i = nv_r(nv_n);return(nv_i.nv_length >= nv_e ? "font-size: 38rpx":"")};var nv_a = function nv_e(nv_r,nv_n){function nv_e(nv_e){var nv_r = nv_getDate(nv_e);var nv_n = nv_r.nv_getFullYear();var nv_i = nv_r.nv_getMonth() + 1 > nv_t ? nv_r.nv_getMonth() + 1:"0" + (nv_r.nv_getMonth() + 1);var nv_a = nv_r.nv_getDate() > nv_t ? nv_r.nv_getDate():"0" + nv_r.nv_getDate();return(nv_n + "." + nv_i + "." + nv_a)};var nv_i = nv_e(nv_r);var nv_a = nv_e(nv_n);var nv_o = nv_e(nv_getDate());if (nv_a === nv_o){return("今天过期")} else {return(nv_i + "~" + nv_a)}};var nv_o = function nv_e(nv_t){var nv_r = nv_t ? nv_t.nv_indexOf("折"):-1;if (nv_r !== -1){return(nv_t.nv_slice(0,nv_r))};return(nv_t)};function nv_u(nv_e){return(nv_e.nv_slice(1))};nv_module.nv_exports = ({"nv_formatDate":nv_a,"nv_fontSizeStr":nv_o,"nv_getCouponPriceStyle":nv_i,"nv_getIntSection":nv_r,"nv_getDecimalSection":nv_n,"nv_getGoodsAmount":nv_u,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/beba.wxs'] = nv_require("p_./asyncPackages/standardLanding/beba.wxs");
function np_17(){var nv_module={nv_exports:{}};var nv_t = function nv_t(nv_r,nv_i){return(nv_r.nv_indexOf(nv_i) !== -1)};var nv_r = function nv_r(nv_i,nv_n,nv_e){var nv_a = 0;var nv_f = 0;if (nv_t([0,1,2],nv_i)){nv_f -= nv_n.nv_height + nv_e};if (nv_t([6,5,4],nv_i)){nv_f += nv_n.nv_height + nv_e};if (nv_t([0,7,6],nv_i)){nv_a -= nv_n.nv_width + nv_e};if (nv_t([2,3,4],nv_i)){nv_a += nv_n.nv_width + nv_e};return("transform: translateX(" + nv_a + "rpx) translateY(" + nv_f + "rpx);")};nv_module.nv_exports = ({"nv_getPosition":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/bf27.wxml']={};
f_['./asyncPackages/standardLanding/bf27.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/bf27.wxml']['tools']();
f_['./asyncPackages/standardLanding/bf27.wxml']['utils'] =nv_require("m_./asyncPackages/standardLanding/bf27.wxml:utils");
function np_18(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_scrollViewStyle:(function (nv_couponLength){var nv_height = 0;if (nv_couponLength === 1){nv_height = 174};if (nv_couponLength > 3){nv_height = 552};return(nv_height > 0 ? ('height:' + nv_height + 'rpx'):'')}),nv_formatTimeToDay:(function (nv_time,nv_flag){if (!nv_time)return('');;nv_flag = nv_flag || '/';var nv_date = nv_getDate(+nv_time);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();return([nv_year,nv_month,nv_day].nv_map((function (nv_n){nv_n = nv_n.nv_toString();return(nv_n[(1)] ? nv_n:'0' + nv_n)})).nv_join(nv_flag))}),nv_formatDiscount:(function (nv_discount){nv_discount = +nv_discount / 10;if (nv_discount % 1 === 0){return(nv_discount)} else {return(Number)(nv_discount.nv_toFixed(2))}}),nv_clacCloseBtnOffset:(function (nv_couponLength,nv_recallStyle){if (nv_recallStyle === 'v2'){var nv_btnOffsetHeight = -90;var nv_btnOffsetWidth = 534;return('top: ' + nv_btnOffsetHeight + 'rpx;' + 'left: ' + nv_btnOffsetWidth + 'rpx')};var nv_btnOffsetStyle = 96;if (nv_couponLength >= 3){nv_btnOffsetStyle = -112} else if (nv_couponLength === 2){nv_btnOffsetStyle = 0} else if (nv_couponLength === 1){nv_btnOffsetStyle = 72};return('top: ' + nv_btnOffsetStyle + 'rpx')}),nv_clacPopStyle:(function (nv_couponLength){var nv_height = 760;if (nv_couponLength >= 3){nv_height = 920} else if (nv_couponLength === 2){nv_height = 700} else if (nv_couponLength === 1){nv_height = 540};return('max-height: ' + nv_height + 'rpx')}),nv_clacPaddingStyle:(function (nv_couponLength){if (nv_couponLength === 1){return('padding-bottom: 152rpx')} else if (nv_couponLength <= 3){return('padding-bottom: 168rpx')} else {return('padding-bottom: 30rpx')}}),nv_formatMoney:(function (nv_moneyUnFormat,nv_digit){var nv_numMoney = +nv_moneyUnFormat / 100;if (nv_numMoney % 1 === 0){return(nv_numMoney)} else {return(Number)(nv_numMoney.nv_toFixed(nv_digit || 2))}}),});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c501.wxml']={};
f_['./asyncPackages/standardLanding/c501.wxml']['util'] =f_['./asyncPackages/standardLanding/9900.wxs'] || nv_require("p_./asyncPackages/standardLanding/9900.wxs");
f_['./asyncPackages/standardLanding/c501.wxml']['util']();

f_['./asyncPackages/standardLanding/c50e.wxs'] = nv_require("p_./asyncPackages/standardLanding/c50e.wxs");
function np_19(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");nv_i = nv_n.nv_slice(0,nv_t).nv_join("");return(nv_i)};return(nv_e)};var nv_e = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");if (nv_t >= 0){nv_i = nv_n.nv_slice(nv_t + 1).nv_join("");return(nv_i)}};return("")};nv_module.nv_exports = ({"nv_getPreTitle":nv_r,"nv_getAfterTitle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c5aa.wxs'] = nv_require("p_./asyncPackages/standardLanding/c5aa.wxs");
function np_20(){var nv_module={nv_exports:{}};var nv_t = ({"nv_sku":({"nv_card":"width: 528rpx;height: 180rpx;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 180rpx;height: 180rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 180rpx;width: 330rpx;margin-left: 18rpx;","nv_info_top":({"nv_style":"width: 100%;height: 80rpx;justify-content: flex-start","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;justify-content: flex-start;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_t.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c670.wxml']={};
f_['./asyncPackages/standardLanding/c670.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/c670.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['tools']();
f_['./asyncPackages/standardLanding/c670.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['cdn']();
f_['./asyncPackages/standardLanding/c670.wxml']['styles'] =f_['./asyncPackages/standardLanding/901f.wxs'] || nv_require("p_./asyncPackages/standardLanding/901f.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['styles']();

f_['./asyncPackages/standardLanding/c82d.wxml']={};
f_['./asyncPackages/standardLanding/c82d.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c82d.wxml']['tools']();

f_['./asyncPackages/standardLanding/c89f.wxml']={};
f_['./asyncPackages/standardLanding/c89f.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c89f.wxml']['tools']();
f_['./asyncPackages/standardLanding/c89f.wxml']['seperation'] =f_['./asyncPackages/standardLanding/2139.wxs'] || nv_require("p_./asyncPackages/standardLanding/2139.wxs");
f_['./asyncPackages/standardLanding/c89f.wxml']['seperation']();

f_['./asyncPackages/standardLanding/d018.wxml']={};
f_['./asyncPackages/standardLanding/d018.wxml']['utils'] =f_['./asyncPackages/standardLanding/bdc1.wxs'] || nv_require("p_./asyncPackages/standardLanding/bdc1.wxs");
f_['./asyncPackages/standardLanding/d018.wxml']['utils']();

f_['./asyncPackages/standardLanding/d457.wxs'] = nv_require("p_./asyncPackages/standardLanding/d457.wxs");
function np_21(){var nv_module={nv_exports:{}};var nv_t = 0;var nv_o = -500;var nv_r = function nv_r(nv_a,nv_n){var nv_i = "top: " + nv_t + "rpx;transition: top 300ms ease-in";var nv_e = "top: " + nv_o + "rpx;transition: top 300ms ease-out";var nv_v = "bottom: " + nv_t + "rpx;transition: bottom 300ms ease-in";var nv_p = "bottom: " + nv_o + "rpx;transition: bottom 300ms ease-out";return(nv_a ? nv_n == "top" ? nv_i:nv_v:nv_n == "top" ? nv_e:nv_p)};var nv_a = function nv_t(nv_o,nv_r,nv_a,nv_n,nv_i,nv_e){var nv_v = nv_e || ({});var nv_p = nv_n;var nv_s = 98;var nv_m = 18;var nv_u = 9;if (nv_o === "bottom"){var nv_f = nv_v.nv_bottom || 0;nv_p = nv_f || nv_m;if (!nv_r){nv_p = nv_p + nv_i} else if (nv_a){nv_p = nv_p + nv_s}} else if (nv_o === "top"){var nv_b = (nv_v.nv_top || 0) + nv_u;nv_p += nv_b};return(nv_p)};var nv_n = function nv_t(nv_r){return(nv_r + ": " + nv_o + "rpx")};nv_module.nv_exports = ({"nv_animationHandle":nv_r,"nv_getTopOrBottomHeight":nv_a,"nv_animationInit":nv_n,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/ddc9.wxs'] = nv_require("p_./asyncPackages/standardLanding/ddc9.wxs");
function np_22(){var nv_module={nv_exports:{}};var nv_e = ({"nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 100%;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_t = function nv_t(){return(nv_e.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e023.wxml']={};
f_['./asyncPackages/standardLanding/e023.wxml']['tools'] =f_['./asyncPackages/standardLanding/e023.wxs'] || nv_require("p_./asyncPackages/standardLanding/e023.wxs");
f_['./asyncPackages/standardLanding/e023.wxml']['tools']();

f_['./asyncPackages/standardLanding/e023.wxs'] = nv_require("p_./asyncPackages/standardLanding/e023.wxs");
function np_23(){var nv_module={nv_exports:{}};function nv_t(nv_t){var nv_e = nv_getDate(nv_t);var nv_r = nv_e.nv_getFullYear();var nv_a = nv_e.nv_getMonth() + 1;nv_a = nv_a < 10 ? "0" + nv_a:nv_a;var nv_n = nv_e.nv_getDate();nv_n = nv_n < 10 ? "0" + nv_n:nv_n;return(nv_r + "." + nv_a + "." + nv_n)};nv_module.nv_exports = ({"nv_timeTransition":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e0dc.wxs'] = nv_require("p_./asyncPackages/standardLanding/e0dc.wxs");
function np_24(){var nv_module={nv_exports:{}};var nv_e = ({"nv_popContainer":"margin-top:-658rpx;width: 528rpx;height: 492rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;margin-bottom: 12rpx;border-radius: 0 0 12rpx 12rpx;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 168rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;margin-right: 3rpx;",}),}),}),});var nv_t = function nv_t(){return(nv_e.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e293.wxs'] = nv_require("p_./asyncPackages/standardLanding/e293.wxs");
function np_25(){var nv_module={nv_exports:{}};var nv_e = function nv_e(nv_r){if (!nv_r)return("");;if (nv_r && ["¥","￥"].nv_indexOf(nv_r[(0)]) > -1){return(nv_r.nv_slice(1))} else {return(nv_r)}};var nv_r = function nv_e(nv_r){if (!nv_r)return("");;var nv_n = nv_r.nv_indexOf(".");if (nv_n > 0){return(nv_r.nv_slice(1,nv_n))};return(nv_r.nv_slice(1))};var nv_n = function nv_e(nv_r){if (!nv_r)return("");;var nv_n = nv_r.nv_indexOf(".");if (nv_n > 0){return(nv_r.nv_slice(nv_n))};return("")};var nv_t = function nv_e(nv_r){return(nv_r || ({"nv_text":[""],}))};var nv_i = function nv_e(nv_r){if (nv_r && nv_r.nv_replace){return(nv_r.nv_replace("¥",""))};return("")};var nv_u = function nv_e(nv_r,nv_n,nv_t){nv_r = nv_r || [];nv_t = nv_t || "type";var nv_i = nv_r.nv_filter(((function (nv_e){return(nv_e[((nt_1=(nv_t),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] === nv_n)})));return(nv_i[(0)])};var nv_l = function nv_e(nv_r,nv_n){return((nv_r || []).nv_some(((function (nv_e){return(nv_e === nv_n)}))))};var nv_o = function nv_e(nv_r){if (!nv_r)nv_r = "large";;var nv_n = ({"nv_mini":({"nv_width":"216rpx","nv_height":"290rpx",}),"nv_small":({"nv_width":"226rpx","nv_height":"290rpx",}),"nv_large":({"nv_width":"344rpx","nv_height":"517rpx",}),});return(nv_n[((nt_3=(nv_r || "large"),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))])};var nv_c = function nv_e(nv_r){var nv_n = +nv_r / 100;if (nv_n % 1 === 0){return(nv_n)} else {return(Number)(nv_n.nv_toFixed(2))}};var nv_a = function nv_e(nv_r){if (!nv_r)return("0.00");;var nv_n = Math.nv_round(nv_parseFloat(nv_r) * 100) / 100;var nv_t = nv_n.nv_toString().nv_split(".");if (nv_t.nv_length === 1){nv_n = nv_n.nv_toString() + ".00";return(nv_n)} else {if (nv_t[(1)].nv_length < 2){nv_n = nv_n.nv_toString() + "0"};return(nv_n)}};var nv_f = function nv_e(nv_r){return(nv_a(nv_c(nv_r)))};var nv_s = function nv_e(nv_r){if (nv_r - 10 < 0){return("cart-num-1")} else if (nv_r >= 10 && nv_r < 100){return("cart-num-2")} else if (nv_r >= 100 && nv_r < 1000){return("cart-num-3")} else {return("cart-num-more")}};var nv_g = function nv_e(nv_r){return(nv_r.nv_toString().nv_length)};var nv_m = function nv_e(nv_r,nv_n){if (nv_n)return(nv_r + ":" + nv_n + ";");;return("")};var nv_v = function nv_e(nv_r,nv_n){if (nv_n !== undefined && nv_n !== null){return(nv_r && (nv_r.nv_goodsElements && nv_r.nv_goodsElements.nv_priceColumnTags && nv_r.nv_goodsElements.nv_priceColumnTags.nv_length && nv_r.nv_goodsElements.nv_priceColumnTags[(0)].nv_text || nv_r.nv_newSellPrice && nv_r.nv_newSellPrice.nv_text || nv_r.nv_sellPrice))} else {return(nv_r.nv_newSellPrice && nv_r.nv_newSellPrice.nv_text || nv_r.nv_sellPrice)}};nv_module.nv_exports = ({"nv_slice":nv_e,"nv_sliceInteger":nv_r,"nv_sliceDecimal":nv_n,"nv_find":nv_u,"nv_cookbookItemSize":nv_o,"nv_formatMoney":nv_c,"nv_getTwoDecimal":nv_a,"nv_fen2yuan":nv_f,"nv_getCartClass":nv_s,"nv_getLength":nv_g,"nv_getPriceText":nv_t,"nv_removePriceTextSymbol":nv_i,"nv_style":nv_m,"nv_inclueds":nv_l,"nv_getPrice":nv_v,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e2f8.wxml']={};
f_['./asyncPackages/standardLanding/e2f8.wxml']['mod'] =f_['./asyncPackages/standardLanding/61e8.wxs'] || nv_require("p_./asyncPackages/standardLanding/61e8.wxs");
f_['./asyncPackages/standardLanding/e2f8.wxml']['mod']();

f_['./asyncPackages/standardLanding/e789.wxml']={};
f_['./asyncPackages/standardLanding/e789.wxml']['tool'] =f_['./asyncPackages/standardLanding/c5aa.wxs'] || nv_require("p_./asyncPackages/standardLanding/c5aa.wxs");
f_['./asyncPackages/standardLanding/e789.wxml']['tool']();

f_['./asyncPackages/standardLanding/f7b8.wxml']={};
f_['./asyncPackages/standardLanding/f7b8.wxml']['tool'] =f_['./asyncPackages/standardLanding/f7b8.wxs'] || nv_require("p_./asyncPackages/standardLanding/f7b8.wxs");
f_['./asyncPackages/standardLanding/f7b8.wxml']['tool']();

f_['./asyncPackages/standardLanding/f7b8.wxs'] = nv_require("p_./asyncPackages/standardLanding/f7b8.wxs");
function np_26(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_a){var nv_e = 640 / 750;var nv_v = 640 / 848;var nv_t = nv_a * nv_e;var nv_i = nv_t / nv_v;var nv_h = "width: " + nv_t + "px; height:" + nv_i + "px;";return(nv_h)};nv_module.nv_exports = ({"nv_matchDeviceSize":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/f8fd.wxs'] = nv_require("p_./asyncPackages/standardLanding/f8fd.wxs");
function np_27(){var nv_module={nv_exports:{}};var nv_t = ({"nv_popContainer":"margin-top:-560rpx;position: relative;width: 528rpx;height: 385rpx;padding: 12rpx;display: flex;flex-direction: column;justify-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 528rpx;height: 180rpx;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 180rpx;height: 180rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 180rpx;width: 330rpx;margin-left: 18rpx;","nv_info_top":({"nv_style":"width: 100%;height: 80rpx;justify-content: flex-start","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;justify-content: flex-start;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = ({"nv_popContainer":"margin-top:-412rpx;width: 528rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 100%;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_i = ({"nv_popContainer":"margin-top:-862rpx;width: 552rpx;height: 716rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;","nv_sku":({"nv_card":"width: 270rpx;height: 352rpx;flex-direction: column;align-items: center;justify-content: center;border-radius: 18rpx;","nv_img":({"nv_style":"width: 246rpx;height: 246rpx;border-radius: 18rpx;",}),"nv_info":({"nv_style":"height: 80rpx;width: 270rpx;padding: 6rpx 12rpx 8rpx 12rpx;","nv_info_top":({"nv_style":"width: 100%;margin-bottom: -4rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 26rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 36rpx;letter-spacing: 0;","nv_price_unit":"font-size: 24rpx;letter-spacing: 0;",}),}),}),});var nv_r = ({"nv_popContainer":"margin-top:-542rpx;","nv_sku":({"nv_card":"align-items: center;justify-content: center;width: 262rpx;height: 398rpx;transition: all 0.7s linear 0s;flex-direction: column;position: relative;","nv_img":({"nv_style":"width: 238rpx;height: 238rpx;",}),"nv_info":({"nv_style":"height: 133rpx;width: 238rpx;padding: 4rpx 12rpx 12rpx 12rpx;","nv_info_top":({"nv_style":"","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;display: -webkit-box; overflow: hidden;-webkit-line-clamp: 2;-webkit-box-orient: vertical;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_n = ({"nv_popContainer":"margin-top:-658rpx;width: 528rpx;height: 492rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;margin-bottom: 12rpx;border-radius: 0 0 12rpx 12rpx;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 168rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;margin-right: 3rpx;",}),}),}),});nv_module.nv_exports = ({"nv_TWO":nv_t,"nv_THREE":nv_e,"nv_FOUR":nv_i,"nv_ANIMATION":nv_r,"nv_SIX":nv_n,});return nv_module.nv_exports;}

var x=['./asyncPackages/standardLanding/027c.wxml','./asyncPackages/standardLanding/0e8d.wxml','./7fa4.wxml','./asyncPackages/standardLanding/15b4.wxml','./asyncPackages/standardLanding/173c.wxml','./asyncPackages/standardLanding/1c93.wxml','./asyncPackages/standardLanding/25cf.wxml','./15b4.wxml','./1c93.wxml','./59e9.wxml','./597c.wxml','./027c.wxml','./asyncPackages/standardLanding/544b.wxml','./asyncPackages/standardLanding/597c.wxml','./asyncPackages/standardLanding/59e9.wxml','./asyncPackages/standardLanding/6497.wxml','./544b.wxml','./a7a9.wxml','./f993.wxml','./asyncPackages/standardLanding/7461.wxml','./asyncPackages/standardLanding/7fa4.wxml','./asyncPackages/standardLanding/8fea.wxml','./asyncPackages/standardLanding/9b0f.wxml','./asyncPackages/standardLanding/a7a9.wxml','./asyncPackages/standardLanding/aa0d.wxml','./9b0f.wxml','./asyncPackages/standardLanding/d3a8.wxml','./asyncPackages/standardLanding/ef63.wxml','./asyncPackages/standardLanding/f993.wxml'];d_[x[0]]={}
d_[x[0]]["bottomStickersRow"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':bottomStickersRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/027c.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'aebi',['class',2,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var cF=_mz(z,'aebi',['class',10,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(fE,cF)
var hG=_n('view')
_rz(z,hG,'class',14,e,s,gg)
var oH=_oz(z,15,e,s,gg)
_(hG,oH)
_(fE,hG)
var cI=_n('view')
_rz(z,cI,'class',16,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',17,e,s,gg)
var lK=_oz(z,18,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('view')
_rz(z,aL,'class',19,e,s,gg)
var tM=_oz(z,20,e,s,gg)
_(aL,tM)
_(cI,aL)
_(fE,cI)
_(xC,fE)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["sudoku"]=function(e,s,r,gg){
var z=gz$gwx43_2()
var b=x[1]+':sudoku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/0e8d.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,2,e,s,gg)
var oD=_gd(x[1],xC,e_,d_)
if(oD){
var fE=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[1],1,103)
var cF=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oH=_v()
_(cF,oH)
var cI=_oz(z,6,e,s,gg)
var oJ=_gd(x[1],cI,e_,d_)
if(oJ){
var lK=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[1],1,273)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
var aL=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'view',['class',12,'style',1],[],oP,bO,gg)
var cT=_v()
_(fS,cT)
var hU=_oz(z,15,oP,bO,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,14,oP,bO,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],1,664)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,10,eN,e,s,gg,tM,'item','index','index')
_(hG,aL)
}
hG.wxXCkey=1
_(r,cF)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["prizeItem"]=function(e,s,r,gg){
var z=gz$gwx43_2()
var b=x[1]+':prizeItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/0e8d.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,20,fE,oD,gg)
var oJ=_gd(x[1],cI,e_,d_)
if(oJ){
var lK=_1z(z,19,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[1],1,825)
return cF
}
oB.wxXCkey=2
_2z(z,17,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx43_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
d_[x[3]]["baseImage"]=function(e,s,r,gg){
var z=gz$gwx43_3()
var b=x[3]+':baseImage'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/15b4.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'aebi',['bindload',1,'class',1,'isBlockImg',2,'lazyLoad',3,'src',4,'style',5,'styleStr',6,'webpConf',7],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx43_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["dropItem"]=function(e,s,r,gg){
var z=gz$gwx43_4()
var b=x[4]+':dropItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/173c.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_oz(z,8,e,s,gg)
_(oJ,lK)
_(cF,oJ)
}
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
var aL=_n('view')
var tM=_n('view')
_rz(z,tM,'class',10,e,s,gg)
var eN=_oz(z,11,e,s,gg)
_(tM,eN)
_(aL,tM)
var bO=_n('view')
_rz(z,bO,'class',12,e,s,gg)
var oP=_oz(z,13,e,s,gg)
_(bO,oP)
_(aL,bO)
_(hG,aL)
}
var oH=_v()
_(fE,oH)
if(_oz(z,14,e,s,gg)){oH.wxVkey=1
var xQ=_n('view')
var oR=_n('view')
_rz(z,oR,'class',15,e,s,gg)
var fS=_oz(z,16,e,s,gg)
_(oR,fS)
_(xQ,oR)
var cT=_n('view')
_rz(z,cT,'class',17,e,s,gg)
var hU=_oz(z,18,e,s,gg)
_(cT,hU)
_(xQ,cT)
_(oH,xQ)
}
var cI=_v()
_(fE,cI)
if(_oz(z,19,e,s,gg)){cI.wxVkey=1
var oV=_n('view')
var oX=_n('view')
_rz(z,oX,'class',20,e,s,gg)
var lY=_oz(z,21,e,s,gg)
_(oX,lY)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,22,e,s,gg)){cW.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',23,e,s,gg)
var t1=_oz(z,24,e,s,gg)
_(aZ,t1)
_(cW,aZ)
}
cW.wxXCkey=1
_(cI,oV)
}
var e2=_n('view')
_rz(z,e2,'class',25,e,s,gg)
var b3=_oz(z,26,e,s,gg)
_(e2,b3)
_(fE,e2)
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,fE)
var o4=_n('view')
_rz(z,o4,'class',27,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',28,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,29,e,s,gg)){o6.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',30,e,s,gg)
var c8=_oz(z,31,e,s,gg)
_(f7,c8)
_(o6,f7)
}
var h9=_oz(z,32,e,s,gg)
_(x5,h9)
o6.wxXCkey=1
_(o4,x5)
var o0=_n('view')
_rz(z,o0,'class',33,e,s,gg)
var cAB=_oz(z,34,e,s,gg)
_(o0,cAB)
_(o4,o0)
_(xC,o4)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx43_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["skuTitleCol3"]=function(e,s,r,gg){
var z=gz$gwx43_5()
var b=x[5]+':skuTitleCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/1c93.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,8,hG,cF,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',9,hG,cF,gg)
var aL=_mz(z,'aebi',['class',10,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],hG,cF,gg)
_(lK,aL)
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return oH
}
oD.wxXCkey=4
_2z(z,6,fE,e,s,gg,oD,'titleIcon','titleIconIndex','*this')
}
var tM=_oz(z,16,e,s,gg)
_(oB,tM)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx43_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_6()
var b=x[6]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/25cf.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[6],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[6],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[6],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[6],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[6],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[6],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,22,e,s,gg)
var oX=_gd(x[6],cW,e_,d_)
if(oX){
var lY=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[6],1,1084)
}
hU.wxXCkey=1
_(fS,cT)
var aZ=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,27,e,s,gg)
var o4=_gd(x[6],b3,e_,d_)
if(o4){
var x5=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[6],1,1313)
}
t1.wxXCkey=1
_(fS,aZ)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx43_6()
var oH=e_[x[6]].i
_ai(oH,x[7],e_,x[6],1,1)
_ai(oH,x[8],e_,x[6],1,28)
_ai(oH,x[9],e_,x[6],1,55)
_ai(oH,x[10],e_,x[6],1,82)
_ai(oH,x[11],e_,x[6],1,109)
oH.pop()
oH.pop()
oH.pop()
oH.pop()
oH.pop()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[12]]={}
d_[x[12]]["skuTitleRow"]=function(e,s,r,gg){
var z=gz$gwx43_7()
var b=x[12]+':skuTitleRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/544b.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,8,oH,hG,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',9,oH,hG,gg)
var tM=_mz(z,'aebi',['class',10,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],oH,hG,gg)
_(aL,tM)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,6,cF,e,s,gg,fE,'titleIcon','titleIconIndex','*this')
}
var oD=_v()
_(oB,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
var eN=_n('text')
_rz(z,eN,'class',17,e,s,gg)
var bO=_oz(z,18,e,s,gg)
_(eN,bO)
_(oD,eN)
var oP=_oz(z,19,e,s,gg)
_(oD,oP)
var xQ=_n('text')
_rz(z,xQ,'class',20,e,s,gg)
var oR=_oz(z,21,e,s,gg)
_(xQ,oR)
_(oD,xQ)
}
var fS=_oz(z,22,e,s,gg)
_(oB,fS)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx43_7()
return r
}
e_[x[12]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["floatTagsRow"]=function(e,s,r,gg){
var z=gz$gwx43_8()
var b=x[13]+':floatTagsRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/597c.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fE=_mz(z,'aebi',['class',3,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
var cI=_n('text')
_rz(z,cI,'class',10,e,s,gg)
var oJ=_oz(z,11,e,s,gg)
_(cI,oJ)
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
var lK=_n('text')
var aL=_oz(z,13,e,s,gg)
_(lK,aL)
_(oH,lK)
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',15,e,s,gg)
var eN=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var bO=_oz(z,18,e,s,gg)
_(eN,bO)
_(tM,eN)
_(oD,tM)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx43_8()
return r
}
e_[x[13]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["sellPriceCol3"]=function(e,s,r,gg){
var z=gz$gwx43_9()
var b=x[14]+':sellPriceCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/59e9.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oD=_oz(z,5,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_oz(z,6,e,s,gg)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx43_9()
return r
}
e_[x[14]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_10()
var b=x[15]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/6497.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[15],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[15],1,413)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[15],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[15],1,669)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[15],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[15],1,778)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var cW=_v()
_(hU,cW)
var oX=_oz(z,22,e,s,gg)
var lY=_gd(x[15],oX,e_,d_)
if(lY){
var aZ=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[15],1,1111)
}
var oV=_v()
_(cT,oV)
if(_oz(z,23,e,s,gg)){oV.wxVkey=1
var t1=_v()
_(oV,t1)
var e2=_oz(z,25,e,s,gg)
var b3=_gd(x[15],e2,e_,d_)
if(b3){
var o4=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[15],1,1263)
}
hU.wxXCkey=1
oV.wxXCkey=1
_(fS,cT)
var x5=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,28,e,s,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
var c8=_oz(z,30,e,s,gg)
var h9=_gd(x[15],c8,e_,d_)
if(h9){
var o0=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[15],1,1537)
}
o6.wxXCkey=1
_(fS,x5)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx43_10()
var tM=e_[x[15]].i
_ai(tM,x[7],e_,x[15],1,1)
_ai(tM,x[8],e_,x[15],1,28)
_ai(tM,x[16],e_,x[15],1,55)
_ai(tM,x[17],e_,x[15],1,82)
_ai(tM,x[10],e_,x[15],1,109)
_ai(tM,x[18],e_,x[15],1,136)
tM.pop()
tM.pop()
tM.pop()
tM.pop()
tM.pop()
tM.pop()
return r
}
e_[x[15]]={f:m9,j:[],i:[],ti:[x[7],x[8],x[16],x[17],x[10],x[18]],ic:[]}
d_[x[19]]={}
d_[x[19]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_11()
var b=x[19]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7461.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[19],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[19],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[19],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[19],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[19],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[19],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,22,e,s,gg)
var oX=_gd(x[19],cW,e_,d_)
if(oX){
var lY=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[19],1,1084)
}
hU.wxXCkey=1
_(fS,cT)
var aZ=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,27,e,s,gg)
var o4=_gd(x[19],b3,e_,d_)
if(o4){
var x5=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[19],1,1313)
}
t1.wxXCkey=1
_(fS,aZ)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx43_11()
var bO=e_[x[19]].i
_ai(bO,x[7],e_,x[19],1,1)
_ai(bO,x[8],e_,x[19],1,28)
_ai(bO,x[9],e_,x[19],1,55)
_ai(bO,x[10],e_,x[19],1,82)
_ai(bO,x[11],e_,x[19],1,109)
bO.pop()
bO.pop()
bO.pop()
bO.pop()
bO.pop()
return r
}
e_[x[19]]={f:m10,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[20]]={}
d_[x[20]]["img"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':img'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'aebi',['bindload',2,'bindtap',1,'class',2,'customPlaceholder',3,'data-Opt',4,'isBlockImg',5,'pbgColor',6,'src',7,'style',8,'webpConf',9],[],e,s,gg)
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
d_[x[20]]["text"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':text'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',13,'class',1,'data-Opt',2,'style',3],[],e,s,gg)
var xC=_oz(z,17,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[20]]["view"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':view'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',19,'class',1,'style',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,22,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,26,hG,cF,gg)
var aL=_gd(x[20],lK,e_,d_)
if(aL){
var tM=_1z(z,25,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[20],1,1332)
return oH
}
oD.wxXCkey=2
_2z(z,23,fE,e,s,gg,oD,'item','index','index')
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
d_[x[20]]["countDown"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':countDown'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var xC=_oz(z,30,e,s,gg)
_(oB,xC)
var oD=_mz(z,'ejff',['backGroudColor',31,'customerClassDot',1,'customerClassNum',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(oB,oD)
var fE=_oz(z,38,e,s,gg)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx43_12()
return r
}
e_[x[20]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_13()
var b=x[21]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/8fea.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[21],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[21],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[21],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[21],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[21],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[21],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,22,e,s,gg)
var oX=_gd(x[21],cW,e_,d_)
if(oX){
var lY=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[21],1,1084)
}
hU.wxXCkey=1
_(fS,cT)
var aZ=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,27,e,s,gg)
var o4=_gd(x[21],b3,e_,d_)
if(o4){
var x5=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[21],1,1313)
}
t1.wxXCkey=1
_(fS,aZ)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx43_13()
var oR=e_[x[21]].i
_ai(oR,x[7],e_,x[21],1,1)
_ai(oR,x[8],e_,x[21],1,28)
_ai(oR,x[9],e_,x[21],1,55)
_ai(oR,x[10],e_,x[21],1,82)
_ai(oR,x[11],e_,x[21],1,109)
oR.pop()
oR.pop()
oR.pop()
oR.pop()
oR.pop()
return r
}
e_[x[21]]={f:m12,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[22]]={}
d_[x[22]]["skuTitleRow"]=function(e,s,r,gg){
var z=gz$gwx43_14()
var b=x[22]+':skuTitleRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9b0f.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,8,oH,hG,gg)){lK.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',9,oH,hG,gg)
var tM=_mz(z,'aebi',['class',10,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],oH,hG,gg)
_(aL,tM)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,6,cF,e,s,gg,fE,'titleIcon','titleIconIndex','*this')
}
var oD=_v()
_(oB,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
var eN=_n('text')
_rz(z,eN,'class',17,e,s,gg)
var bO=_oz(z,18,e,s,gg)
_(eN,bO)
_(oD,eN)
var oP=_oz(z,19,e,s,gg)
_(oD,oP)
var xQ=_n('text')
_rz(z,xQ,'class',20,e,s,gg)
var oR=_oz(z,21,e,s,gg)
_(xQ,oR)
_(oD,xQ)
}
var fS=_oz(z,22,e,s,gg)
_(oB,fS)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx43_14()
return r
}
e_[x[22]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
d_[x[23]]["sellPriceCol3"]=function(e,s,r,gg){
var z=gz$gwx43_15()
var b=x[23]+':sellPriceCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/a7a9.wxml"],"",1)
if(p_[b]){_wl(b,x[23]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oD=_oz(z,5,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_oz(z,6,e,s,gg)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx43_15()
return r
}
e_[x[23]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_16()
var b=x[24]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/aa0d.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[24],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[24],1,413)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[24],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[24],1,669)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[24],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[24],1,778)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,22,e,s,gg)
var oX=_gd(x[24],cW,e_,d_)
if(oX){
var lY=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[24],1,1111)
}
hU.wxXCkey=1
_(fS,cT)
var aZ=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,27,e,s,gg)
var o4=_gd(x[24],b3,e_,d_)
if(o4){
var x5=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[24],1,1376)
}
t1.wxXCkey=1
_(fS,aZ)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx43_16()
var oV=e_[x[24]].i
_ai(oV,x[7],e_,x[24],1,1)
_ai(oV,x[8],e_,x[24],1,28)
_ai(oV,x[25],e_,x[24],1,55)
_ai(oV,x[9],e_,x[24],1,82)
_ai(oV,x[10],e_,x[24],1,109)
_ai(oV,x[11],e_,x[24],1,136)
oV.pop()
oV.pop()
oV.pop()
oV.pop()
oV.pop()
oV.pop()
return r
}
e_[x[24]]={f:m15,j:[],i:[],ti:[x[7],x[8],x[25],x[9],x[10],x[11]],ic:[]}
d_[x[26]]={}
d_[x[26]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_17()
var b=x[26]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d3a8.wxml"],"",1)
if(p_[b]){_wl(b,x[26]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[26],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[26],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[26],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[26],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[26],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[26],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=_oz(z,22,e,s,gg)
var oX=_gd(x[26],cW,e_,d_)
if(oX){
var lY=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[26],1,1084)
}
hU.wxXCkey=1
_(fS,cT)
var aZ=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,25,e,s,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,27,e,s,gg)
var o4=_gd(x[26],b3,e_,d_)
if(o4){
var x5=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[26],1,1313)
}
t1.wxXCkey=1
_(fS,aZ)
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx43_17()
var oX=e_[x[26]].i
_ai(oX,x[7],e_,x[26],1,1)
_ai(oX,x[8],e_,x[26],1,28)
_ai(oX,x[9],e_,x[26],1,55)
_ai(oX,x[10],e_,x[26],1,82)
_ai(oX,x[11],e_,x[26],1,109)
oX.pop()
oX.pop()
oX.pop()
oX.pop()
oX.pop()
return r
}
e_[x[26]]={f:m16,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[27]]={}
d_[x[27]]["turnTable"]=function(e,s,r,gg){
var z=gz$gwx43_18()
var b=x[27]+':turnTable'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/ef63.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var xC=_v()
_(r,xC)
var oD=_oz(z,2,e,s,gg)
var fE=_gd(x[27],oD,e_,d_)
if(fE){
var cF=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[27],1,67)
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
var hG=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oH=_mz(z,'view',['class',6,'data-id',1,'style',2],[],e,s,gg)
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,10,e,s,gg)
var aL=_gd(x[27],lK,e_,d_)
if(aL){
var tM=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[27],1,476)
var cI=_v()
_(oH,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
var eN=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
var oV=_oz(z,16,oR,xQ,gg)
var cW=_gd(x[27],oV,e_,d_)
if(cW){
var oX=_1z(z,15,oR,xQ,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[27],1,726)
return fS
}
bO.wxXCkey=2
_2z(z,14,oP,e,s,gg,bO,'item','index','')
_(cI,eN)
}
cI.wxXCkey=1
_(hG,oH)
_(oB,hG)
}
var lY=_v()
_(r,lY)
var aZ=_oz(z,18,e,s,gg)
var t1=_gd(x[27],aZ,e_,d_)
if(t1){
var e2=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[27],1,823)
var b3=_v()
_(r,b3)
var o4=_oz(z,20,e,s,gg)
var x5=_gd(x[27],o4,e_,d_)
if(x5){
var o6=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[27],1,867)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[27]]["turnTablePrizeItem"]=function(e,s,r,gg){
var z=gz$gwx43_18()
var b=x[27]+':turnTablePrizeItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/ef63.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,26,cF,fE,gg)
var lK=_gd(x[27],oJ,e_,d_)
if(lK){
var aL=_1z(z,25,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[27],1,1052)
return hG
}
xC.wxXCkey=2
_2z(z,24,oD,e,s,gg,xC,'item','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx43_18()
var aZ=e_[x[27]].i
_ai(aZ,x[2],e_,x[27],1,1)
aZ.pop()
return r
}
e_[x[27]]={f:m17,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[28]]={}
d_[x[28]]["bottomStickersRow"]=function(e,s,r,gg){
var z=gz$gwx43_19()
var b=x[28]+':bottomStickersRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/f993.wxml"],"",1)
if(p_[b]){_wl(b,x[28]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'aebi',['class',2,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var cF=_mz(z,'aebi',['class',10,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(fE,cF)
var hG=_n('view')
_rz(z,hG,'class',14,e,s,gg)
var oH=_oz(z,15,e,s,gg)
_(hG,oH)
_(fE,hG)
var cI=_n('view')
_rz(z,cI,'class',16,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',17,e,s,gg)
var lK=_oz(z,18,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('view')
_rz(z,aL,'class',19,e,s,gg)
var tM=_oz(z,20,e,s,gg)
_(aL,tM)
_(cI,aL)
_(fE,cI)
_(xC,fE)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx43_19()
return r
}
e_[x[28]]={f:m18,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/027c.wxml'] = [$gwx43, './asyncPackages/standardLanding/027c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/027c.wxml'] = $gwx43( './asyncPackages/standardLanding/027c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0e8d.wxml'] = [$gwx43, './asyncPackages/standardLanding/0e8d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0e8d.wxml'] = $gwx43( './asyncPackages/standardLanding/0e8d.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/15b4.wxml'] = [$gwx43, './asyncPackages/standardLanding/15b4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/15b4.wxml'] = $gwx43( './asyncPackages/standardLanding/15b4.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/173c.wxml'] = [$gwx43, './asyncPackages/standardLanding/173c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/173c.wxml'] = $gwx43( './asyncPackages/standardLanding/173c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/1c93.wxml'] = [$gwx43, './asyncPackages/standardLanding/1c93.wxml'];else __wxAppCode__['asyncPackages/standardLanding/1c93.wxml'] = $gwx43( './asyncPackages/standardLanding/1c93.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/25cf.wxml'] = [$gwx43, './asyncPackages/standardLanding/25cf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/25cf.wxml'] = $gwx43( './asyncPackages/standardLanding/25cf.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/544b.wxml'] = [$gwx43, './asyncPackages/standardLanding/544b.wxml'];else __wxAppCode__['asyncPackages/standardLanding/544b.wxml'] = $gwx43( './asyncPackages/standardLanding/544b.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/597c.wxml'] = [$gwx43, './asyncPackages/standardLanding/597c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/597c.wxml'] = $gwx43( './asyncPackages/standardLanding/597c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/59e9.wxml'] = [$gwx43, './asyncPackages/standardLanding/59e9.wxml'];else __wxAppCode__['asyncPackages/standardLanding/59e9.wxml'] = $gwx43( './asyncPackages/standardLanding/59e9.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/6497.wxml'] = [$gwx43, './asyncPackages/standardLanding/6497.wxml'];else __wxAppCode__['asyncPackages/standardLanding/6497.wxml'] = $gwx43( './asyncPackages/standardLanding/6497.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/7461.wxml'] = [$gwx43, './asyncPackages/standardLanding/7461.wxml'];else __wxAppCode__['asyncPackages/standardLanding/7461.wxml'] = $gwx43( './asyncPackages/standardLanding/7461.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/7fa4.wxml'] = [$gwx43, './asyncPackages/standardLanding/7fa4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/7fa4.wxml'] = $gwx43( './asyncPackages/standardLanding/7fa4.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8fea.wxml'] = [$gwx43, './asyncPackages/standardLanding/8fea.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8fea.wxml'] = $gwx43( './asyncPackages/standardLanding/8fea.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9b0f.wxml'] = [$gwx43, './asyncPackages/standardLanding/9b0f.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9b0f.wxml'] = $gwx43( './asyncPackages/standardLanding/9b0f.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a7a9.wxml'] = [$gwx43, './asyncPackages/standardLanding/a7a9.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a7a9.wxml'] = $gwx43( './asyncPackages/standardLanding/a7a9.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/aa0d.wxml'] = [$gwx43, './asyncPackages/standardLanding/aa0d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/aa0d.wxml'] = $gwx43( './asyncPackages/standardLanding/aa0d.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d3a8.wxml'] = [$gwx43, './asyncPackages/standardLanding/d3a8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d3a8.wxml'] = $gwx43( './asyncPackages/standardLanding/d3a8.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/ef63.wxml'] = [$gwx43, './asyncPackages/standardLanding/ef63.wxml'];else __wxAppCode__['asyncPackages/standardLanding/ef63.wxml'] = $gwx43( './asyncPackages/standardLanding/ef63.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/f993.wxml'] = [$gwx43, './asyncPackages/standardLanding/f993.wxml'];else __wxAppCode__['asyncPackages/standardLanding/f993.wxml'] = $gwx43( './asyncPackages/standardLanding/f993.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/06f8.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/06f8.wxss']=[".",[1],"g-text-1{font-size:",[0,34],";line-height:",[0,48],"}\n.",[1],"g-text-2{font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"g-text-3{font-size:",[0,26],";line-height:",[0,38],"}\n.",[1],"g-text-4{font-size:",[0,24],";line-height:",[0,34],"}\n.",[1],"g-text-5{font-size:",[0,22],";line-height:",[0,30],"}\n.",[1],"g-text-40{font-size:",[0,40],";line-height:",[0,40],"}\n.",[1],"g-text-6{font-size:",[0,70],";line-height:",[0,70],"}\n.",[1],"g-text-7{font-size:",[0,20],";line-height:",[0,22],"}\n.",[1],"g-number-1{font-size:",[0,44],";line-height:",[0,62],"}\n.",[1],"g-number-2{font-size:",[0,34],";line-height:",[0,48],"}\n.",[1],"g-number-3{font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"g-number-4{font-size:",[0,26],";line-height:",[0,38],"}\n.",[1],"g-number-5{font-size:",[0,24],";line-height:",[0,34],"}\n.",[1],"g-font-normal{font-family:PingFangSC-Regular;font-weight:400}\n.",[1],"g-font-bold{font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"g-color-1{color:rgba(0,0,0,.9)}\n.",[1],"g-color-1.",[1],"g-color-dark{color:hsla(0,0%,100%,.9)}\n.",[1],"g-color-2{color:rgba(0,0,0,.7)}\n.",[1],"g-color-2.",[1],"g-color-dark{color:hsla(0,0%,100%,.7)}\n.",[1],"g-color-3{color:rgba(0,0,0,.5)}\n.",[1],"g-color-3.",[1],"g-color-dark{color:hsla(0,0%,100%,.5)}\n.",[1],"g-color-4{color:rgba(0,0,0,.35)}\n.",[1],"g-color-4.",[1],"g-color-dark{color:hsla(0,0%,100%,.35)}\n.",[1],"g-color-5{color:#f20000}\n.",[1],"g-color-6{color:#ff6000}\n.",[1],"g-color-7{color:#121924}\n.",[1],"gA .",[1],"g-color-7{color:rgba(0,0,0,.9)}\n.",[1],"g-price{color:#f20000;font-weight:700}\n.",[1],"g-price-unit{display:inline;font-size:70%;margin-right:",[0,4],"}\n.",[1],"g-price-small{color:rgba(0,0,0,.35);display:none;font-size:70%;font-weight:400;text-decoration:line-through}\n.",[1],"g-price-small-noline{text-decoration:none}\n.",[1],"g-price-w{font-size:",[0,70],";height:",[0,98],";line-height:",[0,98],"}\n.",[1],"g-price-1{font-size:",[0,44],";height:",[0,62],";line-height:",[0,62],"}\n.",[1],"g-price-1 .",[1],"g-price-small{font-size:",[0,26],"}\n.",[1],"g-price-1_1{font-size:",[0,40],";height:",[0,56],";line-height:",[0,56],"}\n.",[1],"g-price-1_1 .",[1],"g-price-small{font-size:",[0,26],"}\n.",[1],"g-price-2{font-size:",[0,34],";height:",[0,48],";line-height:",[0,48],"}\n.",[1],"g-price-2 .",[1],"g-price-small{font-size:",[0,26],"}\n.",[1],"g-price-3{font-size:",[0,30],";height:",[0,42],";line-height:",[0,42],"}\n.",[1],"g-price-3 .",[1],"g-price-small{font-size:",[0,24],"}\n.",[1],"g-price-4{font-size:",[0,26],";height:",[0,38],";line-height:",[0,38],"}\n.",[1],"g-price-5{font-size:",[0,24],";height:",[0,34],";line-height:",[0,34],"}\n.",[1],"g-price-vert .",[1],"g-price-small{display:block}\n.",[1],"g-price-vert.",[1],"g-price-1{padding-bottom:",[0,24],"}\n.",[1],"g-price-vert.",[1],"g-price-1 .",[1],"g-price-small{line-height:",[0,38],";margin-top:",[0,-16],"}\n.",[1],"g-price-vert.",[1],"g-price-2{padding-bottom:",[0,26],"}\n.",[1],"g-price-vert.",[1],"g-price-2 .",[1],"g-price-small{line-height:",[0,38],";margin-top:",[0,-14],"}\n.",[1],"g-price-vert.",[1],"g-price-3{padding-bottom:",[0,24],"}\n.",[1],"g-price-vert.",[1],"g-price-3 .",[1],"g-price-small{line-height:",[0,34],";margin-top:",[0,-12],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-1{height:",[0,44],";line-height:",[0,44],";padding-bottom:",[0,24],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-1 .",[1],"g-price-small{line-height:",[0,26],";margin-top:",[0,-4],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-2{height:",[0,34],";line-height:",[0,34],";padding-bottom:",[0,24],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-2 .",[1],"g-price-small{line-height:",[0,26],";margin-top:",[0,-4],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-3{height:",[0,24],";line-height:",[0,30],";padding-bottom:",[0,20],"}\n.",[1],"g-price-vert.",[1],"g-price-nopadding.",[1],"g-price-3 .",[1],"g-price-small{line-height:",[0,24],";margin-top:",[0,-4],"}\n.",[1],"g-price-hori .",[1],"g-price-small{display:inline;margin-left:",[0,4],"}\n.",[1],"v-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/0b4b.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/0b4b.wxss']=[".",[1],"gA{--c-ylg:linear-gradient(-45deg,#ffcf4d,#fee34d);--c-y10:#fffbe6;--c-y20:#fff4b8;--c-y40:#ffd900;--c-y50:#ffcf4d;--c-rlg:linear-gradient(-45deg,#ff2d19,#ff6619);--c-r10:#fff1f0;--c-r20:#ffc6c1;--c-r40:#ff2d19;--c-yolg:linear-gradient(-45deg,#f50,#ff9233);--c-yo10:#fff8f0;--c-yo20:#ffe2bc;--c-yo40:#f70;--c-blg:linear-gradient(-45deg,#0a77f5,#33a0ff);--c-b10:#f0f7ff;--c-b20:#bfdfff;--c-b40:#0a77f5;--c-glg:linear-gradient(-45deg,#00b300,#38d12a);--c-g10:#e6ffed;--c-g20:#acedbe;--c-g40:#00b300;--c-plg:linear-gradient(-45deg,#8f49f2,#a96bff);--c-p10:#f8f2ff;--c-p20:#e1ccff;--c-p40:#8f49f2;--c-br40:#9e2f00;--fc-b10:rgba(0,0,0,.24);--fc-b20:rgba(0,0,0,.5);--fc-b30:rgba(0,0,0,.6);--fc-b40:rgba(0,0,0,.8);--fc-b50:rgba(0,0,0,.9);--fc-b60:#999;--fc-w10:hsla(0,0%,100%,.24);--fc-w20:hsla(0,0%,100%,.4);--fc-w30:hsla(0,0%,100%,.6);--fc-w40:hsla(0,0%,100%,.8);--fc-w50:#fff;--bg-g10:#f8f9fa;--bg-g20:#f5f6f7;--bg-g30:#f3f4f5;--bg-b1:rgba(0,0,0,.06);--bg-b5:rgba(0,0,0,.1);--bg-b10:rgba(0,0,0,.7);--bg-w1:hsla(0,0%,100%,.24);--bg-w5:hsla(0,0%,100%,.4);--bg-w10:hsla(0,0%,100%,.6);--bg-w15:hsla(0,0%,100%,.8);--bg-w20:#fff;--fs20:",[0,20],";--fs22:",[0,22],";--fs24:",[0,24],";--fs28:",[0,28],";--fs32:",[0,32],";--fs36:",[0,36],";--fs40:",[0,40],";--br1:",[0,6],";--br2:",[0,8],";--br3:",[0,12],";--br4:",[0,16],";--br5:",[0,20],";--br6:",[0,24],";--br7:",[0,32],";--br8:",[0,36],";--br9:",[0,44],";--MTfin-number-Var:MTfin-number}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/23dc.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/23dc.wxss']=[".",[1],"mtyx-iconfont{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:MTYX-iconfont!important;line-height:normal}\n.",[1],"icon-zhibo:before{content:\x22\\e000\x22}\n.",[1],"icon-enter:before{content:\x22\\e001\x22}\n.",[1],"icon-bangdan:before{content:\x22\\e002\x22}\n.",[1],"icon-yikoujia:before{content:\x22\\e003\x22}\n.",[1],"icon-xinren:before{content:\x22\\e004\x22}\n.",[1],"icon-miaosha:before{content:\x22\\e005\x22}\n.",[1],"icon-wanrentuan:before{content:\x22\\e006\x22}\n.",[1],"icon-close:before{content:\x22\\e007\x22}\n.",[1],"icon-youjiantou:before{content:\x22\\e008\x22}\n.",[1],"icon-gouwuche:before{content:\x22\\e009\x22}\n.",[1],"icon-gouwuchejiahao:before{content:\x22\\e00a\x22}\n.",[1],"icon-jiahao:before{content:\x22\\e00b\x22}\n.",[1],"icon-jianhao:before{content:\x22\\e00c\x22}\n.",[1],"icon-maiguibipei:before{content:\x22\\e00d\x22}\n.",[1],"icon-quanchangmanfan:before{content:\x22\\e00e\x22}\n.",[1],"icon-dingyueqian:before{content:\x22\\e00f\x22}\n.",[1],"icon-dingyuehou:before{content:\x22\\e010\x22}\n.",[1],"icon-appzhuanxiang:before{content:\x22\\e011\x22}\n.",[1],"icon-dasnow:before{content:\x22\\e012\x22}\n.",[1],"icon-snow:before{content:\x22\\e013\x22}\n.",[1],"icon-doubledownarrow_n_search:before{content:\x22\\e014\x22}\n.",[1],"icon-yimaogou_n:before{content:\x22\\e015\x22}\n.",[1],"icon-shanchu_n:before{content:\x22\\e016\x22}\n.",[1],"icon-shousuo_n:before{content:\x22\\e017\x22}\n.",[1],"icon-zhankai_n:before{content:\x22\\e018\x22}\n.",[1],"icon-huitui_n:before{content:\x22\\e019\x22}\n.",[1],"icon-bianji:before{content:\x22\\e01a\x22}\n.",[1],"icon-biaoqianshuxian:before{content:\x22\\e01b\x22}\n.",[1],"icon-biaoqianjiantou_n:before{content:\x22\\e01c\x22}\n.",[1],"icon-yyjiantou:before{content:\x22\\e01d\x22}\n.",[1],"icon-chenggong1:before{content:\x22\\e01e\x22}\n.",[1],"icon-sanjiao:before{content:\x22\\e01f\x22}\n.",[1],"icon-gouwuche-l:before{content:\x22\\e020\x22}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/4d2f.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/4d2f.wxss']=[".",[1],"base-image{border-radius:",[0,18],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/67a8.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/67a8.wxss']=[".",[1],"float-tags-row-container{height:100%;position:absolute;width:100%}\n.",[1],"ratio-desc{align-items:center;color:hsla(0,0%,100%,.9);display:flex;flex-wrap:nowrap;font-weight:700;height:18%;justify-content:center;left:0;position:absolute;top:0;white-space:nowrap;width:100%}\n.",[1],"ratio-tag{margin-right:",[0,6],"}\n.",[1],"promotion-tag{align-items:center;display:flex;height:31%;justify-content:center;left:0;position:absolute;top:0;width:32%}\n.",[1],"promotion-tag-text{align-items:center;color:#fff;display:flex;flex-wrap:wrap;font-weight:700;height:60%;text-align:center;white-space:break-spaces}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/9a65.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/9a65.wxss']=[".",[1],"flex{display:flex}\n.",[1],"inline-flex{display:inline-flex}\n.",[1],"flex-col{flex-direction:column}\n.",[1],"flex-wrap{flex-wrap:wrap}\n.",[1],"justify-center{justify-content:center}\n.",[1],"justify-between{justify-content:space-between}\n.",[1],"justify-around{justify-content:space-around}\n.",[1],"justify-start{justify-content:start}\n.",[1],"justify-flex-start{justify-content:flex-start}\n.",[1],"justify-evenly{justify-content:space-between}\n.",[1],"justify-evenly:after,.",[1],"justify-evenly:before{content:\x22\x22;display:block}\n.",[1],"items-center{align-items:center}\n.",[1],"items-baseline{align-items:baseline}\n.",[1],"items-start{align-items:flex-start}\n.",[1],"items-end{align-items:flex-end}\n.",[1],"content-between{align-content:space-between}\n.",[1],"content-around{align-content:space-around}\n.",[1],"content-evenly{align-content:space-evenly}\n.",[1],"flex-center{align-items:center;display:flex;justify-content:center}\n.",[1],"flex-1{flex:1 1 0%}\n.",[1],"flex-none{flex:none}\n.",[1],"box-border{box-sizing:border-box}\n.",[1],"box-content{box-sizing:initial}\n.",[1],"w-100p,.",[1],"w-full{width:100%}\n.",[1],"h-100p,.",[1],"h-full{height:100%}\n.",[1],"h-fit{height:fit-content}\n.",[1],"min-h-screen{min-height:100vh}\n.",[1],"mb-0{margin-bottom:",[0,0],"}\n.",[1],"mr-2{margin-right:",[0,2],"}\n.",[1],"mb-2{margin-bottom:",[0,2],"}\n.",[1],"mr-4{margin-right:",[0,4],"}\n.",[1],"mt-6{margin-top:",[0,6],"}\n.",[1],"mr-6{margin-right:",[0,6],"}\n.",[1],"mb-6{margin-bottom:",[0,6],"}\n.",[1],"ml-6{margin-left:",[0,6],"}\n.",[1],"mt-12{margin-top:",[0,12],"}\n.",[1],"mr-12{margin-right:",[0,12],"}\n.",[1],"ml-14{margin-left:",[0,14],"}\n.",[1],"ml-16{margin-left:",[0,16],"}\n.",[1],"mb-16{margin-bottom:",[0,16],"}\n.",[1],"mr-16{margin-right:",[0,16],"}\n.",[1],"m-18{margin:",[0,18],"}\n.",[1],"mt-18{margin-top:",[0,18],"}\n.",[1],"mt-22{margin-top:",[0,22],"}\n.",[1],"mr-18{margin-right:",[0,18],"}\n.",[1],"mb-18{margin-bottom:",[0,18],"}\n.",[1],"ml-18{margin-left:",[0,18],"}\n.",[1],"m-24{padding:",[0,24],"}\n.",[1],"mr-24{margin-right:",[0,24],"}\n.",[1],"ml-24{margin-left:",[0,24],"}\n.",[1],"mr-20{margin-right:",[0,20],"}\n.",[1],"mr-30{margin-right:",[0,30],"}\n.",[1],"mr-32{margin-right:",[0,32],"}\n.",[1],"pr-6{padding-right:",[0,6],"}\n.",[1],"pt-12,.",[1],"py-12{padding-top:",[0,12],"}\n.",[1],"py-12{padding-bottom:",[0,12],"}\n.",[1],"px-12{padding-left:",[0,12],";padding-right:",[0,12],"}\n.",[1],"pt-18{padding-top:",[0,18],"}\n.",[1],"pb-18{padding-bottom:",[0,18],"}\n.",[1],"pl-10{padding-left:",[0,10],"}\n.",[1],"pr-10{padding-right:",[0,10],"}\n.",[1],"pr-16{padding-right:",[0,16],"}\n.",[1],"pl-16{padding-left:",[0,16],"}\n.",[1],"pr-18{padding-right:",[0,18],"}\n.",[1],"pr-30{padding-right:",[0,30],"}\n.",[1],"px-16{padding-left:",[0,16],";padding-right:",[0,16],"}\n.",[1],"px-18{padding-left:",[0,18],";padding-right:",[0,18],"}\n.",[1],"px-20{padding-left:",[0,20],";padding-right:",[0,20],"}\n.",[1],"p-24{padding:",[0,24],"}\n.",[1],"px-24{padding-left:",[0,24],";padding-right:",[0,24],"}\n.",[1],"pt-24{padding-top:",[0,24],"}\n.",[1],"pr-24{padding-right:",[0,24],"}\n.",[1],"pl-24{padding-left:",[0,24],"}\n.",[1],"pb-24{padding-bottom:",[0,24],"}\n.",[1],"py-0{padding-bottom:0;padding-top:0}\n.",[1],"px-32{padding-left:",[0,32],";padding-right:",[0,32],"}\n.",[1],"relative{position:relative}\n.",[1],"fixed{position:fixed}\n.",[1],"abs_full,.",[1],"absolute{position:absolute}\n.",[1],"abs_full{bottom:0;left:0;right:0;top:0}\n.",[1],"full-center{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%)}\n.",[1],"whitespace-nowrap{white-space:nowrap}\n.",[1],"text-center{text-align:center}\n.",[1],"ellipsis{white-space:nowrap}\n.",[1],"ellipsis,.",[1],"ellipsis-two{overflow:hidden;text-overflow:ellipsis}\n.",[1],"ellipsis-two{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box}\n.",[1],"ls-0{letter-spacing:0}\n.",[1],"btn-white{background-color:#fff;border:",[0,2]," solid #e0e0e0}\n.",[1],"btn-yellow{background:#ffd100}\n.",[1],"clickable:active{opacity:.5}\n.",[1],"overflow-hidden{overflow:hidden}\n.",[1],"overflow-visible{overflow:visible}\n.",[1],"align-top{vertical-align:top}\n.",[1],"rotate-90{transform:rotate(90deg)}\n.",[1],"br-24{border-radius:",[0,24],"}\n.",[1],"br-20{border-radius:",[0,20],"}\n.",[1],"br-18{border-radius:",[0,18],"}\n.",[1],"br-16{border-radius:",[0,16],"}\n.",[1],"br-12{border-radius:",[0,12],"}\n.",[1],"br-6{border-radius:",[0,6],"}\n.",[1],"block{display:block}\n.",[1],"inline-block{display:inline-block}\n.",[1],"bg-white{background-color:#fff}\n.",[1],"bg-gray{background-color:#f5f6f7}\n.",[1],"bg-transparent{background-color:initial}\n.",[1],"bg-elder{background-color:#f2f2f2}\n.",[1],"font-bold{font-weight:700}\n.",[1],"pe-none{pointer-events:none}\n.",[1],"pe-auto{pointer-events:auto}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/a793.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/a793.wxss']=[".",[1],"text-overflow{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:break-all}\n.",[1],"selling-points-sticker{left:0;position:absolute;top:0;z-index:0}\n.",[1],"promotion-advance-notice{bottom:",[0,-2],";display:flex;height:24%;left:0;position:absolute;width:100%}\n.",[1],"promotion-advance-notice-bg{height:100%;width:100%}\n.",[1],"seckill-time{color:#fff;font-size:",[0,30],";height:66%;left:0;width:48%}\n.",[1],"seckill-tag-price,.",[1],"seckill-time{align-items:center;bottom:0;display:flex;font-family:PingFangSC-Medium;font-weight:700;justify-content:center;position:absolute}\n.",[1],"seckill-tag-price{color:#964425;flex-direction:column;height:100%;right:0;width:52%}\n.",[1],"seckill-tag-price .",[1],"seckill-tag{font-size:",[0,24],";line-height:",[0,24],"}\n.",[1],"seckill-tag-price .",[1],"seckill-price{font-size:",[0,30],";line-height:",[0,30],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/app.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/app.wxss']=[[2,"./asyncPackages/standardLanding/0b4b.wxss"],[2,"./asyncPackages/standardLanding/c0e0.wxss"],[2,"./asyncPackages/standardLanding/23dc.wxss"],[2,"./asyncPackages/standardLanding/d6df.wxss"],"body{--default-default-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x27249\x27 height\x3d\x27262\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27M173.417.116c4.343-.804 8.293 2.652 8.08 7.063-1.214 24.924 1.773 50.455 9.48 75.663 10.944 35.797 30.134 66.82 54.873 91.667 5.078 5.1 3.363 13.734-3.237 16.603L84.757 259.75c-7.295 3.172-15.784.878-20.56-5.482-21.749-28.956-38.93-62.11-50.13-98.742C2.567 117.91-1.653 79.81.571 42.726a13.7 13.7 0 0 1 11.18-12.646l35.145-6.514C51.631 22.689 56 26.322 56 31.138v1.987c0 19.369 15.91 35.023 35.373 34.607 18.926-.405 33.857-16.314 33.857-35.244V16.876a9.413 9.413 0 0 1 7.698-9.255zm4.272 126.91a4.367 4.367 0 0 0-4.919 3.72c-2.166 15.603-10.039 29.796-22.168 39.961a63.49 63.49 0 0 1-43.619 14.798c-17.642-.762-34.323-8.92-45.765-22.382a4.362 4.362 0 0 0-6.646 5.648c13.01 15.307 31.975 24.582 52.035 25.448 1.052.046 2.101.068 3.151.068a72.167 72.167 0 0 0 46.447-16.895c13.79-11.557 22.74-27.697 25.204-45.447a4.361 4.361 0 0 0-3.72-4.92zm-99.118-24.718c-3.674.855-6.4 3.471-7.483 6.668-1.464 4.33-1.178 11.934.323 18.762 1.5 6.828 4.427 13.85 7.573 17.167 2.322 2.45 5.894 3.683 9.589 2.918 4.774-.986 7.527-4.532 7.872-8.763.417-5.089-.73-11.148-1.886-16.409-1.156-5.261-2.656-11.242-5.166-15.688-2.088-3.695-6.075-5.762-10.823-4.655zM132.98 91.6c-3.498.815-6.094 3.306-7.123 6.348-1.394 4.121-1.122 11.358.306 17.857 1.428 6.5 4.215 13.184 7.21 16.341 2.208 2.33 5.61 3.504 9.125 2.777 4.544-.938 7.164-4.315 7.493-8.342.396-4.842-.694-10.61-1.795-15.617-1.1-5.008-2.527-10.7-4.917-14.932-1.987-3.518-5.782-5.485-10.3-4.432z\x27 fill\x3d\x27%23EBEDF0\x27 fill-rule\x3d\x27evenodd\x27/%3E%3C/svg%3E\x22);font-family:PingFangSC-Regular,sans-serif;width:100%}\n.",[1],"container{align-items:stretch;box-sizing:initial;display:block;flex-direction:row;font-size:medium;height:auto;justify-content:flex-start;padding:0}\n.",[1],"a{font-family:MTfin-3}\n@font-face{font-family:MTfin-3;font-style:normal;font-weight:400;src:url(https://s3plus.meituan.net/v1/mss_1f3dca8fe8534e6fa640054bf3ad2ba6/grocery-fe-cdn/c-mp/files/MTfin-3-45954307530b4d71688b26b623bd1eae.ttf)}\n@font-face{font-family:MTfin-number;font-style:normal;font-weight:400;src:url(https://s3plus.meituan.net/yxmp/font/MTfin-number-v4.ttf)}\n@font-face{font-family:MTYX-Font-Overwriting;font-style:normal;font-weight:400;src:url(https://s3plus.meituan.net/yxmp/font/fontOverwritingV2.ttf)}\n@font-face{font-family:MTYX-Font-Overwriting-Pinpai;font-style:normal;font-weight:400;src:url(https://s3plus.meituan.net/yxmp/font/pinpai.ttf)}\n@font-face{font-family:MTYX-iconfont;src:url(https://s3plus.meituan.net/v1/mss_28a77f134e5b4abf876b4ff035f4107f/iconfont/project/698/0.0.55/Yx_C.baseline.ttf) format(\x22truetype\x22)}\n@font-face{font-family:mtyx-iconfont-common;src:url(https://s3plus.meituan.net/v1/mss_28a77f134e5b4abf876b4ff035f4107f/iconfont/project/1033/0.0.7/mtyx-iconfont-common.baseline.ttf) format(\x22truetype\x22)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/c0e0.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/c0e0.wxss']=[".",[1],"gB{--c-y10:#fffadb;--c-y20:#fff6b3;--c-y40:#ffd900;--c-rlg:linear-gradient(-45deg,#ff1900,#ff6200);--c-r10:#fff0f0;--c-r20:#ffc2c2;--c-r40:#f20000;--c-yolg:linear-gradient(-45deg,#ff6200,#ff9100);--c-yo10:#fff9f7;--c-yo40:#ff6000;--c-b40:#008cff;--c-glg:linear-gradient(-45deg,#14c732,#49d12e);--c-g40:#00ad00;--c-br40:#7a3100;--fc-b10:#b8babd;--fc-b20:#9c9c9d;--fc-b50:#121924;--bg-b1:#f0f1f2;--bg-b5:#e0e0e0;--bg-b10:rgba(0,0,0,.85);--MTfin-number-Var:MTfin-number}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/d6df.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/d6df.wxss']=["body{--z-index-float:1;--z-index-sticky:100;--z-index-fixed:200;--z-index-modal:1000;--z-index-topmost:9999}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./asyncPackages/standardLanding/e862.wxss'))__COMMON_STYLESHEETS__['./asyncPackages/standardLanding/e862.wxss']=[".",[1],"g-price-new{color:#f20000;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;letter-spacing:0;margin-left:",[0,6],"}\n.",[1],"g-price-unit-new{display:inline;font-size:70%;margin-right:",[0,2],"}\n",];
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([[2,"./asyncPackages/standardLanding/app.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./asyncPackages/standardLanding/app.wxss:1:1)",{path:"./asyncPackages/standardLanding/app.wxss"})();;__wxAppCode__['asyncPackages/standardLanding/027c.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/027c.wxss"});__wxAppCode__['asyncPackages/standardLanding/0e8d.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/0e8d.wxss"});__wxAppCode__['asyncPackages/standardLanding/15b4.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/15b4.wxss"});__wxAppCode__['asyncPackages/standardLanding/173c.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/173c.wxss"});__wxAppCode__['asyncPackages/standardLanding/1c93.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/1c93.wxss"});__wxAppCode__['asyncPackages/standardLanding/25cf.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/25cf.wxss"});__wxAppCode__['asyncPackages/standardLanding/544b.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/544b.wxss"});__wxAppCode__['asyncPackages/standardLanding/597c.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/597c.wxss"});__wxAppCode__['asyncPackages/standardLanding/59e9.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/59e9.wxss"});__wxAppCode__['asyncPackages/standardLanding/6497.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/6497.wxss"});__wxAppCode__['asyncPackages/standardLanding/7461.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/7461.wxss"});__wxAppCode__['asyncPackages/standardLanding/7fa4.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/7fa4.wxss"});__wxAppCode__['asyncPackages/standardLanding/8fea.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/8fea.wxss"});__wxAppCode__['asyncPackages/standardLanding/9b0f.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/9b0f.wxss"});__wxAppCode__['asyncPackages/standardLanding/a7a9.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/a7a9.wxss"});__wxAppCode__['asyncPackages/standardLanding/aa0d.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/aa0d.wxss"});__wxAppCode__['asyncPackages/standardLanding/d3a8.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/d3a8.wxss"});__wxAppCode__['asyncPackages/standardLanding/ef63.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/ef63.wxss"});__wxAppCode__['asyncPackages/standardLanding/f993.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/f993.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/asyncPackages/standardLanding/');$gwx43_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_0 || [];
function gz$gwx43_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'textStyle']])
Z([a,[[7],[3,'countdown']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_0=true;
var x=['./asyncPackages/standardLanding/00a6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_0_1()
var b3=_n('text')
_rz(z,b3,'style',0,e,s,gg)
var o4=_oz(z,1,e,s,gg)
_(b3,o4)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = [$gwx43_XC_0, './asyncPackages/standardLanding/00a6.wxml'];else __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = $gwx43_XC_0( './asyncPackages/standardLanding/00a6.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/00a6.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/00a6.wxss"});
}$gwx43_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_1 || [];
function gz$gwx43_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'scene']],[1,'index-rookieCoupon']])
Z([3,'rookie-coupon'])
Z([[2,'>'],[[7],[3,'days']],[1,0]])
Z([3,'rookie-coupon-num'])
Z([a,[[7],[3,'days']]])
Z([3,'rookie-coupon-day'])
Z([3,'天'])
Z(z[3])
Z([a,[[7],[3,'hours']]])
Z([3,'rookie-coupon-dot'])
Z([3,':'])
Z(z[3])
Z([a,[[7],[3,'minutes']]])
Z(z[9])
Z(z[10])
Z(z[3])
Z([a,[[7],[3,'seconds']]])
Z([[2,'==='],[[7],[3,'scene']],[1,'rookie-border']])
Z([3,'rb-wrap'])
Z(z[2])
Z([3,'rb-unit'])
Z([a,z[4][1]])
Z(z[6])
Z(z[20])
Z([a,z[8][1]])
Z([3,'rb-symbol'])
Z(z[10])
Z(z[20])
Z([a,z[12][1]])
Z(z[25])
Z(z[10])
Z(z[20])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'new-rookie-border']])
Z([3,'new-rb-wrap'])
Z(z[2])
Z([3,'new-rb-unit'])
Z([a,z[4][1]])
Z(z[6])
Z(z[36])
Z([a,z[8][1]])
Z([3,'new-rb-symbol'])
Z(z[10])
Z(z[36])
Z([a,z[12][1]])
Z(z[41])
Z(z[10])
Z(z[36])
Z([a,z[16][1]])
Z([3,'font-weight: bold;'])
Z([[2,'==='],[[7],[3,'scene']],[1,'free-order']])
Z([3,'free-order'])
Z([3,'free-order-num'])
Z([a,z[8][1]])
Z([3,'free-order-dot'])
Z(z[10])
Z(z[52])
Z([a,z[12][1]])
Z(z[54])
Z(z[10])
Z(z[52])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'v-market']])
Z([3,'v-market'])
Z([3,'v-market-num g-text-2'])
Z([a,z[8][1]])
Z([3,'v-market-dot g-text-2 g-font-bold'])
Z(z[10])
Z([3,'v-market-num g-text-2 g-text-2'])
Z([a,z[12][1]])
Z([3,'v-market-dot g-text-2 g-text-2 g-font-bold'])
Z(z[10])
Z(z[68])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'index-wheelResult']])
Z([3,'wheel-pop-result'])
Z([3,'popTimeArea'])
Z([a,z[8][1]])
Z([3,'popSemiColumn'])
Z(z[10])
Z(z[76])
Z([a,z[12][1]])
Z(z[78])
Z(z[10])
Z([3,'popTimeArea pop3'])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'cmarket-sideBar']])
Z([3,'cmarket-sideBar'])
Z([3,'cmarket-sideBar-num'])
Z([a,z[8][1]])
Z([3,'cmarket-sideBar-dot'])
Z(z[10])
Z(z[88])
Z([a,z[12][1]])
Z(z[90])
Z(z[10])
Z(z[88])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'daily-reward']])
Z([3,'daily-reward-countdown'])
Z([3,'hour-number-container-style count-number-font-style'])
Z([a,z[8][1]])
Z([3,'daily-reward-dot'])
Z(z[10])
Z([3,'count-number-container-style count-number-font-style'])
Z([a,z[12][1]])
Z(z[102])
Z(z[10])
Z(z[104])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'coupon-list']])
Z([3,'coupon-list-countdown'])
Z([[7],[3,'couponStyle']])
Z([a,z[8][1],z[10],z[12][1],z[10],z[16][1]])
Z([[7],[3,'showMilliSecond']])
Z([3,'.'])
Z([3,'milliSecond'])
Z([3,'num'])
Z([3,'9 8 7 6 5 4 3 2 1 0'])
Z([[2,'==='],[[7],[3,'scene']],[1,'custom']])
Z([3,'custom'])
Z([a,[3,'color:'],[[7],[3,'textColor']],[3,';']])
Z([3,'custom-num'])
Z([a,[3,'background:'],[[7],[3,'backGroudColor']],z[121][3]])
Z([a,z[8][1]])
Z([3,'custom-dot'])
Z(z[10])
Z(z[122])
Z([a,z[123][1],z[123][2],z[121][3]])
Z([a,z[12][1]])
Z(z[125])
Z(z[10])
Z(z[122])
Z([a,z[123][1],z[123][2],z[121][3]])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'pre-payment-popup']])
Z([3,'pre-payment'])
Z([3,'pre-unit'])
Z([a,z[8][1]])
Z(z[102])
Z(z[10])
Z(z[137])
Z([a,z[12][1]])
Z(z[102])
Z(z[10])
Z(z[137])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'new-custom']])
Z([3,'new-custom customer-class-wrap'])
Z([a,z[121][1],z[121][2],z[121][3]])
Z([[2,'&&'],[[7],[3,'showDays']],[[2,'>'],[[7],[3,'days']],[1,0]]])
Z([3,'new-custom-day customer-class-day'])
Z([a,z[123][1],z[123][2],z[121][3],[[7],[3,'numStyle']]])
Z([a,z[4][1]])
Z([3,'new-custom-dayunit customer-class-dayunit'])
Z([[7],[3,'fontStyle']])
Z(z[6])
Z([3,'new-custom-num customer-class-num'])
Z([a,z[123][1],z[123][2],z[121][3],z[152][4]])
Z([a,z[8][1]])
Z([3,'new-custom-dot customer-class-dot'])
Z([[7],[3,'dotStyle']])
Z(z[10])
Z(z[157])
Z([a,z[123][1],z[123][2],z[121][3],z[152][4]])
Z([a,z[12][1]])
Z(z[160])
Z(z[161])
Z(z[10])
Z(z[157])
Z([a,z[123][1],z[123][2],z[121][3],z[152][4]])
Z([a,z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'sku-card-from-group']])
Z([3,'sku-card-from-group'])
Z([a,z[8][1],z[10],z[12][1],z[10],z[16][1]])
Z([[2,'==='],[[7],[3,'scene']],[1,'normal-count-down']])
Z([3,'customer-class-wrap'])
Z([a,z[8][1],z[10],z[12][1],z[10],z[16][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_1=true;
var x=['./asyncPackages/standardLanding/0506.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_1_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',1,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',3,e,s,gg)
var hMB=_oz(z,4,e,s,gg)
_(cLB,hMB)
_(fKB,cLB)
var oNB=_n('view')
_rz(z,oNB,'class',5,e,s,gg)
var cOB=_oz(z,6,e,s,gg)
_(oNB,cOB)
_(fKB,oNB)
}
var oPB=_n('view')
_rz(z,oPB,'class',7,e,s,gg)
var lQB=_oz(z,8,e,s,gg)
_(oPB,lQB)
_(oJB,oPB)
var aRB=_n('view')
_rz(z,aRB,'class',9,e,s,gg)
var tSB=_oz(z,10,e,s,gg)
_(aRB,tSB)
_(oJB,aRB)
var eTB=_n('view')
_rz(z,eTB,'class',11,e,s,gg)
var bUB=_oz(z,12,e,s,gg)
_(eTB,bUB)
_(oJB,eTB)
var oVB=_n('view')
_rz(z,oVB,'class',13,e,s,gg)
var xWB=_oz(z,14,e,s,gg)
_(oVB,xWB)
_(oJB,oVB)
var oXB=_n('view')
_rz(z,oXB,'class',15,e,s,gg)
var fYB=_oz(z,16,e,s,gg)
_(oXB,fYB)
_(oJB,oXB)
fKB.wxXCkey=1
_(o6,oJB)
}
var f7=_v()
_(r,f7)
if(_oz(z,17,e,s,gg)){f7.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',18,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,19,e,s,gg)){h1B.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',20,e,s,gg)
var c3B=_oz(z,21,e,s,gg)
_(o2B,c3B)
_(h1B,o2B)
var o4B=_n('view')
var l5B=_oz(z,22,e,s,gg)
_(o4B,l5B)
_(h1B,o4B)
}
var a6B=_n('view')
_rz(z,a6B,'class',23,e,s,gg)
var t7B=_oz(z,24,e,s,gg)
_(a6B,t7B)
_(cZB,a6B)
var e8B=_n('view')
_rz(z,e8B,'class',25,e,s,gg)
var b9B=_oz(z,26,e,s,gg)
_(e8B,b9B)
_(cZB,e8B)
var o0B=_n('view')
_rz(z,o0B,'class',27,e,s,gg)
var xAC=_oz(z,28,e,s,gg)
_(o0B,xAC)
_(cZB,o0B)
var oBC=_n('view')
_rz(z,oBC,'class',29,e,s,gg)
var fCC=_oz(z,30,e,s,gg)
_(oBC,fCC)
_(cZB,oBC)
var cDC=_n('view')
_rz(z,cDC,'class',31,e,s,gg)
var hEC=_oz(z,32,e,s,gg)
_(cDC,hEC)
_(cZB,cDC)
h1B.wxXCkey=1
_(f7,cZB)
}
var c8=_v()
_(r,c8)
if(_oz(z,33,e,s,gg)){c8.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',34,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,35,e,s,gg)){cGC.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',36,e,s,gg)
var lIC=_oz(z,37,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
var aJC=_n('view')
var tKC=_oz(z,38,e,s,gg)
_(aJC,tKC)
_(cGC,aJC)
}
var eLC=_n('view')
_rz(z,eLC,'class',39,e,s,gg)
var bMC=_oz(z,40,e,s,gg)
_(eLC,bMC)
_(oFC,eLC)
var oNC=_n('view')
_rz(z,oNC,'class',41,e,s,gg)
var xOC=_oz(z,42,e,s,gg)
_(oNC,xOC)
_(oFC,oNC)
var oPC=_n('view')
_rz(z,oPC,'class',43,e,s,gg)
var fQC=_oz(z,44,e,s,gg)
_(oPC,fQC)
_(oFC,oPC)
var cRC=_n('view')
_rz(z,cRC,'class',45,e,s,gg)
var hSC=_oz(z,46,e,s,gg)
_(cRC,hSC)
_(oFC,cRC)
var oTC=_n('view')
_rz(z,oTC,'class',47,e,s,gg)
var cUC=_oz(z,48,e,s,gg)
_(oTC,cUC)
_(oFC,oTC)
var oVC=_n('view')
_rz(z,oVC,'style',49,e,s,gg)
var lWC=_n('slot')
_(oVC,lWC)
_(oFC,oVC)
cGC.wxXCkey=1
_(c8,oFC)
}
var h9=_v()
_(r,h9)
if(_oz(z,50,e,s,gg)){h9.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',51,e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',52,e,s,gg)
var eZC=_oz(z,53,e,s,gg)
_(tYC,eZC)
_(aXC,tYC)
var b1C=_n('view')
_rz(z,b1C,'class',54,e,s,gg)
var o2C=_oz(z,55,e,s,gg)
_(b1C,o2C)
_(aXC,b1C)
var x3C=_n('view')
_rz(z,x3C,'class',56,e,s,gg)
var o4C=_oz(z,57,e,s,gg)
_(x3C,o4C)
_(aXC,x3C)
var f5C=_n('view')
_rz(z,f5C,'class',58,e,s,gg)
var c6C=_oz(z,59,e,s,gg)
_(f5C,c6C)
_(aXC,f5C)
var h7C=_n('view')
_rz(z,h7C,'class',60,e,s,gg)
var o8C=_oz(z,61,e,s,gg)
_(h7C,o8C)
_(aXC,h7C)
_(h9,aXC)
}
var o0=_v()
_(r,o0)
if(_oz(z,62,e,s,gg)){o0.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',63,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',64,e,s,gg)
var lAD=_oz(z,65,e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
var aBD=_n('view')
_rz(z,aBD,'class',66,e,s,gg)
var tCD=_oz(z,67,e,s,gg)
_(aBD,tCD)
_(c9C,aBD)
var eDD=_n('view')
_rz(z,eDD,'class',68,e,s,gg)
var bED=_oz(z,69,e,s,gg)
_(eDD,bED)
_(c9C,eDD)
var oFD=_n('view')
_rz(z,oFD,'class',70,e,s,gg)
var xGD=_oz(z,71,e,s,gg)
_(oFD,xGD)
_(c9C,oFD)
var oHD=_n('view')
_rz(z,oHD,'class',72,e,s,gg)
var fID=_oz(z,73,e,s,gg)
_(oHD,fID)
_(c9C,oHD)
_(o0,c9C)
}
var cAB=_v()
_(r,cAB)
if(_oz(z,74,e,s,gg)){cAB.wxVkey=1
var cJD=_n('view')
_rz(z,cJD,'class',75,e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',76,e,s,gg)
var oLD=_oz(z,77,e,s,gg)
_(hKD,oLD)
_(cJD,hKD)
var cMD=_n('view')
_rz(z,cMD,'class',78,e,s,gg)
var oND=_oz(z,79,e,s,gg)
_(cMD,oND)
_(cJD,cMD)
var lOD=_n('view')
_rz(z,lOD,'class',80,e,s,gg)
var aPD=_oz(z,81,e,s,gg)
_(lOD,aPD)
_(cJD,lOD)
var tQD=_n('view')
_rz(z,tQD,'class',82,e,s,gg)
var eRD=_oz(z,83,e,s,gg)
_(tQD,eRD)
_(cJD,tQD)
var bSD=_n('view')
_rz(z,bSD,'class',84,e,s,gg)
var oTD=_oz(z,85,e,s,gg)
_(bSD,oTD)
_(cJD,bSD)
_(cAB,cJD)
}
var oBB=_v()
_(r,oBB)
if(_oz(z,86,e,s,gg)){oBB.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',87,e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'class',88,e,s,gg)
var fWD=_oz(z,89,e,s,gg)
_(oVD,fWD)
_(xUD,oVD)
var cXD=_n('view')
_rz(z,cXD,'class',90,e,s,gg)
var hYD=_oz(z,91,e,s,gg)
_(cXD,hYD)
_(xUD,cXD)
var oZD=_n('view')
_rz(z,oZD,'class',92,e,s,gg)
var c1D=_oz(z,93,e,s,gg)
_(oZD,c1D)
_(xUD,oZD)
var o2D=_n('view')
_rz(z,o2D,'class',94,e,s,gg)
var l3D=_oz(z,95,e,s,gg)
_(o2D,l3D)
_(xUD,o2D)
var a4D=_n('view')
_rz(z,a4D,'class',96,e,s,gg)
var t5D=_oz(z,97,e,s,gg)
_(a4D,t5D)
_(xUD,a4D)
_(oBB,xUD)
}
var lCB=_v()
_(r,lCB)
if(_oz(z,98,e,s,gg)){lCB.wxVkey=1
var e6D=_n('view')
_rz(z,e6D,'class',99,e,s,gg)
var b7D=_n('view')
_rz(z,b7D,'class',100,e,s,gg)
var o8D=_oz(z,101,e,s,gg)
_(b7D,o8D)
_(e6D,b7D)
var x9D=_n('view')
_rz(z,x9D,'class',102,e,s,gg)
var o0D=_oz(z,103,e,s,gg)
_(x9D,o0D)
_(e6D,x9D)
var fAE=_n('view')
_rz(z,fAE,'class',104,e,s,gg)
var cBE=_oz(z,105,e,s,gg)
_(fAE,cBE)
_(e6D,fAE)
var hCE=_n('view')
_rz(z,hCE,'class',106,e,s,gg)
var oDE=_oz(z,107,e,s,gg)
_(hCE,oDE)
_(e6D,hCE)
var cEE=_n('view')
_rz(z,cEE,'class',108,e,s,gg)
var oFE=_oz(z,109,e,s,gg)
_(cEE,oFE)
_(e6D,cEE)
_(lCB,e6D)
}
var aDB=_v()
_(r,aDB)
if(_oz(z,110,e,s,gg)){aDB.wxVkey=1
var lGE=_mz(z,'view',['class',111,'style',1],[],e,s,gg)
var tIE=_n('view')
var eJE=_oz(z,113,e,s,gg)
_(tIE,eJE)
_(lGE,tIE)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,114,e,s,gg)){aHE.wxVkey=1
var bKE=_n('view')
var oLE=_oz(z,115,e,s,gg)
_(bKE,oLE)
_(aHE,bKE)
var xME=_n('view')
_rz(z,xME,'class',116,e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',117,e,s,gg)
var fOE=_oz(z,118,e,s,gg)
_(oNE,fOE)
_(xME,oNE)
_(aHE,xME)
}
aHE.wxXCkey=1
_(aDB,lGE)
}
var tEB=_v()
_(r,tEB)
if(_oz(z,119,e,s,gg)){tEB.wxVkey=1
var cPE=_mz(z,'view',['class',120,'style',1],[],e,s,gg)
var hQE=_mz(z,'view',['class',122,'style',1],[],e,s,gg)
var oRE=_oz(z,124,e,s,gg)
_(hQE,oRE)
_(cPE,hQE)
var cSE=_n('view')
_rz(z,cSE,'class',125,e,s,gg)
var oTE=_oz(z,126,e,s,gg)
_(cSE,oTE)
_(cPE,cSE)
var lUE=_mz(z,'view',['class',127,'style',1],[],e,s,gg)
var aVE=_oz(z,129,e,s,gg)
_(lUE,aVE)
_(cPE,lUE)
var tWE=_n('view')
_rz(z,tWE,'class',130,e,s,gg)
var eXE=_oz(z,131,e,s,gg)
_(tWE,eXE)
_(cPE,tWE)
var bYE=_mz(z,'view',['class',132,'style',1],[],e,s,gg)
var oZE=_oz(z,134,e,s,gg)
_(bYE,oZE)
_(cPE,bYE)
_(tEB,cPE)
}
var eFB=_v()
_(r,eFB)
if(_oz(z,135,e,s,gg)){eFB.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',136,e,s,gg)
var o2E=_n('view')
_rz(z,o2E,'class',137,e,s,gg)
var f3E=_oz(z,138,e,s,gg)
_(o2E,f3E)
_(x1E,o2E)
var c4E=_n('view')
_rz(z,c4E,'class',139,e,s,gg)
var h5E=_oz(z,140,e,s,gg)
_(c4E,h5E)
_(x1E,c4E)
var o6E=_n('view')
_rz(z,o6E,'class',141,e,s,gg)
var c7E=_oz(z,142,e,s,gg)
_(o6E,c7E)
_(x1E,o6E)
var o8E=_n('view')
_rz(z,o8E,'class',143,e,s,gg)
var l9E=_oz(z,144,e,s,gg)
_(o8E,l9E)
_(x1E,o8E)
var a0E=_n('view')
_rz(z,a0E,'class',145,e,s,gg)
var tAF=_oz(z,146,e,s,gg)
_(a0E,tAF)
_(x1E,a0E)
_(eFB,x1E)
}
var bGB=_v()
_(r,bGB)
if(_oz(z,147,e,s,gg)){bGB.wxVkey=1
var eBF=_mz(z,'view',['class',148,'style',1],[],e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,150,e,s,gg)){bCF.wxVkey=1
var oDF=_mz(z,'view',['class',151,'style',1],[],e,s,gg)
var xEF=_oz(z,153,e,s,gg)
_(oDF,xEF)
_(bCF,oDF)
var oFF=_mz(z,'view',['class',154,'style',1],[],e,s,gg)
var fGF=_oz(z,156,e,s,gg)
_(oFF,fGF)
_(bCF,oFF)
}
var cHF=_mz(z,'view',['class',157,'style',1],[],e,s,gg)
var hIF=_oz(z,159,e,s,gg)
_(cHF,hIF)
_(eBF,cHF)
var oJF=_mz(z,'view',['class',160,'style',1],[],e,s,gg)
var cKF=_oz(z,162,e,s,gg)
_(oJF,cKF)
_(eBF,oJF)
var oLF=_mz(z,'view',['class',163,'style',1],[],e,s,gg)
var lMF=_oz(z,165,e,s,gg)
_(oLF,lMF)
_(eBF,oLF)
var aNF=_mz(z,'view',['class',166,'style',1],[],e,s,gg)
var tOF=_oz(z,168,e,s,gg)
_(aNF,tOF)
_(eBF,aNF)
var ePF=_mz(z,'view',['class',169,'style',1],[],e,s,gg)
var bQF=_oz(z,171,e,s,gg)
_(ePF,bQF)
_(eBF,ePF)
bCF.wxXCkey=1
_(bGB,eBF)
}
var oHB=_v()
_(r,oHB)
if(_oz(z,172,e,s,gg)){oHB.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',173,e,s,gg)
var xSF=_oz(z,174,e,s,gg)
_(oRF,xSF)
_(oHB,oRF)
}
var xIB=_v()
_(r,xIB)
if(_oz(z,175,e,s,gg)){xIB.wxVkey=1
var oTF=_n('view')
_rz(z,oTF,'class',176,e,s,gg)
var fUF=_oz(z,177,e,s,gg)
_(oTF,fUF)
_(xIB,oTF)
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0506.wxml'] = [$gwx43_XC_1, './asyncPackages/standardLanding/0506.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0506.wxml'] = $gwx43_XC_1( './asyncPackages/standardLanding/0506.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/0506.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/06f8.wxss"],".",[1],"rookie-coupon{align-items:center;display:flex;font-size:",[0,20],";justify-content:center}\n.",[1],"rookie-coupon-text{font-size:",[0,24],";line-height:",[0,38],"}\n.",[1],"rookie-coupon-num{background:#ff2d2d;border-radius:",[0,7],";color:#fff;height:",[0,30],";letter-spacing:0;text-align:center;width:",[0,30],"}\n.",[1],"rookie-coupon-dot{color:#ff2d2d;font-size:",[0,20],";font-weight:700;line-height:",[0,28],";text-align:center;width:",[0,12],"}\n.",[1],"rookie-coupon-day{font-size:",[0,24],";font-weight:400;text-align:center;width:",[0,28],"}\n.",[1],"popTimeArea,.",[1],"wheel-pop-result{align-items:center;display:flex;justify-content:center}\n.",[1],"popTimeArea{background:#ff2d2d;border-radius:",[0,7],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,24],";height:",[0,40],";letter-spacing:",[0,.2],";line-height:",[0,33],";min-width:",[0,40],";position:relative;text-align:center}\n.",[1],"pop3{padding-left:",[0,2],"}\n.",[1],"popSemiColumn{color:#ff2d2d;height:",[0,46],";line-height:",[0,40],";margin:auto 0;padding-left:",[0,4],";padding-right:",[0,2],"}\n.",[1],"cmarket-sideBar{align-items:center;color:#fff;display:flex;font-size:",[0,18],";height:",[0,22],";line-height:",[0,22],"}\n.",[1],"cmarket-sideBar-dot,.",[1],"cmarket-sideBar-num{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500;height:",[0,22],";line-height:",[0,22],";text-align:center}\n.",[1],"daily-reward-countdown{align-items:center;display:flex}\n.",[1],"daily-reward-countdown .",[1],"count-number-font-style{color:#ea1501;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:700;line-height:",[0,26],";text-align:center}\n.",[1],"daily-reward-countdown .",[1],"count-number-container-style{height:",[0,37],";line-height:",[0,37],";width:",[0,40],"}\n.",[1],"daily-reward-countdown .",[1],"hour-number-container-style{padding-right:",[0,6],";width:auto}\n.",[1],"daily-reward-countdown .",[1],"daily-reward-dot{color:#ea1501;font-weight:700}\n.",[1],"coupon-list-countdown{align-items:center;color:#f20000;display:flex;font-family:PingFang SC;font-size:",[0,26],";font-weight:400;line-height:",[0,38],"}\n.",[1],"coupon-list-countdown .",[1],"milliSecond{height:1em;overflow:hidden;position:relative;text-align:left;width:1em}\n.",[1],"coupon-list-countdown .",[1],"num{animation:coupon-list-ms-run 1s steps(10) infinite;color:#f20000;line-height:1;position:absolute}\n@keyframes coupon-list-ms-run{0%{top:0}\nto{top:-10em}\n}.",[1],"pre-payment{align-items:center;color:#f20000;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],"}\n.",[1],"pre-unit{min-width:",[0,32],"}\n.",[1],"v-market{align-items:center;display:flex;justify-content:center}\n.",[1],"v-market-num{height:",[0,40],";width:",[0,40],"}\n.",[1],"v-market-dot,.",[1],"v-market-num{color:#e60000;text-align:center}\n.",[1],"v-market-dot{letter-spacing:0;width:",[0,12],"}\n.",[1],"custom{align-items:center;display:flex}\n.",[1],"custom,.",[1],"custom-num{font-size:",[0,24],";height:",[0,34],";line-height:",[0,34],"}\n.",[1],"custom-num{background:transparent;border-radius:4px;padding:0 ",[0,2.5],";text-align:right}\n.",[1],"custom-dot{font-size:",[0,24],";height:",[0,34],";line-height:",[0,34],";opacity:.5;text-align:center;width:",[0,12.5],"}\n.",[1],"new-custom{align-items:center;display:inline-flex}\n.",[1],"new-custom-dot,.",[1],"new-custom-num{text-align:center;vertical-align:middle}\n.",[1],"new-custom-num{letter-spacing:0}\n.",[1],"rb-wrap{align-items:center;border:",[0,2]," solid rgba(184,98,73,.4);border-radius:",[0,8],";color:#b86249;display:flex;font-family:MEITUANTYPE-BOLD;font-size:",[0,24],";font-weight:700;line-height:",[0,34],";padding:0 ",[0,8],"}\n.",[1],"rb-unit{min-width:",[0,33],"}\n.",[1],"rb-symbol{margin-top:",[0,-2],";opacity:.6;width:",[0,12],"}\n.",[1],"new-rb-wrap{align-items:center;color:#f20000;display:flex;flex-wrap:wrap;max-width:100%}\n.",[1],"new-rb-symbol{font-weight:700;margin-top:",[0,-2],"}\n.",[1],"sku-card-from-group{color:#eb1613;font-size:",[0,24],";letter-spacing:0;line-height:",[0,33],"}\n",],undefined,{path:"./asyncPackages/standardLanding/0506.wxss"});
}$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 88rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'1090rpx']]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([3,'bgImg'])
Z([3,'static-conatiner'])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
Z(z[9])
Z([3,'pop-btn'])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./asyncPackages/standardLanding/06c4.wxml','./8fea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var hWF=e_[x[0]].i
_ai(hWF,x[1],e_,x[0],1,1)
var oXF=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'class',5,e,s,gg)
var oZF=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(cYF,oZF)
var l1F=_mz(z,'view',['bindtap',9,'class',1,'data-from',2],[],e,s,gg)
_(cYF,l1F)
var a2F=_n('view')
_rz(z,a2F,'class',12,e,s,gg)
var t3F=_v()
_(a2F,t3F)
var e4F=function(o6F,b5F,x7F,gg){
var f9F=_v()
_(x7F,f9F)
var c0F=_oz(z,16,o6F,b5F,gg)
var hAG=_gd(x[0],c0F,e_,d_)
if(hAG){
var oBG=_1z(z,15,o6F,b5F,gg) || {}
var cur_globalf=gg.f
f9F.wxXCkey=3
hAG(oBG,oBG,f9F,gg)
gg.f=cur_globalf
}
else _w(c0F,x[0],1,489)
return x7F
}
t3F.wxXCkey=2
_2z(z,14,e4F,e,s,gg,t3F,'item','index','')
_(cYF,a2F)
var cCG=_mz(z,'view',['bindtap',17,'class',1,'data-from',2],[],e,s,gg)
_(cYF,cCG)
_(oXF,cYF)
_(r,oXF)
hWF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/06c4.wxml'] = [$gwx43_XC_2, './asyncPackages/standardLanding/06c4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/06c4.wxml'] = $gwx43_XC_2( './asyncPackages/standardLanding/06c4.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/06c4.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex:none;justify-content:center;width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{height:",[0,967],";margin-top:",[0,-967],";width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"static-conatiner{align-content:space-between;background-color:#fff;border-radius:",[0,24],";flex-wrap:wrap;height:",[0,716],";justify-content:space-between;margin-top:",[0,-862],";width:",[0,552],"}\n.",[1],"middle,.",[1],"static-conatiner{display:flex;position:relative}\n.",[1],"middle{height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;margin-top:",[0,30],";position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/06c4.wxss"});
}$gwx43_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_3 || [];
function gz$gwx43_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFullReturnLotteryResult']])
Z([3,'handler'])
Z([3,'popEvent'])
Z([[7],[3,'popData']])
Z(z[0])
Z([[7],[3,'showImagePop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[5])
Z([[7],[3,'showCommonLottery']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[10])
Z([[2,'==='],[[7],[3,'showScene']],[1,'sky-land-lottery']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[7],[3,'popShowIndex']])
Z([1,true])
Z([[7],[3,'showNewCusAndFullReturn']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_3=true;
var x=['./asyncPackages/standardLanding/0842.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_3_1()
var lEG=_v()
_(r,lEG)
if(_oz(z,0,e,s,gg)){lEG.wxVkey=1
var oJG=_mz(z,'ejdi',['bindhandler',1,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(lEG,oJG)
}
var aFG=_v()
_(r,aFG)
if(_oz(z,5,e,s,gg)){aFG.wxVkey=1
var xKG=_mz(z,'fadb',['bindhandler',6,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(aFG,xKG)
}
var tGG=_v()
_(r,tGG)
if(_oz(z,10,e,s,gg)){tGG.wxVkey=1
var oLG=_mz(z,'gefc',['bindhandler',11,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(tGG,oLG)
}
var eHG=_v()
_(r,eHG)
if(_oz(z,15,e,s,gg)){eHG.wxVkey=1
var fMG=_mz(z,'aaee',['bindhandler',16,'bindpopEvent',1,'popData',2,'popShowIndex',3,'show',4],[],e,s,gg)
_(eHG,fMG)
}
var bIG=_v()
_(r,bIG)
if(_oz(z,21,e,s,gg)){bIG.wxVkey=1
var cNG=_mz(z,'daca',['bindhandler',22,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(bIG,cNG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
aFG.wxXCkey=1
aFG.wxXCkey=3
tGG.wxXCkey=1
tGG.wxXCkey=3
eHG.wxXCkey=1
eHG.wxXCkey=3
bIG.wxXCkey=1
bIG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0842.wxml'] = [$gwx43_XC_3, './asyncPackages/standardLanding/0842.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0842.wxml'] = $gwx43_XC_3( './asyncPackages/standardLanding/0842.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/0842.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/0842.wxss"});
}$gwx43_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_4 || [];
function gz$gwx43_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'usefullCouponList']])
Z([3,'couponId'])
Z([3,'multi-coupon-box'])
Z([3,'couponSelect'])
Z([3,'margin-bottom: 18rpx;'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'fresh',[1,false]]])
Z([[7],[3,'item']])
Z([[7],[3,'from']])
Z([[7],[3,'index']])
Z([1,1])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_4=true;
var x=['./asyncPackages/standardLanding/0ea1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_4_1()
var oPG=_v()
_(r,oPG)
var cQG=function(lSG,oRG,aTG,gg){
var eVG=_n('view')
_rz(z,eVG,'class',2,lSG,oRG,gg)
var bWG=_mz(z,'dfec',['bindcouponSelect',3,'couponStyle',1,'current',2,'data-item',3,'from',4,'index',5,'mode',6],[],lSG,oRG,gg)
_(eVG,bWG)
_(aTG,eVG)
return aTG
}
oPG.wxXCkey=4
_2z(z,0,cQG,e,s,gg,oPG,'item','index','couponId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0ea1.wxml'] = [$gwx43_XC_4, './asyncPackages/standardLanding/0ea1.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0ea1.wxml'] = $gwx43_XC_4( './asyncPackages/standardLanding/0ea1.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/0ea1.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/0ea1.wxss"});
}$gwx43_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_5 || [];
function gz$gwx43_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'onMvReport'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'isUseGoodsCoupon']],[[7],[3,'isAvailableCouponList']]]])
Z([3,'clickCoupon'])
Z([a,[3,'coupon-item-container '],[[2,'?:'],[[7],[3,'isGetMore']],[1,'lotterCoupon'],[1,'']]])
Z([[7],[3,'couponStyle']])
Z([3,'semi-circle semi-circle-top'])
Z([[2,'?:'],[[7],[3,'isLottery']],[1,'background: transparent'],[1,'']])
Z([[2,'!'],[[7],[3,'showDetails']]])
Z([3,'semi-circle semi-circle-bottom'])
Z(z[7])
Z([[6],[[7],[3,'current']],[3,'fresh']])
Z([a,[3,'coupon-right-top-tag '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]],[1,'coupon-right-top-tag-mark'],[1,'']]])
Z([3,'https://p1.meituan.net/travelcube/5f6e30c9e6fd9dc981633f2a5ab741809834.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z([a,[3,'coupon-body '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]],[1,'coupon-invalid-mark'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isUseGoodsCoupon']],[1,'height: 244rpx'],[[2,'?:'],[[2,'!'],[[7],[3,'isAvailableCouponList']]],[1,'height: 198rpx'],[1,'height: 176rpx']]])
Z([3,'coupon-left'])
Z([[2,'?:'],[[7],[3,'isLottery']],[1,'background: linear-gradient(130deg, #FF4B1F 8%, #FF8445 90%), rgba(255, 255, 255, 0);border-radius: 0rpx'],[1,'']])
Z([[6],[[7],[3,'current']],[3,'tagContent']])
Z([3,'coupon-name'])
Z(z[19])
Z([[9],[[8],'width',[1,'128rpx']],[[8],'height',[1,'30rpx']]])
Z([[6],[[7],[3,'current']],[3,'alienationCoupon']])
Z(z[20])
Z([3,'https://p1.meituan.net/travelcube/0458e61a53ea257652e547a848db32587355.png'])
Z([[9],[[8],'width',[1,'128rpx']],[[8],'height',[1,'30rpx']]])
Z([a,[3,'amount-info '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]]],[1,'gray-color'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isLottery']],[1,'color: #FFFFFF;'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'AMOUNT']]])
Z([3,'margin-right: 4rpx'])
Z([3,'¥'])
Z([3,'price-int'])
Z([a,[3,'line-height: 0; '],[[12],[[6],[[7],[3,'utils']],[3,'getCouponPriceStyle']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]],[3,';']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'getIntSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]])
Z([3,'margin-left: 2rpx; font-size: 38rpx;'])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'DISCOUNT']]])
Z(z[36])
Z([3,'折'])
Z([[6],[[7],[3,'current']],[3,'priceLimit']])
Z([a,[3,'amount-limit g-text-4 g-font-bold '],z[27][2]])
Z(z[28])
Z([a,[[6],[[7],[3,'current']],[3,'priceLimit']]])
Z([[7],[3,'isLottery']])
Z([3,'coupon-left-mask'])
Z([3,'https://p1.meituan.net/travelcube/89a1944dd55e756dea4e21cbe54a8ab62800.png'])
Z([[9],[[8],'width',[1,'714rpx']],[[8],'height',[1,'198rpx']]])
Z([3,'coupon-right'])
Z([3,'coupon-info'])
Z([3,'coupon-info-b'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isAvailableCouponList']]],[1,'height: 131rpx'],[1,'height: 109rpx']])
Z([a,[3,'coupon-title g-font-bold '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]]],[1,'coupon-title-gray'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isAvailableCouponList']],[1,'available-coupon-title'],[1,'']]])
Z([a,[[6],[[7],[3,'current']],[3,'simpleTitle']]])
Z([[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]])
Z([a,[3,'coupon-validity coupon-text-common g-font-normal g-text-5 '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'validTimeColor']],[1,1]],[[2,'&&'],[[6],[[7],[3,'current']],[3,'valid']],[[6],[[7],[3,'current']],[3,'countDownTime']]]],[1,'g-font-bold coupon-validity-red'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'valid']],[[6],[[7],[3,'current']],[3,'countDownTime']]])
Z([3,'即将过期，仅剩'])
Z([3,'countEnd'])
Z([3,'margin-left: 8rpx; font-weight: 700;'])
Z([[6],[[7],[3,'current']],[3,'countDownTime']])
Z([1,false])
Z([3,'coupon-list'])
Z([[6],[[7],[3,'current']],[3,'validTime']])
Z([a,[[6],[[7],[3,'current']],[3,'validTime']]])
Z([3,'coupon-line'])
Z([3,'showCouponDetail'])
Z([3,'coupon-details-des coupon-text-common g-font-normal g-text-5'])
Z([[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']])
Z([[7],[3,'isUseGoodsCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[[6],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[3,'length']]])
Z([3,'goodsIndex'])
Z([3,'goodsItem'])
Z([[6],[[7],[3,'current']],[3,'couponGoodInfoList']])
Z(z[72])
Z([[2,'<='],[[7],[3,'goodsIndex']],[1,3]])
Z([3,'clickGoods'])
Z([[6],[[7],[3,'goodsItem']],[3,'skuId']])
Z([3,'margin-right: 8rpx; border-radius: 8rpx;'])
Z([[6],[[7],[3,'goodsItem']],[3,'image']])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([3,'goods-look-rule'])
Z([3,'查看规则'])
Z([a,[3,'margin-left: 8rpx; '],[[2,'?:'],[[7],[3,'showDetails']],[1,'transform: rotate(0deg);'],[1,'transform: rotate(180deg);']]])
Z([3,'https://p0.meituan.net/mpe/9b278258381186522d8994e2daaa0b0c534.png'])
Z([[9],[[8],'width',[1,'16rpx']],[[8],'height',[1,'16rpx']]])
Z(z[69])
Z([3,'coupon-details-des-text'])
Z([a,[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]])
Z([[6],[[7],[3,'current']],[3,'isExclusive']])
Z([3,'；不可和已勾选券叠加使用'])
Z([3,'详细说明'])
Z([[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'isAvailableCouponList']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]],[[2,'<='],[[6],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[3,'length']],[[7],[3,'ruleOrderItemDetailNums']]]]])
Z([a,z[84][1],z[84][2]])
Z(z[85])
Z(z[86])
Z([[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'MODE_MAP']],[3,'BUTTON']]])
Z([3,'coupon-btn-container'])
Z(z[52])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'btnLabel']],[[2,'||'],[[7],[3,'isUseValid']],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]]])
Z([3,'coupon-btn-wrap'])
Z([3,'onButtonTap'])
Z([a,[3,'coupon-btn g-text-4 g-font-bold '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'REC_COUPON']]]],[1,'btn-to-receive'],[1,'']]])
Z([a,[[6],[[7],[3,'current']],[3,'btnLabel']]])
Z([[6],[[7],[3,'current']],[3,'gatherTip']])
Z([a,[3,'coupon-gather-tip g-font-normal g-text-5 '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'current']],[3,'validType']],[1,1]],[1,'coupon-gather-tip-common'],[1,'coupon-validity-red']]])
Z([a,[[6],[[7],[3,'current']],[3,'gatherTip']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]]])
Z([3,'icon-image'])
Z([3,'https://p0.meituan.net/travelcube/2f466a983cde524c0ba8f90506bbe4311883.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'90rpx']]])
Z([[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,5]]])
Z(z[109])
Z([3,'https://p0.meituan.net/mpe/4274e53ad4a1e89a097c46b2e2212bf67549.png'])
Z(z[111])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,2]]]])
Z(z[109])
Z([3,'https://p0.meituan.net/travelcube/dfcd85d32d18f3a730bbaffd4b2a45dd1959.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'90rpx']]])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,3]]]])
Z(z[109])
Z([3,'https://p0.meituan.net/travelcube/91f693120ad89ea6881e12faf9a6d4191932.png'])
Z(z[119])
Z([[2,'&&'],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'MODE_MAP']],[3,'SELECT']]],[[6],[[7],[3,'current']],[3,'valid']]])
Z([3,'coupon-select'])
Z([[7],[3,'couponDisable']])
Z([3,'coupon-select-img'])
Z([3,'https://p0.meituan.net/mpe/d312203167c463739dce0b1fc71028b1901.png'])
Z([[7],[3,'couponSelected']])
Z(z[127])
Z([3,'https://p0.meituan.net/travelcube/2e435cc43577feeaba7b9000dcd8b1a85444.png'])
Z(z[127])
Z([3,'https://p0.meituan.net/mpe/4d4518b55c79ae1f9008f2a7c16feddb1149.png'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[7],[3,'isAvailableCouponList']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'VALID_NOUSE']]]]])
Z([3,'coupon-received-img'])
Z([3,'https://img.meituan.net/groceryapi/cc1f685d1da18764b7058f1e989683e18810.png'])
Z([[9],[[8],'width',[1,'81rpx']],[[8],'height',[1,'66rpx']]])
Z([[7],[3,'isGetMore']])
Z([3,'coupon-light-animation'])
Z([3,'https://p0.meituan.net/travelcube/aa4fe725e345d5f5cbf32edf4805e32722988.png'])
Z([[9],[[8],'width',[1,'245rpx']],[[8],'height',[1,'572rpx']]])
Z([[2,'&&'],[[7],[3,'showDetails']],[[2,'||'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]]])
Z([3,'coupon-text-common g-font-normal coupon-details g-text-5'])
Z([[2,'&&'],[[7],[3,'isAvailableCouponList']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]])
Z([a,z[89][1]])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[6],[[7],[3,'current']],[3,'ruleDetails']],[3,'length']]])
Z([[6],[[7],[3,'current']],[3,'ruleDetails']])
Z([[7],[3,'index']])
Z([3,'display: flex;'])
Z([a,[[6],[[7],[3,'item']],[3,'ruleDetail']]])
Z([[6],[[7],[3,'item']],[3,'validScopeBtnLabel']])
Z([3,'openCityScopePop'])
Z([3,'rule-scope g-text-5'])
Z([a,[[6],[[7],[3,'item']],[3,'validScopeBtnLabel']]])
Z([3,'https://p0.meituan.net/mpe/4baa05722fd6bba2b005a921aaa569a9531.png'])
Z(z[86])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]],[[6],[[7],[3,'current']],[3,'limit']]])
Z([3,'coupon-noway-reason-ab g-text-5 g-font-normal'])
Z([a,[3,'不可用原因：'],[[6],[[7],[3,'current']],[3,'limit']]])
Z([[2,'&&'],[[7],[3,'isUseGoodsCoupon']],[[7],[3,'isAvailableCouponList']]])
Z(z[67])
Z(z[102])
Z(z[5])
Z([[7],[3,'current']])
Z(z[148])
Z([[7],[3,'isUseValid']])
Z([[7],[3,'mode']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_5=true;
var x=['./asyncPackages/standardLanding/14a3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_5_1()
var xYG=_mz(z,'gfdd',['noData',-1,'bid',0,'bindmvReport',1],[],e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,2,e,s,gg)){oZG.wxVkey=1
var c2G=_mz(z,'view',['bind:tap',3,'class',1,'style',2],[],e,s,gg)
var a8G=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
_(c2G,a8G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,8,e,s,gg)){h3G.wxVkey=1
var t9G=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
_(h3G,t9G)
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,11,e,s,gg)){o4G.wxVkey=1
var e0G=_mz(z,'aebi',['class',12,'src',1,'webpConf',2],[],e,s,gg)
_(o4G,e0G)
}
var bAH=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oBH=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,19,e,s,gg)){xCH.wxVkey=1
var hGH=_mz(z,'aebi',['isBlockImg',-1,'class',20,'src',1,'webpConf',2],[],e,s,gg)
_(xCH,hGH)
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,23,e,s,gg)){oDH.wxVkey=1
var oHH=_mz(z,'aebi',['isBlockImg',-1,'class',24,'src',1,'webpConf',2],[],e,s,gg)
_(oDH,oHH)
}
var cIH=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,29,e,s,gg)){oJH.wxVkey=1
var tMH=_n('text')
_rz(z,tMH,'style',30,e,s,gg)
var eNH=_oz(z,31,e,s,gg)
_(tMH,eNH)
_(oJH,tMH)
}
var bOH=_mz(z,'text',['class',32,'style',1],[],e,s,gg)
var oPH=_oz(z,34,e,s,gg)
_(bOH,oPH)
_(cIH,bOH)
var lKH=_v()
_(cIH,lKH)
if(_oz(z,35,e,s,gg)){lKH.wxVkey=1
var xQH=_n('text')
_rz(z,xQH,'style',36,e,s,gg)
var oRH=_oz(z,37,e,s,gg)
_(xQH,oRH)
_(lKH,xQH)
}
var aLH=_v()
_(cIH,aLH)
if(_oz(z,38,e,s,gg)){aLH.wxVkey=1
var fSH=_n('text')
_rz(z,fSH,'style',39,e,s,gg)
var cTH=_oz(z,40,e,s,gg)
_(fSH,cTH)
_(aLH,fSH)
}
oJH.wxXCkey=1
lKH.wxXCkey=1
aLH.wxXCkey=1
_(oBH,cIH)
var fEH=_v()
_(oBH,fEH)
if(_oz(z,41,e,s,gg)){fEH.wxVkey=1
var hUH=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
var oVH=_oz(z,44,e,s,gg)
_(hUH,oVH)
_(fEH,hUH)
}
var cFH=_v()
_(oBH,cFH)
if(_oz(z,45,e,s,gg)){cFH.wxVkey=1
var cWH=_n('view')
_rz(z,cWH,'class',46,e,s,gg)
var oXH=_mz(z,'aebi',['src',47,'webpConf',1],[],e,s,gg)
_(cWH,oXH)
_(cFH,cWH)
}
xCH.wxXCkey=1
xCH.wxXCkey=3
oDH.wxXCkey=1
oDH.wxXCkey=3
fEH.wxXCkey=1
cFH.wxXCkey=1
cFH.wxXCkey=3
_(bAH,oBH)
var lYH=_n('view')
_rz(z,lYH,'class',49,e,s,gg)
var b3H=_n('view')
_rz(z,b3H,'class',50,e,s,gg)
var o4H=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var o6H=_n('view')
_rz(z,o6H,'class',53,e,s,gg)
var f7H=_oz(z,54,e,s,gg)
_(o6H,f7H)
_(o4H,o6H)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,55,e,s,gg)){x5H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',56,e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,57,e,s,gg)){h9H.wxVkey=1
var o0H=_oz(z,58,e,s,gg)
_(h9H,o0H)
var cAI=_mz(z,'ceic',['bindcountEnd',59,'couponStyle',1,'endTime',2,'isUseEndSeconds',3,'scene',4],[],e,s,gg)
_(h9H,cAI)
}
else if(_oz(z,64,e,s,gg)){h9H.wxVkey=2
var oBI=_oz(z,65,e,s,gg)
_(h9H,oBI)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
_(x5H,c8H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(b3H,o4H)
var lCI=_n('view')
_rz(z,lCI,'class',66,e,s,gg)
_(b3H,lCI)
var aDI=_mz(z,'view',['catch:tap',67,'class',1,'data-ruleOrderItemDetail',2],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,70,e,s,gg)){tEI.wxVkey=1
var eFI=_v()
_(tEI,eFI)
if(_oz(z,71,e,s,gg)){eFI.wxVkey=1
var bGI=_n('view')
var oHI=_v()
_(bGI,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_v()
_(cLI,oNI)
if(_oz(z,76,fKI,oJI,gg)){oNI.wxVkey=1
var cOI=_mz(z,'aebi',['catch:tap',77,'data-skuId',1,'externalStyle',2,'src',3,'webpConf',4],[],fKI,oJI,gg)
_(oNI,cOI)
}
oNI.wxXCkey=1
oNI.wxXCkey=3
return cLI
}
oHI.wxXCkey=4
_2z(z,74,xII,e,s,gg,oHI,'goodsItem','goodsIndex','goodsIndex')
_(eFI,bGI)
}
var oPI=_n('view')
_rz(z,oPI,'class',82,e,s,gg)
var lQI=_oz(z,83,e,s,gg)
_(oPI,lQI)
var aRI=_mz(z,'aebi',['externalStyle',84,'src',1,'webpConf',2],[],e,s,gg)
_(oPI,aRI)
_(tEI,oPI)
eFI.wxXCkey=1
eFI.wxXCkey=3
}
else{tEI.wxVkey=2
var tSI=_v()
_(tEI,tSI)
if(_oz(z,87,e,s,gg)){tSI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',88,e,s,gg)
var xWI=_oz(z,89,e,s,gg)
_(bUI,xWI)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,90,e,s,gg)){oVI.wxVkey=1
var oXI=_n('text')
var fYI=_oz(z,91,e,s,gg)
_(oXI,fYI)
_(oVI,oXI)
}
oVI.wxXCkey=1
_(tSI,bUI)
}
else{tSI.wxVkey=2
var cZI=_oz(z,92,e,s,gg)
_(tSI,cZI)
}
var eTI=_v()
_(tEI,eTI)
if(_oz(z,93,e,s,gg)){eTI.wxVkey=1
var h1I=_mz(z,'aebi',['externalStyle',94,'src',1,'webpConf',2],[],e,s,gg)
_(eTI,h1I)
}
tSI.wxXCkey=1
eTI.wxXCkey=1
eTI.wxXCkey=3
}
tEI.wxXCkey=1
tEI.wxXCkey=3
tEI.wxXCkey=3
_(b3H,aDI)
_(lYH,b3H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,97,e,s,gg)){aZH.wxVkey=1
var o2I=_mz(z,'view',['class',98,'style',1],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,100,e,s,gg)){c3I.wxVkey=1
var e8I=_n('view')
_rz(z,e8I,'class',101,e,s,gg)
var o0I=_mz(z,'view',['catch:tap',102,'class',1],[],e,s,gg)
var xAJ=_oz(z,104,e,s,gg)
_(o0I,xAJ)
_(e8I,o0I)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,105,e,s,gg)){b9I.wxVkey=1
var oBJ=_n('view')
_rz(z,oBJ,'class',106,e,s,gg)
var fCJ=_oz(z,107,e,s,gg)
_(oBJ,fCJ)
_(b9I,oBJ)
}
b9I.wxXCkey=1
_(c3I,e8I)
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,108,e,s,gg)){o4I.wxVkey=1
var cDJ=_mz(z,'aebi',['isBlockImg',-1,'class',109,'src',1,'webpConf',2],[],e,s,gg)
_(o4I,cDJ)
}
var l5I=_v()
_(o2I,l5I)
if(_oz(z,112,e,s,gg)){l5I.wxVkey=1
var hEJ=_mz(z,'aebi',['isBlockImg',-1,'class',113,'src',1,'webpConf',2],[],e,s,gg)
_(l5I,hEJ)
}
var a6I=_v()
_(o2I,a6I)
if(_oz(z,116,e,s,gg)){a6I.wxVkey=1
var oFJ=_mz(z,'aebi',['isBlockImg',-1,'class',117,'src',1,'webpConf',2],[],e,s,gg)
_(a6I,oFJ)
}
var t7I=_v()
_(o2I,t7I)
if(_oz(z,120,e,s,gg)){t7I.wxVkey=1
var cGJ=_mz(z,'aebi',['isBlockImg',-1,'class',121,'src',1,'webpConf',2],[],e,s,gg)
_(t7I,cGJ)
}
c3I.wxXCkey=1
o4I.wxXCkey=1
o4I.wxXCkey=3
l5I.wxXCkey=1
l5I.wxXCkey=3
a6I.wxXCkey=1
a6I.wxXCkey=3
t7I.wxXCkey=1
t7I.wxXCkey=3
_(aZH,o2I)
}
var t1H=_v()
_(lYH,t1H)
if(_oz(z,124,e,s,gg)){t1H.wxVkey=1
var oHJ=_n('view')
_rz(z,oHJ,'class',125,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,126,e,s,gg)){lIJ.wxVkey=1
var aJJ=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(lIJ,aJJ)
}
else if(_oz(z,129,e,s,gg)){lIJ.wxVkey=2
var tKJ=_mz(z,'image',['class',130,'src',1],[],e,s,gg)
_(lIJ,tKJ)
}
else{lIJ.wxVkey=3
var eLJ=_mz(z,'image',['class',132,'src',1],[],e,s,gg)
_(lIJ,eLJ)
}
lIJ.wxXCkey=1
lIJ.wxXCkey=3
lIJ.wxXCkey=3
lIJ.wxXCkey=3
_(t1H,oHJ)
}
var e2H=_v()
_(lYH,e2H)
if(_oz(z,134,e,s,gg)){e2H.wxVkey=1
var bMJ=_mz(z,'aebi',['isBlockImg',-1,'class',135,'src',1,'webpConf',2],[],e,s,gg)
_(e2H,bMJ)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
t1H.wxXCkey=1
t1H.wxXCkey=3
e2H.wxXCkey=1
e2H.wxXCkey=3
_(bAH,lYH)
_(c2G,bAH)
var c5G=_v()
_(c2G,c5G)
if(_oz(z,138,e,s,gg)){c5G.wxVkey=1
var oNJ=_n('view')
_rz(z,oNJ,'class',139,e,s,gg)
var xOJ=_mz(z,'aebi',['src',140,'webpConf',1],[],e,s,gg)
_(oNJ,xOJ)
_(c5G,oNJ)
}
var o6G=_v()
_(c2G,o6G)
if(_oz(z,142,e,s,gg)){o6G.wxVkey=1
var oPJ=_n('view')
_rz(z,oPJ,'class',143,e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,144,e,s,gg)){fQJ.wxVkey=1
var cRJ=_n('view')
var hSJ=_oz(z,145,e,s,gg)
_(cRJ,hSJ)
_(fQJ,cRJ)
}
else if(_oz(z,146,e,s,gg)){fQJ.wxVkey=2
var oTJ=_v()
_(fQJ,oTJ)
var cUJ=function(lWJ,oVJ,aXJ,gg){
var eZJ=_n('view')
_rz(z,eZJ,'style',149,lWJ,oVJ,gg)
var o2J=_n('view')
var x3J=_oz(z,150,lWJ,oVJ,gg)
_(o2J,x3J)
_(eZJ,o2J)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,151,lWJ,oVJ,gg)){b1J.wxVkey=1
var o4J=_mz(z,'view',['catch:tap',152,'class',1],[],lWJ,oVJ,gg)
var f5J=_oz(z,154,lWJ,oVJ,gg)
_(o4J,f5J)
var c6J=_mz(z,'aebi',['src',155,'webpConf',1],[],lWJ,oVJ,gg)
_(o4J,c6J)
_(b1J,o4J)
}
b1J.wxXCkey=1
b1J.wxXCkey=3
_(aXJ,eZJ)
return aXJ
}
oTJ.wxXCkey=4
_2z(z,147,cUJ,e,s,gg,oTJ,'item','index','{{index}}')
}
fQJ.wxXCkey=1
fQJ.wxXCkey=3
_(o6G,oPJ)
}
var l7G=_v()
_(c2G,l7G)
if(_oz(z,157,e,s,gg)){l7G.wxVkey=1
var h7J=_n('view')
_rz(z,h7J,'class',158,e,s,gg)
var o8J=_oz(z,159,e,s,gg)
_(h7J,o8J)
_(l7G,h7J)
}
h3G.wxXCkey=1
o4G.wxXCkey=1
o4G.wxXCkey=3
c5G.wxXCkey=1
c5G.wxXCkey=3
o6G.wxXCkey=1
o6G.wxXCkey=3
l7G.wxXCkey=1
_(oZG,c2G)
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,160,e,s,gg)){f1G.wxVkey=1
var c9J=_mz(z,'behg',['bind:clickDetails',161,'bind:onButtonTap',1,'couponStyle',2,'current',3,'index',4,'isUseValid',5,'mode',6],[],e,s,gg)
_(f1G,c9J)
}
oZG.wxXCkey=1
oZG.wxXCkey=3
f1G.wxXCkey=1
f1G.wxXCkey=3
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/14a3.wxml'] = [$gwx43_XC_5, './asyncPackages/standardLanding/14a3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/14a3.wxml'] = $gwx43_XC_5( './asyncPackages/standardLanding/14a3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/14a3.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/06f8.wxss"],".",[1],"coupon-item-container{background:#fff;border-radius:",[0,20],";margin:0 auto;overflow:hidden;position:relative;width:",[0,714],"}\n.",[1],"gray-bg-color{background:#fafafa}\n.",[1],"semi-circle{background:#f2f4f5;border-radius:50%;height:",[0,15],";left:",[0,186],";position:absolute;width:",[0,15],"}\n.",[1],"semi-circle-top{top:",[0,-7.5],";z-index:10}\n.",[1],"semi-circle-bottom{bottom:",[0,-7.5],";z-index:10}\n.",[1],"coupon-right-top-tag{position:absolute;right:0;top:0;z-index:10}\n.",[1],"coupon-right-top-tag-mark{opacity:.5}\n.",[1],"coupon-body{background:#fff;border-radius:",[0,20],";display:flex;height:",[0,198],";position:relative;width:",[0,714],"}\n.",[1],"coupon-invalid-mark{opacity:.5}\n.",[1],"coupon-left{align-items:center;border-radius:",[0,20],";display:flex;flex-direction:column;justify-content:center;width:",[0,194],"}\n.",[1],"coupon-name{left:",[0,4],";position:absolute;top:",[0,4],"}\n.",[1],"amount-info{color:#ff2d19;font-family:MTfin-number;font-size:",[0,34],";letter-spacing:0}\n.",[1],"price-int{font-size:",[0,60],"}\n.",[1],"amount-limit{color:#ff2d19;margin-top:",[0,6],"}\n.",[1],"coupon-right{display:flex;justify-content:space-between;position:relative;width:",[0,533],"}\n.",[1],"coupon-received-img{position:absolute;right:",[0,164],"}\n.",[1],"coupon-info{margin-left:",[0,20],"}\n.",[1],"coupon-info,.",[1],"coupon-info-b{display:flex;flex-direction:column}\n.",[1],"coupon-info-b{height:",[0,131],";justify-content:center;position:relative}\n.",[1],"coupon-line{background:#f0f1f2;height:",[0,1],";top:",[0,-16],";width:",[0,486],"}\n.",[1],"coupon-title{color:rgba(0,0,0,.9);font-size:",[0,28],";letter-spacing:0;line-height:",[0,40],";margin-bottom:",[0,2],"}\n.",[1],"available-coupon-title{margin-bottom:",[0,0],"}\n.",[1],"coupon-title-gray{color:#909399}\n.",[1],"coupon-validity{align-items:center;display:flex}\n.",[1],"coupon-text-common{color:#909399}\n.",[1],"coupon-validity-red{color:#ff2d19}\n.",[1],"coupon-details-des{color:#95989e;display:flex;justify-content:space-between;margin-top:",[0,18],";position:relative;width:",[0,486],"}\n.",[1],"coupon-details-des-text{margin-right:",[0,29],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,433],"}\n.",[1],"coupon-details{margin:0 ",[0,24]," ",[0,12],"}\n.",[1],"rule-scope{color:rgba(0,0,0,.9);margin-left:",[0,6],"}\n.",[1],"coupon-btn-container{align-items:center;display:flex;height:",[0,131],";position:absolute;right:0;z-index:10}\n.",[1],"addon-info{color:#ff2d19;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;letter-spacing:0;position:absolute;right:",[0,24],";top:",[0,96],"}\n.",[1],"coupon-btn-wrap{align-items:flex-end;display:flex;flex-direction:column}\n.",[1],"coupon-btn{background:linear-gradient(-45deg,#ffcf4d,#fee34d);border-radius:",[0,28],";color:rgba(0,0,0,.9);height:",[0,54],";letter-spacing:0;line-height:",[0,56],";margin-right:",[0,24],";text-align:center;width:",[0,128],"}\n.",[1],"coupon-gather-tip{margin:",[0,4]," ",[0,24]," ",[0,-34]," ",[0,0],";text-align:center}\n.",[1],"coupon-gather-tip-common{color:#909399;width:",[0,128],"}\n.",[1],"btn-to-receive{background:linear-gradient(-45deg,#ff2d19,#ff6619);color:#fff}\n.",[1],"icon-image{margin-right:",[0,24],"}\n.",[1],"coupon-noway-reason-ab{color:rgba(0,0,0,.9);letter-spacing:0;margin:",[0,12]," ",[0,24],"}\n.",[1],"gray-color{color:#909399}\n.",[1],"coupon-select{position:absolute;right:",[0,25],";top:",[0,45.5],";z-index:11}\n.",[1],"coupon-select-img{display:block;height:",[0,44],";width:",[0,44],"}\n.",[1],"goods-look-rule{height:",[0,80],";line-height:",[0,80],"}\n.",[1],"lotterCoupon{animation-duration:.6s;animation-fill-mode:forwards;animation-name:lotteryCouponAnimation;animation-timing-function:linear}\n@keyframes lotteryCouponAnimation{0%{transform:scale(1)}\n40%{transform:scale(1.03)}\n67%{transform:scale(1)}\n87%{transform:scale(1.01)}\nto{transform:scale(1)}\n}.",[1],"coupon-light-animation{animation-duration:.92s;animation-fill-mode:forwards;animation-name:couponLightAnimation;animation-timing-function:linear;height:",[0,572],";left:",[0,-200],";position:absolute;top:",[0,-218],";width:",[0,245],";z-index:99}\n@keyframes couponLightAnimation{0%{left:",[0,0],"}\nto{left:",[0,835],"}\n}.",[1],"coupon-left-mask{height:",[0,198],";left:",[0,0],";position:absolute;top:",[0,0],";width:",[0,714],"}\n",],undefined,{path:"./asyncPackages/standardLanding/14a3.wxss"});
}$gwx43_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_6 || [];
function gz$gwx43_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'source-layer-mask'])
Z([[2,'?:'],[[7],[3,'animationStart']],[[12],[[6],[[7],[3,'mtools']],[3,'animationHandle']],[[5],[[5],[[7],[3,'layerShow']]],[[6],[[7],[3,'layerInfo']],[3,'direction']]]],[[12],[[6],[[7],[3,'mtools']],[3,'animationInit']],[[5],[[6],[[7],[3,'layerInfo']],[3,'direction']]]]])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'source-layer-box'])
Z([a,[3,'margin-top: '],[[2,'+'],[[12],[[6],[[7],[3,'mtools']],[3,'getTopOrBottomHeight']],[[5],[[5],[[5],[[5],[[5],[[5],[[6],[[7],[3,'layerInfo']],[3,'direction']]],[[7],[3,'hasTabBar']]],[[7],[3,'isWXMT']]],[[7],[3,'navHeight']]],[[7],[3,'bottomSafeAreaHeight']]],[[7],[3,'sourcePositionConfig']]]],[1,'rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_6=true;
var x=['./asyncPackages/standardLanding/1d18.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_6_1()
var lAK=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aBK=_mz(z,'view',['bind:touchend',2,'bind:touchstart',1,'catch:touchmove',2,'class',3,'style',4],[],e,s,gg)
var tCK=_n('slot')
_(aBK,tCK)
_(lAK,aBK)
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = [$gwx43_XC_6, './asyncPackages/standardLanding/1d18.wxml'];else __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = $gwx43_XC_6( './asyncPackages/standardLanding/1d18.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/1d18.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/9a65.wxss"],".",[1],"source-layer-mask{border-radius:0 0 ",[0,30]," ",[0,30],";position:fixed;width:100%;z-index:101}\n.",[1],"source-layer-box{box-sizing:border-box}\n",],undefined,{path:"./asyncPackages/standardLanding/1d18.wxss"});
}$gwx43_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_7 || [];
function gz$gwx43_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-container'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'quanyi']]])
Z([[9],[[8],'width',[1,'546rpx']],[[8],'height',[1,'74rpx']]])
Z([3,'takeCoupon'])
Z([3,'top-content'])
Z([[2,'?:'],[[7],[3,'isShowTwoCoupon']],[[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgshang2']]],[[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgshang1']]]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'213rpx']]])
Z([[7],[3,'isShowTwoCoupon']])
Z([3,'cover center'])
Z([3,'center top-content-left'])
Z([3,'color: #EB1613;'])
Z([3,'badge-1'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'badge1']]])
Z([[9],[[8],'width',[1,'151rpx']],[[8],'height',[1,'30rpx']]])
Z([3,'badge-msg cover'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'suo']]])
Z([3,'margin: 0 7rpx 0 10rpx'])
Z([[9],[[8],'width',[1,'20rpx']],[[8],'height',[1,'20rpx']]])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'badge1']]])
Z([3,'center cash'])
Z([3,'cash-symbol'])
Z([3,'¥'])
Z([3,'cash-number'])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'amount1']]])
Z([3,'bottom-info center'])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'maintitle1']]])
Z([3,'center top-content-right'])
Z([3,'color: #00A811;'])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'amount2']]])
Z([3,'badge-2'])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'badge2']]])
Z(z[38])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'weixin_icon']]])
Z([3,'margin: 2rpx 6rpx 0 0;'])
Z([[9],[[8],'width',[1,'26rpx']],[[8],'height',[1,'26rpx']]])
Z([a,[[6],[[7],[3,'allReturnCoupon']],[3,'maintitle2']]])
Z([3,'cover'])
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'activityType']],[1,2]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z([a,z[32][1]])
Z([3,'coupon-content'])
Z([3,'coupon-symbol'])
Z(z[35])
Z([3,'coupon-number'])
Z(z[55])
Z([a,z[37][1]])
Z([a,[[6],[[7],[3,'coupon']],[3,'price']]])
Z([3,'coupon-right'])
Z([3,'coupon-right-top'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'popData']],[3,'activityType']],[1,2]],[1,'全场下单返券'],[1,'限时新人奖励']]])
Z([[2,'!'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'rewardType']],[1,2]]])
Z([3,'coupon-right-bottom'])
Z([a,[[2,'||'],[[6],[[7],[3,'allReturnCoupon']],[3,'subTitle1']],[[2,'+'],[[2,'+'],[1,'满'],[[6],[[7],[3,'coupon']],[3,'priceLimitValue']]],[1,'元直接使用']]]])
Z(z[75])
Z([a,[[6],[[7],[3,'coupon']],[3,'limit']]])
Z([3,'bottom-content'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgxia']]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'440rpx']]])
Z(z[54])
Z([3,'fixed-text center'])
Z([3,'还有上百款新人专享品'])
Z(z[17])
Z([3,'sku-container center'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'sku'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,2]],[1,'margin-right: 0;'],[1,'']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'gifPicUrl']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'162rpx']],[[8],'height',[1,'162rpx']]])
Z([3,'sku-price center'])
Z([3,'font-size: 30rpx;padding-bottom: 1rpx;margin-right:4rpx;'])
Z(z[35])
Z([3,'font-size: 36rpx;'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]]]])
Z(z[17])
Z([3,'pop-btn center'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijiqianggou']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_7=true;
var x=['./asyncPackages/standardLanding/20cf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_7_1()
var bEK=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oFK=_n('view')
_rz(z,oFK,'class',14,e,s,gg)
var xGK=_mz(z,'aebi',['src',15,'webpConf',1],[],e,s,gg)
_(oFK,xGK)
var oHK=_mz(z,'view',['bind:tap',17,'class',1],[],e,s,gg)
var cJK=_mz(z,'aebi',['src',19,'webpConf',1],[],e,s,gg)
_(oHK,cJK)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,21,e,s,gg)){fIK.wxVkey=1
var hKK=_n('view')
_rz(z,hKK,'class',22,e,s,gg)
var oLK=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var cMK=_n('view')
_rz(z,cMK,'class',25,e,s,gg)
var oNK=_mz(z,'aebi',['src',26,'webpConf',1],[],e,s,gg)
_(cMK,oNK)
var lOK=_n('view')
_rz(z,lOK,'class',28,e,s,gg)
var aPK=_mz(z,'aebi',['src',29,'style',1,'webpConf',2],[],e,s,gg)
_(lOK,aPK)
var tQK=_oz(z,32,e,s,gg)
_(lOK,tQK)
_(cMK,lOK)
_(oLK,cMK)
var eRK=_n('view')
_rz(z,eRK,'class',33,e,s,gg)
var bSK=_n('view')
_rz(z,bSK,'class',34,e,s,gg)
var oTK=_oz(z,35,e,s,gg)
_(bSK,oTK)
_(eRK,bSK)
var xUK=_n('view')
_rz(z,xUK,'class',36,e,s,gg)
var oVK=_oz(z,37,e,s,gg)
_(xUK,oVK)
_(eRK,xUK)
_(oLK,eRK)
var fWK=_n('view')
_rz(z,fWK,'class',38,e,s,gg)
var cXK=_oz(z,39,e,s,gg)
_(fWK,cXK)
_(oLK,fWK)
_(hKK,oLK)
var hYK=_mz(z,'view',['class',40,'style',1],[],e,s,gg)
var oZK=_n('view')
_rz(z,oZK,'class',42,e,s,gg)
var c1K=_n('view')
_rz(z,c1K,'class',43,e,s,gg)
var o2K=_oz(z,44,e,s,gg)
_(c1K,o2K)
_(oZK,c1K)
var l3K=_n('view')
_rz(z,l3K,'class',45,e,s,gg)
var a4K=_oz(z,46,e,s,gg)
_(l3K,a4K)
var t5K=_n('view')
_rz(z,t5K,'class',47,e,s,gg)
var e6K=_oz(z,48,e,s,gg)
_(t5K,e6K)
_(l3K,t5K)
_(oZK,l3K)
_(hYK,oZK)
var b7K=_n('view')
_rz(z,b7K,'class',49,e,s,gg)
var o8K=_mz(z,'aebi',['src',50,'style',1,'webpConf',2],[],e,s,gg)
_(b7K,o8K)
var x9K=_oz(z,53,e,s,gg)
_(b7K,x9K)
_(hYK,b7K)
_(hKK,hYK)
_(fIK,hKK)
}
else{fIK.wxVkey=2
var o0K=_n('view')
_rz(z,o0K,'class',54,e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,55,e,s,gg)){fAL.wxVkey=1
var cBL=_n('view')
_rz(z,cBL,'class',56,e,s,gg)
var hCL=_mz(z,'aebi',['src',57,'webpConf',1],[],e,s,gg)
_(cBL,hCL)
var oDL=_n('view')
_rz(z,oDL,'class',59,e,s,gg)
var cEL=_mz(z,'aebi',['src',60,'style',1,'webpConf',2],[],e,s,gg)
_(oDL,cEL)
var oFL=_oz(z,63,e,s,gg)
_(oDL,oFL)
_(cBL,oDL)
_(fAL,cBL)
}
var lGL=_n('view')
_rz(z,lGL,'class',64,e,s,gg)
var aHL=_n('view')
_rz(z,aHL,'class',65,e,s,gg)
var tIL=_oz(z,66,e,s,gg)
_(aHL,tIL)
_(lGL,aHL)
var eJL=_n('view')
_rz(z,eJL,'class',67,e,s,gg)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,68,e,s,gg)){bKL.wxVkey=1
var oLL=_oz(z,69,e,s,gg)
_(bKL,oLL)
}
else{bKL.wxVkey=2
var xML=_oz(z,70,e,s,gg)
_(bKL,xML)
}
bKL.wxXCkey=1
_(lGL,eJL)
var oNL=_n('view')
_rz(z,oNL,'class',71,e,s,gg)
var cPL=_n('view')
_rz(z,cPL,'class',72,e,s,gg)
var hQL=_oz(z,73,e,s,gg)
_(cPL,hQL)
_(oNL,cPL)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,74,e,s,gg)){fOL.wxVkey=1
var oRL=_n('view')
_rz(z,oRL,'class',75,e,s,gg)
var cSL=_oz(z,76,e,s,gg)
_(oRL,cSL)
_(fOL,oRL)
}
else{fOL.wxVkey=2
var oTL=_n('view')
_rz(z,oTL,'class',77,e,s,gg)
var lUL=_oz(z,78,e,s,gg)
_(oTL,lUL)
_(fOL,oTL)
}
fOL.wxXCkey=1
_(lGL,oNL)
_(o0K,lGL)
fAL.wxXCkey=1
fAL.wxXCkey=3
_(fIK,o0K)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
fIK.wxXCkey=3
_(oFK,oHK)
var aVL=_n('view')
_rz(z,aVL,'class',79,e,s,gg)
var tWL=_mz(z,'aebi',['src',80,'webpConf',1],[],e,s,gg)
_(aVL,tWL)
var eXL=_n('view')
_rz(z,eXL,'class',82,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',83,e,s,gg)
var oZL=_oz(z,84,e,s,gg)
_(bYL,oZL)
_(eXL,bYL)
var x1L=_mz(z,'view',['bind:tap',85,'class',1],[],e,s,gg)
var o2L=_n('view')
var f3L=_v()
_(o2L,f3L)
var c4L=function(o6L,h5L,c7L,gg){
var l9L=_mz(z,'view',['class',88,'style',1],[],o6L,h5L,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,90,o6L,h5L,gg)){a0L.wxVkey=1
var tAM=_mz(z,'aebi',['src',91,'webpConf',1],[],o6L,h5L,gg)
_(a0L,tAM)
var eBM=_n('view')
_rz(z,eBM,'class',93,o6L,h5L,gg)
var bCM=_n('text')
_rz(z,bCM,'style',94,o6L,h5L,gg)
var oDM=_oz(z,95,o6L,h5L,gg)
_(bCM,oDM)
_(eBM,bCM)
var xEM=_n('text')
_rz(z,xEM,'style',96,o6L,h5L,gg)
var oFM=_oz(z,97,o6L,h5L,gg)
_(xEM,oFM)
_(eBM,xEM)
_(a0L,eBM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
_(c7L,l9L)
return c7L
}
f3L.wxXCkey=4
_2z(z,87,c4L,e,s,gg,f3L,'item','index','')
_(x1L,o2L)
_(eXL,x1L)
var fGM=_mz(z,'view',['bind:tap',98,'class',1],[],e,s,gg)
var cHM=_mz(z,'aebi',['src',100,'webpConf',1],[],e,s,gg)
_(fGM,cHM)
_(eXL,fGM)
_(aVL,eXL)
_(oFK,aVL)
_(bEK,oFK)
_(r,bEK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/20cf.wxml'] = [$gwx43_XC_7, './asyncPackages/standardLanding/20cf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/20cf.wxml'] = $gwx43_XC_7( './asyncPackages/standardLanding/20cf.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/20cf.wxss'] = setCssToHead([".",[1],"pop-container{align-items:center;display:flex;flex-direction:column;font-size:0;margin-top:",[0,64],";position:relative}\n.",[1],"center{display:flex;justify-content:center;width:100%}\n.",[1],"top-content-left,.",[1],"top-content-right{box-sizing:border-box;flex-direction:column;height:100%;width:50%}\n.",[1],"cash{height:",[0,62],";margin-top:",[0,82],"}\n.",[1],"cash,.",[1],"coupon-content{align-items:flex-end;font-family:MTfin-number}\n.",[1],"coupon-content{color:#eb1613;display:flex;height:",[0,94],";left:50%;position:absolute;top:",[0,86],";transform:translateX(-50%)}\n.",[1],"coupon-symbol{font-size:",[0,42],";line-height:",[0,44],";padding-bottom:",[0,12],"}\n.",[1],"coupon-number{font-size:",[0,90],";line-height:",[0,94],"}\n.",[1],"coupon-right{display:flex;flex:1 1 auto;flex-direction:column;height:100%;margin-left:",[0,40],"}\n.",[1],"coupon-right-top{color:#f20000;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;margin-bottom:",[0,8],";white-space:nowrap}\n.",[1],"coupon-right-bottom{color:#909399;font-size:",[0,28],";font-weight:400;white-space:nowrap}\n.",[1],"badge-1{left:",[0,35],";overflow:hidden;position:absolute;text-overflow:ellipsis;top:",[0,46],";white-space:nowrap}\n.",[1],"badge-msg{align-items:center;color:#fff;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500}\n.",[1],"badge-2{border:",[0,1]," solid #00a811;border-radius:",[0,8],";box-sizing:border-box;color:#00a811;font-size:",[0,22],";font-weight:400;height:",[0,30],";line-height:",[0,30],";padding:0 ",[0,4],";position:absolute;right:",[0,-66],";top:0}\n.",[1],"cash-symbol{font-size:",[0,32],";line-height:",[0,33],";padding-bottom:",[0,6],"}\n.",[1],"cash-number{font-size:",[0,60],";line-height:",[0,62],";position:relative}\n.",[1],"bottom-info{font-size:",[0,26],";font-weight:400;margin-top:",[0,14],"}\n.",[1],"top-content-left{padding-left:",[0,36],"}\n.",[1],"top-content-right{padding-right:",[0,36],"}\n.",[1],"bottom-content,.",[1],"top-content{position:relative}\n.",[1],"cover{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"fixed-text{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;margin-top:",[0,34],"}\n.",[1],"sku-container{font-size:0;height:",[0,162],";margin-top:",[0,20],"}\n.",[1],"sku{background:#fff;border-radius:",[0,12],";display:inline-block;margin-right:",[0,20],";overflow:hidden;position:relative}\n.",[1],"sku-price{align-items:center;background:#fef2ba;border-radius:0 0 ",[0,10]," ",[0,12],";bottom:0;color:#f20000;font-family:MTfin-number;height:",[0,44],";left:0;position:absolute}\n.",[1],"pop-btn{margin-top:",[0,30],";position:relative}\n.",[1],"pop-btn-text{align-items:center;box-sizing:border-box;color:#f20000;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,42],";font-weight:600;justify-content:center;padding-bottom:",[0,14],"}\n",],undefined,{path:"./asyncPackages/standardLanding/20cf.wxss"});
}$gwx43_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_8 || [];
function gz$gwx43_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'pop-container'])
Z([3,'animate-container'])
Z([[2,'?:'],[[7],[3,'isShowCoupon']],[1,'opacity: 0'],[1,'opacity: 1']])
Z([3,'item-center'])
Z([3,'onGifLoad'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'ani_gift']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'360rpx']],[[8],'height',[1,'532rpx']]])
Z(z[8])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'ani_title']]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'140rpx']]])
Z([3,'coupon-all'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isShowCoupon']]],[1,'transform: scale(0);'],[1,'transform: scale(1);']])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'quanbg']]])
Z([[9],[[8],'width',[1,'100%']],[[8],'height',[1,'100%']]])
Z([3,'pop-content cover'])
Z([3,'pop-title center'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'title']]])
Z([3,'limit center'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'rewardType']],[1,1]])
Z(z[23])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'reduceType']],[1,2]])
Z([a,[3,'最高可抵扣'],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'priceLimitValue']],[3,'元']])
Z([[2,'==='],[[12],[[7],[3,'Number']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'priceLimitValue']]]],[1,0]])
Z([3,'全场下单立减'])
Z([a,[3,'实付满'],z[26][2],[3,'元减']])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'limit']]])
Z([3,'price center'])
Z([3,'price-count'])
Z([3,'wrap integer'])
Z([[2,'?:'],[[7],[3,'dataReady']],[[2,'+'],[[2,'+'],[1,'transform: translateY(calc(-166rpx * '],[[2,'-'],[[6],[[7],[3,'integers']],[3,'length']],[1,1]]],[1,'));']],[1,'']])
Z([[7],[3,'integers']])
Z([3,'*this'])
Z([3,'num'])
Z([a,[[7],[3,'item']]])
Z([[6],[[7],[3,'decimals']],[3,'length']])
Z([3,'font-size: 160rpx;line-height: 166rpx;'])
Z([3,'.'])
Z([3,'wrap decimal'])
Z([[2,'?:'],[[7],[3,'dataReady']],[[2,'+'],[[2,'+'],[1,'transform: translateY(calc(-166rpx * '],[[2,'-'],[[6],[[7],[3,'decimals']],[3,'length']],[1,1]]],[1,'));']],[1,'']])
Z([[7],[3,'decimals']])
Z(z[36])
Z(z[37])
Z([a,z[38][1]])
Z([3,'price-text'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'reduceType']],[1,2]],[1,'折'],[1,'元']]])
Z([3,'takeCoupon'])
Z([3,'pop-btn center'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijilingqu']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'480rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_8=true;
var x=['./asyncPackages/standardLanding/2635.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_8_1()
var oJM=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var cKM=_n('view')
_rz(z,cKM,'class',5,e,s,gg)
var oLM=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var lMM=_n('view')
_rz(z,lMM,'class',8,e,s,gg)
var aNM=_mz(z,'aebi',['bindload',9,'src',1,'webpConf',2],[],e,s,gg)
_(lMM,aNM)
_(oLM,lMM)
var tOM=_n('view')
_rz(z,tOM,'class',12,e,s,gg)
var ePM=_mz(z,'aebi',['src',13,'webpConf',1],[],e,s,gg)
_(tOM,ePM)
_(oLM,tOM)
_(cKM,oLM)
var bQM=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oRM=_mz(z,'aebi',['src',17,'webpConf',1],[],e,s,gg)
_(bQM,oRM)
var xSM=_n('view')
_rz(z,xSM,'class',19,e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',20,e,s,gg)
var fUM=_oz(z,21,e,s,gg)
_(oTM,fUM)
_(xSM,oTM)
var cVM=_n('view')
_rz(z,cVM,'class',22,e,s,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,23,e,s,gg)){hWM.wxVkey=1
var oXM=_v()
_(hWM,oXM)
if(_oz(z,24,e,s,gg)){oXM.wxVkey=1
var cYM=_v()
_(oXM,cYM)
if(_oz(z,25,e,s,gg)){cYM.wxVkey=1
var oZM=_oz(z,26,e,s,gg)
_(cYM,oZM)
}
else{cYM.wxVkey=2
var l1M=_v()
_(cYM,l1M)
if(_oz(z,27,e,s,gg)){l1M.wxVkey=1
var a2M=_oz(z,28,e,s,gg)
_(l1M,a2M)
}
else{l1M.wxVkey=2
var t3M=_oz(z,29,e,s,gg)
_(l1M,t3M)
}
l1M.wxXCkey=1
}
cYM.wxXCkey=1
}
oXM.wxXCkey=1
}
else{hWM.wxVkey=2
var e4M=_oz(z,30,e,s,gg)
_(hWM,e4M)
}
hWM.wxXCkey=1
_(xSM,cVM)
var b5M=_n('view')
_rz(z,b5M,'class',31,e,s,gg)
var o6M=_n('view')
_rz(z,o6M,'class',32,e,s,gg)
var o8M=_mz(z,'view',['class',33,'style',1],[],e,s,gg)
var f9M=_v()
_(o8M,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_n('view')
_rz(z,lEN,'class',37,oBN,hAN,gg)
var aFN=_oz(z,38,oBN,hAN,gg)
_(lEN,aFN)
_(cCN,lEN)
return cCN
}
f9M.wxXCkey=2
_2z(z,35,c0M,e,s,gg,f9M,'item','index','*this')
_(o6M,o8M)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,39,e,s,gg)){x7M.wxVkey=1
var tGN=_n('view')
_rz(z,tGN,'style',40,e,s,gg)
var eHN=_oz(z,41,e,s,gg)
_(tGN,eHN)
_(x7M,tGN)
var bIN=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
var oJN=_v()
_(bIN,oJN)
var xKN=function(fMN,oLN,cNN,gg){
var oPN=_n('view')
_rz(z,oPN,'class',46,fMN,oLN,gg)
var cQN=_oz(z,47,fMN,oLN,gg)
_(oPN,cQN)
_(cNN,oPN)
return cNN
}
oJN.wxXCkey=2
_2z(z,44,xKN,e,s,gg,oJN,'item','index','*this')
_(x7M,bIN)
}
x7M.wxXCkey=1
_(b5M,o6M)
var oRN=_n('view')
_rz(z,oRN,'class',48,e,s,gg)
var lSN=_oz(z,49,e,s,gg)
_(oRN,lSN)
_(b5M,oRN)
_(xSM,b5M)
var aTN=_mz(z,'view',['bind:tap',50,'class',1],[],e,s,gg)
var tUN=_mz(z,'aebi',['src',52,'webpConf',1],[],e,s,gg)
_(aTN,tUN)
_(xSM,aTN)
_(bQM,xSM)
_(cKM,bQM)
_(oJM,cKM)
_(r,oJM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2635.wxml'] = [$gwx43_XC_8, './asyncPackages/standardLanding/2635.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2635.wxml'] = $gwx43_XC_8( './asyncPackages/standardLanding/2635.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/2635.wxss'] = setCssToHead([".",[1],"pop-container{align-items:center;display:flex;height:",[0,692],";justify-content:center;margin-top:",[0,54],";position:relative;width:",[0,570],"}\n.",[1],"animate-container{align-items:center;display:flex;flex-direction:column;transition:opacity .2s}\n.",[1],"item-center{left:50%;position:absolute;top:0;transform:translateX(-50%)}\n.",[1],"coupon-all{height:100%;overflow:hidden;position:relative;transition:transform .45s cubic-bezier(.5,1.5,.65,1);width:100%}\n.",[1],"center{display:flex;justify-content:center;width:100%}\n.",[1],"cover{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"pop-content{color:#f20000}\n.",[1],"limit{font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;margin-top:",[0,98],"}\n.",[1],"price{align-items:flex-end;color:#eb1613;display:flex;height:",[0,166],";margin-top:",[0,26],"}\n.",[1],"price .",[1],"price-count{display:flex;overflow:hidden}\n.",[1],"price .",[1],"price-count,.",[1],"price .",[1],"price-count .",[1],"wrap{font-family:MTfin-number;font-size:",[0,200],";height:",[0,166],";line-height:",[0,166],"}\n.",[1],"price .",[1],"price-count .",[1],"wrap{transform:translateY(0)}\n.",[1],"price .",[1],"price-count .",[1],"integer{text-align:right;transition:transform .8s ease;transition-delay:.3s}\n.",[1],"price .",[1],"price-count .",[1],"decimal{text-align:left;transition:transform 1s ease;transition-delay:.3s}\n.",[1],"price .",[1],"price-count .",[1],"num{font-size:",[0,160],";height:",[0,166],";line-height:",[0,166],";margin-left:",[0,4],"}\n.",[1],"price .",[1],"price-text{font-family:PingFangSC-Semibold;font-size:",[0,96],";font-weight:600;margin-left:",[0,4],"}\n.",[1],"pop-count-down{margin-top:",[0,12],";width:100%}\n.",[1],"countdown-container,.",[1],"pop-count-down{display:flex;height:",[0,48],";justify-content:center}\n.",[1],"countdown-container{align-items:center;background:#fffdf0;border:",[0,1]," solid #ffd1a6;border-radius:",[0,6],";box-sizing:border-box;width:",[0,53],"}\n.",[1],"countdown-divider{margin:0 ",[0,4],"}\n.",[1],"countdown-suffix{color:#f20000;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;margin-left:",[0,8],"}\n.",[1],"pop-btn{margin-top:",[0,70],";position:relative}\n.",[1],"pop-btn-text{align-items:center;box-sizing:border-box;display:flex;font-size:",[0,42],";justify-content:center;padding-bottom:",[0,16],"}\n.",[1],"pop-btn-text,.",[1],"pop-title{color:#fff;font-family:PingFangSC-Semibold;font-weight:600}\n.",[1],"pop-title{font-size:",[0,48],";margin-top:",[0,46],";text-align:center;width:100%}\n",],undefined,{path:"./asyncPackages/standardLanding/2635.wxss"});
}$gwx43_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_9 || [];
function gz$gwx43_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'922rpx']]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([3,'bgImg'])
Z([3,'static-conatiner'])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
Z(z[9])
Z([3,'pop-btn'])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_9=true;
var x=['./asyncPackages/standardLanding/29c5.wxml','./d3a8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_9_1()
var bWN=e_[x[0]].i
_ai(bWN,x[1],e_,x[0],1,1)
var oXN=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var xYN=_n('view')
_rz(z,xYN,'class',5,e,s,gg)
var oZN=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(xYN,oZN)
var f1N=_mz(z,'view',['bindtap',9,'class',1,'data-from',2],[],e,s,gg)
_(xYN,f1N)
var c2N=_n('view')
_rz(z,c2N,'class',12,e,s,gg)
var h3N=_v()
_(c2N,h3N)
var o4N=function(o6N,c5N,l7N,gg){
var t9N=_v()
_(l7N,t9N)
var e0N=_oz(z,16,o6N,c5N,gg)
var bAO=_gd(x[0],e0N,e_,d_)
if(bAO){
var oBO=_1z(z,15,o6N,c5N,gg) || {}
var cur_globalf=gg.f
t9N.wxXCkey=3
bAO(oBO,oBO,t9N,gg)
gg.f=cur_globalf
}
else _w(e0N,x[0],1,488)
return l7N
}
h3N.wxXCkey=2
_2z(z,14,o4N,e,s,gg,h3N,'item','index','')
_(xYN,c2N)
var xCO=_mz(z,'view',['bindtap',17,'class',1,'data-from',2],[],e,s,gg)
_(xYN,xCO)
_(oXN,xYN)
_(r,oXN)
bWN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/29c5.wxml'] = [$gwx43_XC_9, './asyncPackages/standardLanding/29c5.wxml'];else __wxAppCode__['asyncPackages/standardLanding/29c5.wxml'] = $gwx43_XC_9( './asyncPackages/standardLanding/29c5.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/29c5.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex:none;justify-content:center;width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{height:",[0,798],";margin-top:",[0,-798],";width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"static-conatiner{align-content:space-between;background-color:#fff;border-radius:",[0,24],";flex-wrap:wrap;height:",[0,492],";justify-content:space-between;margin-top:",[0,-658],";padding:",[0,12],";width:",[0,528],"}\n.",[1],"middle,.",[1],"static-conatiner{display:flex;position:relative}\n.",[1],"middle{height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;margin-top:",[0,24],";position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/29c5.wxss"});
}$gwx43_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_10 || [];
function gz$gwx43_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calCloseBtnStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBasePop']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z(z[4])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBGImgType']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBgImgStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[[6],[[7],[3,'popType']],[3,'ANIMATION']]])
Z(z[11])
Z([3,'middle'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calPopContentStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'middle-item'])
Z([[10],[[9],[[9],[[9],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]],[[8],'itemStyle',[[12],[[6],[[7],[3,'tool']],[3,'calNewItemStyle']],[[5],[[5],[[5],[[5],[[7],[3,'current']]],[[6],[[7],[3,'popData']],[3,'skuBaseList']]],[[7],[3,'index']]],[[7],[3,'scroll2Left']]]]]],[[8],'index',[[7],[3,'index']]]],[[8],'sku',[[7],[3,'item']]]]])
Z([3,'skuCard'])
Z(z[11])
Z([3,'static-conatiner'])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[10],[[9],[[9],[[9],[[8],'isRow',[[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[1,1]]],[[8],'sku',[[7],[3,'item']]]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]]]])
Z(z[22])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[1,1]]])
Z([3,'sku-line'])
Z(z[11])
Z([3,'pop-btn'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBtnStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_10=true;
var x=['./asyncPackages/standardLanding/2bb2.wxml','./6497.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_10_1()
var fEO=e_[x[0]].i
_ai(fEO,x[1],e_,x[0],1,1)
var cFO=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'containerStyle',1,'show',2,'showCloseButton',3,'type',4],[],e,s,gg)
var hGO=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var cIO=_mz(z,'aebi',['isBlockImg',8,'src',1,'webpConf',2],[],e,s,gg)
_(hGO,cIO)
var oJO=_mz(z,'view',['bindtap',11,'class',1,'style',2],[],e,s,gg)
_(hGO,oJO)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,14,e,s,gg)){oHO.wxVkey=1
var lKO=_mz(z,'view',['bindtap',15,'class',1,'style',2],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
var tMO=function(bOO,eNO,oPO,gg){
var oRO=_n('view')
_rz(z,oRO,'class',20,bOO,eNO,gg)
var fSO=_v()
_(oRO,fSO)
var cTO=_oz(z,22,bOO,eNO,gg)
var hUO=_gd(x[0],cTO,e_,d_)
if(hUO){
var oVO=_1z(z,21,bOO,eNO,gg) || {}
var cur_globalf=gg.f
fSO.wxXCkey=3
hUO(oVO,oVO,fSO,gg)
gg.f=cur_globalf
}
else _w(cTO,x[0],1,820)
_(oPO,oRO)
return oPO
}
aLO.wxXCkey=2
_2z(z,19,tMO,e,s,gg,aLO,'item','index','')
_(oHO,lKO)
}
else{oHO.wxVkey=2
var cWO=_mz(z,'view',['bindtap',23,'class',1,'style',2],[],e,s,gg)
var oXO=_v()
_(cWO,oXO)
var lYO=function(t1O,aZO,e2O,gg){
var x5O=_v()
_(e2O,x5O)
var o6O=_oz(z,29,t1O,aZO,gg)
var f7O=_gd(x[0],o6O,e_,d_)
if(f7O){
var c8O=_1z(z,28,t1O,aZO,gg) || {}
var cur_globalf=gg.f
x5O.wxXCkey=3
f7O(c8O,c8O,x5O,gg)
gg.f=cur_globalf
}
else _w(o6O,x[0],1,1230)
var o4O=_v()
_(e2O,o4O)
if(_oz(z,30,t1O,aZO,gg)){o4O.wxVkey=1
var h9O=_n('view')
_rz(z,h9O,'class',31,t1O,aZO,gg)
_(o4O,h9O)
}
o4O.wxXCkey=1
return e2O
}
oXO.wxXCkey=2
_2z(z,27,lYO,e,s,gg,oXO,'item','index','')
_(oHO,cWO)
}
var o0O=_mz(z,'view',['bindtap',32,'class',1,'style',2],[],e,s,gg)
_(hGO,o0O)
oHO.wxXCkey=1
_(cFO,hGO)
_(r,cFO)
fEO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2bb2.wxml'] = [$gwx43_XC_10, './asyncPackages/standardLanding/2bb2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2bb2.wxml'] = $gwx43_XC_10( './asyncPackages/standardLanding/2bb2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/2bb2.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex:none;justify-content:center;width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"row-title{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;white-space:normal;width:100%;word-break:break-all}\n.",[1],"row-title-icon-adapter{display:inline-block;height:",[0,28],";width:auto}\n.",[1],"row-title-icon{font-size:0}\n.",[1],"row-prefixText{margin-left:-.5em}\n.",[1],"row-afterText{margin-right:-.4em}\n.",[1],"row-max-style{max-width:",[0,123],";overflow:hidden}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"middle,.",[1],"static-conatiner{position:relative}\n.",[1],"middle{display:flex;height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/2bb2.wxss"});
}$gwx43_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_11 || [];
function gz$gwx43_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowPlaceholder']])
Z([a,[3,'placeholder-img-container '],[[2,'?:'],[[7],[3,'isWithEmptyBoder']],[1,'border'],[1,'']],[3,' custom-class']])
Z([a,[[7],[3,'styleStr']],[3,';'],[[7],[3,'externalStyle']],[3,';background-color:'],[[7],[3,'pbgColor']],[3,'; width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'width']],[1,'50rpx']]],[3,'; height: '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'height']],[1,'50rpx']]]])
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'getPlaceHolderSize']],[[5],[[7],[3,'webpConf']]]],[[2,'!'],[[7],[3,'customPlaceholder']]]])
Z([3,'img-yx'])
Z([a,[3,'width: '],[[12],[[6],[[7],[3,'tools']],[3,'getPlaceHolderSize']],[[5],[[7],[3,'webpConf']]]],[3,'rpx; height: '],[[12],[[6],[[7],[3,'tools']],[3,'getPlaceHolderSize']],[[5],[[7],[3,'webpConf']]]],[3,'rpx']])
Z([[7],[3,'customPlaceholder']])
Z([3,'webpLoadError'])
Z([3,'webpLoadSuccess'])
Z([3,'coustom-placeholder-img'])
Z([[7],[3,'src']])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'url']])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z(z[11])
Z([a,[[2,'?:'],[[7],[3,'isBlockImg']],[1,'display: block;'],[1,'']],[3,'width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'width']]],[3,';height:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'height']]]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[2,'==='],[[7],[3,'state']],[1,2]]])
Z(z[7])
Z(z[8])
Z([a,[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isWithBackground']],[1,'img-yx'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[1,'progressive-img'],[1,'']],[3,' '],z[1][2],[3,' custom-class '],[[2,'?:'],[[2,'==='],[[7],[3,'imgDegradeMode']],[1,'degrade']],[1,'img-degrade'],[1,'']],[3,' low-quality']])
Z(z[10])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'progressiveUrl']])
Z(z[12])
Z(z[13])
Z(z[22])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[15][1],z[15][2],z[15][3],z[15][4],z[15][5],z[2][2]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'src']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'state']],[1,1]],[[2,'!'],[[12],[[6],[[7],[3,'tools']],[3,'isML']],[[5],[[7],[3,'webpConf']]]]]],[[7],[3,'unblurPre']]])
Z(z[7])
Z(z[8])
Z([a,z[20][1],z[20][2],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[7],[3,'unblurPre']]],[1,'real-img-with-progressive'],[1,'']],z[20][2],z[1][2],z[20][6],z[20][7],z[20][8]])
Z([[7],[3,'imgDegradeMode']])
Z(z[10])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[[7],[3,'imgDegradeMode']]]],[3,'url']])
Z(z[12])
Z(z[13])
Z(z[34])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[15][1],z[15][2],z[15][3],z[15][4],z[15][5],z[2][2]])
Z(z[27])
Z([[7],[3,'imgUpgrade']])
Z(z[7])
Z([[6],[[7],[3,'tools']],[3,'webpLoadSuccessForOriginQuality']])
Z([a,z[20][1],z[20][2],z[20][3],z[20][2],z[1][2],z[20][6],z[20][7],[3,' origin-quality']])
Z(z[32])
Z(z[10])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']])
Z(z[12])
Z(z[13])
Z([[2,'?:'],[[7],[3,'imgUpgrade']],[[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']],[1,'']])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[15][1],z[15][2],z[15][3],z[15][4],z[15][5],z[2][2]])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_11=true;
var x=['./asyncPackages/standardLanding/2d7d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_11_1()
var oBP=_v()
_(r,oBP)
if(_oz(z,0,e,s,gg)){oBP.wxVkey=1
var lCP=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,3,e,s,gg)){aDP.wxVkey=1
var eFP=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
_(aDP,eFP)
}
var tEP=_v()
_(lCP,tEP)
if(_oz(z,6,e,s,gg)){tEP.wxVkey=1
var bGP=_mz(z,'image',['binderror',7,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(tEP,bGP)
}
aDP.wxXCkey=1
tEP.wxXCkey=1
tEP.wxXCkey=3
_(oBP,lCP)
}
else{oBP.wxVkey=2
var oHP=_v()
_(oBP,oHP)
if(_oz(z,17,e,s,gg)){oHP.wxVkey=1
var fKP=_mz(z,'image',['binderror',18,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(oHP,fKP)
}
var xIP=_v()
_(oBP,xIP)
if(_oz(z,28,e,s,gg)){xIP.wxVkey=1
var cLP=_mz(z,'image',['binderror',29,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(xIP,cLP)
}
var oJP=_v()
_(oBP,oJP)
if(_oz(z,40,e,s,gg)){oJP.wxVkey=1
var hMP=_mz(z,'image',['binderror',41,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(oJP,hMP)
}
oHP.wxXCkey=1
oHP.wxXCkey=3
xIP.wxXCkey=1
xIP.wxXCkey=3
oJP.wxXCkey=1
oJP.wxXCkey=3
}
oBP.wxXCkey=1
oBP.wxXCkey=3
oBP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = [$gwx43_XC_11, './asyncPackages/standardLanding/2d7d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = $gwx43_XC_11( './asyncPackages/standardLanding/2d7d.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/2d7d.wxss'] = setCssToHead([".",[1],"placeholder-img-container{align-items:center;background:#fafbfc;display:flex;justify-content:center}\n.",[1],"border{border:",[0,1]," solid #eee;border-radius:",[0,20],"}\n.",[1],"img-yx{background-image:var(--default-default-image);background-position:50%;background-repeat:no-repeat;background-size:60%}\n.",[1],"progressive-img,.",[1],"real-img-with-progressive{left:0;position:absolute;top:0}\n.",[1],"img-degrade.",[1],"hidden{display:none!important}\n.",[1],"img-degrade{position:absolute}\n",],undefined,{path:"./asyncPackages/standardLanding/2d7d.wxss"});
}$gwx43_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_12 || [];
function gz$gwx43_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[7],[3,'show']])
Z(z[4])
Z([3,'center'])
Z([3,'100'])
Z([[6],[[7],[3,'popData']],[3,'lotteryPop']])
Z([[9],[[8],'popData',[[7],[3,'popData']]],[[8],'showCloseBtn',[[7],[3,'showCloseBtn']]]])
Z([3,'lottery-ani'])
Z([[9],[[8],'popData',[[7],[3,'popData']]],[[8],'showCloseBtn',[1,true]]])
Z([3,'pop-content'])
Z(z[16])
Z(z[16])
Z([3,'BX_Class7 BX_Ani7'])
Z(z[1])
Z([3,'https://p1.meituan.net/travelcube/150c764b02e6e6467a82fdd42cd277c230730.png'])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'540rpx']]])
Z([3,'BX_Class6 BX_Ani6'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/4f31c0ee16b50dbc27d3978165cbae6134068.png'])
Z([[9],[[8],'width',[1,'704rpx']],[[8],'height',[1,'678rpx']]])
Z([3,'BX_Class5 BX_Ani5'])
Z(z[1])
Z(z[27])
Z(z[28])
Z([3,'BX_Class3 BX_Ani3'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/c9bc6d842379ed0a45b00c5aa7d1985b73599.png'])
Z([[9],[[8],'width',[1,'1750rpx']],[[8],'height',[1,'432rpx']]])
Z([3,'BX_Class2 BX_Ani2'])
Z(z[1])
Z([3,'https://p1.meituan.net/travelcube/d9e395c76b1aa46d5419610f2ea1539210004.png'])
Z([[9],[[8],'width',[1,'722rpx']],[[8],'height',[1,'398rpx']]])
Z([3,'BX_Class1 BX_Ani1'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/8c6303c146b42a79d61a797d98608edc30674.png'])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'213rpx']]])
Z([3,'animationEnd'])
Z([3,'BX_Class4 BX_Ani4'])
Z(z[15])
Z(z[18])
Z(z[18])
Z([a,[3,'pop-content pop-content-'],[[6],[[7],[3,'popData']],[3,'template']]])
Z([[6],[[7],[3,'popData']],[3,'popStyle']])
Z([[7],[3,'showCloseBtn']])
Z(z[0])
Z([3,'closeButton-style'])
Z(z[1])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
Z([[9],[[8],'width',[1,'54rpx']],[[8],'height',[1,'54rpx']]])
Z([3,'pop-bg'])
Z([[6],[[7],[3,'popData']],[3,'rewardPopPicUrl']])
Z([[6],[[7],[3,'popData']],[3,'bgSize']])
Z([3,'content'])
Z([[10],[[7],[3,'popData']]])
Z(z[50][2])
Z([3,'handler'])
Z([3,'btn'])
Z([3,'btn-bg'])
Z([3,'https://p1.meituan.net/travelcube/8495e0efdb03093b02f3a206e326354610448.png'])
Z([[9],[[8],'width',[1,'460rpx']],[[8],'height',[1,'140rpx']]])
Z([3,'btn-text'])
Z([a,[[6],[[7],[3,'popData']],[3,'btnText']]])
Z([[6],[[7],[3,'popData']],[3,'isCountdown']])
Z([3,'('])
Z(z[64])
Z([3,'display: inline'])
Z([3,')'])
Z([3,'normal'])
Z(z[76])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'subTitle']])
Z([3,'sub-title'])
Z([a,[[7],[3,'subTitle']]])
Z([3,'amount-wrap'])
Z([3,'amount'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[7],[3,'rewardValue']]]]])
Z([3,'unit'])
Z([3,'元'])
Z([3,'cash'])
Z(z[88])
Z(z[78])
Z([a,z[79][1]])
Z(z[80])
Z(z[81])
Z([a,z[82][1]])
Z([3,'reward-con'])
Z([[7],[3,'rewardCard']])
Z([[10],[[7],[3,'rewardCard']]])
Z([3,'reward-card'])
Z([3,'reward-plus'])
Z([3,'+'])
Z([[10],[[7],[3,'cashCard']]])
Z(z[98])
Z(z[98])
Z([a,[3,'reward-card '],[[7],[3,'cardClass']]])
Z([3,'reward-card-bg'])
Z([[2,'||'],[[7],[3,'bgUrl']],[1,'https://p1.meituan.net/travelcube/91679c5b24beda7be1bc838ec2e8ee289493.png']])
Z([[9],[[8],'width',[1,'186rpx']],[[8],'height',[1,'202rpx']]])
Z([3,'reward-card-amount-wrap'])
Z([3,'reward-card-amount'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[7],[3,'value']]]]])
Z([3,'reward-card-unit'])
Z(z[87])
Z([[7],[3,'typeText']])
Z([3,'reward-card-type'])
Z([a,[[7],[3,'typeText']]])
Z([[7],[3,'tips']])
Z([3,'reward-card-tips'])
Z([a,[[7],[3,'tips']]])
Z([3,'couponList'])
Z(z[119])
Z(z[78])
Z([a,z[79][1]])
Z(z[4])
Z([a,[3,'scroll '],[[2,'?:'],[[7],[3,'isScroll']],[1,'couponList-scroll-wrap'],[1,'couponList-scroll-wrap-false']]])
Z(z[1])
Z([[7],[3,'isScroll']])
Z([3,'couponList-wrap'])
Z([[7],[3,'cashValue']])
Z([3,'couponList-coupon couponList-cash'])
Z([3,'couponList-coupon-left'])
Z([3,'couponList-coupon-left-wrap'])
Z([3,'couponList-coupon-amount'])
Z([3,'couponList-coupon-amount-unit'])
Z([3,'¥'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[7],[3,'cashValue']]]]])
Z([3,'couponList-coupon-desc'])
Z([3,'微信打款'])
Z([3,'couponList-coupon-right'])
Z([3,'couponList-coupon-type'])
Z([3,'couponList-cash-typeIcon'])
Z([3,'https://p0.meituan.net/travelcube/d1ace5874458fcaeb20e6dd1f10c25131136.png'])
Z([[9],[[8],'width',[1,'36rpx']],[[8],'height',[1,'36rpx']]])
Z([3,'couponList-coupon-typeText'])
Z([3,'现金（可提现）'])
Z([3,'couponList-coupon-date'])
Z([a,[3,'请于'],[[7],[3,'rewardInvalidTime']],[3,'前提现']])
Z([3,'item'])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'couponList']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'couponList-coupon'])
Z([3,'couponList-coupon-bg'])
Z([3,'https://p0.meituan.net/travelcube/3638b65c3ecc9657e0ae5a73851258822340.png'])
Z([[9],[[8],'width',[1,'550rpx']],[[8],'height',[1,'130rpx']]])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[134])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[6],[[7],[3,'item']],[3,'prizeAmount']]]]])
Z(z[136])
Z([a,[[6],[[7],[3,'item']],[3,'prizeLimit']]])
Z(z[138])
Z(z[139])
Z([3,'couponList-coupon-typeDesc'])
Z([a,[[6],[[7],[3,'item']],[3,'typeDesc']]])
Z(z[143])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z(z[145])
Z([a,[[6],[[7],[3,'item']],[3,'expireText']]])
Z([3,'btn-wrap'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_12=true;
var x=['./asyncPackages/standardLanding/2d96.wxml'];d_[x[0]]={}
d_[x[0]]["lottery-ani"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':lottery-ani'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',20,e,s,gg)
var xC=_mz(z,'aebi',['class',21,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'aebi',['class',25,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'aebi',['class',29,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var cF=_mz(z,'aebi',['class',33,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,cF)
var hG=_mz(z,'aebi',['class',37,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,hG)
var oH=_mz(z,'aebi',['class',41,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oH)
var cI=_mz(z,'view',['bind:animationend',45,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,48,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,1805)
_(oB,cI)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["pop-content"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':pop-content'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',50,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'aebi',['bindtap',53,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(xC,oD)
}
var fE=_mz(z,'aebi',['class',58,'src',1,'webpConf',2],[],e,s,gg)
_(oB,fE)
var cF=_n('view')
_rz(z,cF,'class',61,e,s,gg)
var hG=_v()
_(cF,hG)
var oH=_oz(z,63,e,s,gg)
var cI=_gd(x[0],oH,e_,d_)
if(cI){
var oJ=_1z(z,62,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[0],1,2343)
var lK=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var aL=_mz(z,'aebi',['class',66,'src',1,'webpConf',2],[],e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',69,e,s,gg)
var bO=_oz(z,70,e,s,gg)
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,71,e,s,gg)){eN.wxVkey=1
var oP=_n('view')
var xQ=_oz(z,72,e,s,gg)
_(oP,xQ)
var oR=_mz(z,'geib',['bindcountdownEnd',73,'style',1],[],e,s,gg)
_(oP,oR)
var fS=_oz(z,75,e,s,gg)
_(oP,fS)
_(eN,oP)
}
eN.wxXCkey=1
eN.wxXCkey=3
_(lK,tM)
_(cF,lK)
_(oB,cF)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["normal"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':normal'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',77,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',78,e,s,gg)
var fE=_oz(z,79,e,s,gg)
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,80,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',81,e,s,gg)
var hG=_oz(z,82,e,s,gg)
_(cF,hG)
_(xC,cF)
}
var oH=_n('view')
_rz(z,oH,'class',83,e,s,gg)
var cI=_n('text')
_rz(z,cI,'class',84,e,s,gg)
var oJ=_oz(z,85,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('text')
_rz(z,lK,'class',86,e,s,gg)
var aL=_oz(z,87,e,s,gg)
_(lK,aL)
_(oH,lK)
_(oB,oH)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["cash"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':cash'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',89,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',90,e,s,gg)
var fE=_oz(z,91,e,s,gg)
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,92,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',93,e,s,gg)
var hG=_oz(z,94,e,s,gg)
_(cF,hG)
_(xC,cF)
}
var oH=_n('view')
_rz(z,oH,'class',95,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,96,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,98,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,97,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,3258)
}
var eN=_n('view')
_rz(z,eN,'class',99,e,s,gg)
var bO=_oz(z,100,e,s,gg)
_(eN,bO)
_(oH,eN)
var oP=_v()
_(oH,oP)
var xQ=_oz(z,102,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,101,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,3345)
cI.wxXCkey=1
_(oB,oH)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["reward-card"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':reward-card'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',104,e,s,gg)
var fE=_mz(z,'aebi',['class',105,'src',1,'webpConf',2],[],e,s,gg)
_(oB,fE)
var cF=_n('view')
_rz(z,cF,'class',108,e,s,gg)
var hG=_n('text')
_rz(z,hG,'class',109,e,s,gg)
var oH=_oz(z,110,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('text')
_rz(z,cI,'class',111,e,s,gg)
var oJ=_oz(z,112,e,s,gg)
_(cI,oJ)
_(cF,cI)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,113,e,s,gg)){xC.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',114,e,s,gg)
var aL=_oz(z,115,e,s,gg)
_(lK,aL)
_(xC,lK)
}
var oD=_v()
_(oB,oD)
if(_oz(z,116,e,s,gg)){oD.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',117,e,s,gg)
var eN=_oz(z,118,e,s,gg)
_(tM,eN)
_(oD,tM)
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponList"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':couponList'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',120,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',121,e,s,gg)
var oD=_oz(z,122,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_mz(z,'scroll-view',['bounces',123,'class',1,'enhanced',2,'scrollY',3],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',127,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,128,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',129,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',130,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',131,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',132,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',133,e,s,gg)
var tM=_oz(z,134,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_oz(z,135,e,s,gg)
_(lK,eN)
_(oJ,lK)
var bO=_n('view')
_rz(z,bO,'class',136,e,s,gg)
var oP=_oz(z,137,e,s,gg)
_(bO,oP)
_(oJ,bO)
_(cI,oJ)
_(oH,cI)
var xQ=_n('view')
_rz(z,xQ,'class',138,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',139,e,s,gg)
var fS=_mz(z,'aebi',['class',140,'src',1,'webpConf',2],[],e,s,gg)
_(oR,fS)
var cT=_n('view')
_rz(z,cT,'class',143,e,s,gg)
var hU=_oz(z,144,e,s,gg)
_(cT,hU)
_(oR,cT)
_(xQ,oR)
var oV=_n('view')
_rz(z,oV,'class',145,e,s,gg)
var cW=_oz(z,146,e,s,gg)
_(oV,cW)
_(xQ,oV)
_(oH,xQ)
_(hG,oH)
}
var oX=_v()
_(cF,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
if(_oz(z,150,t1,aZ,gg)){o4.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',151,t1,aZ,gg)
var o6=_mz(z,'aebi',['class',152,'src',1,'webpConf',2],[],t1,aZ,gg)
_(x5,o6)
var f7=_n('view')
_rz(z,f7,'class',155,t1,aZ,gg)
var c8=_n('view')
_rz(z,c8,'class',156,t1,aZ,gg)
var h9=_n('view')
_rz(z,h9,'class',157,t1,aZ,gg)
var o0=_n('view')
_rz(z,o0,'class',158,t1,aZ,gg)
var cAB=_oz(z,159,t1,aZ,gg)
_(o0,cAB)
_(h9,o0)
var oBB=_oz(z,160,t1,aZ,gg)
_(h9,oBB)
_(c8,h9)
var lCB=_n('view')
_rz(z,lCB,'class',161,t1,aZ,gg)
var aDB=_oz(z,162,t1,aZ,gg)
_(lCB,aDB)
_(c8,lCB)
_(f7,c8)
_(x5,f7)
var tEB=_n('view')
_rz(z,tEB,'class',163,t1,aZ,gg)
var eFB=_n('view')
_rz(z,eFB,'class',164,t1,aZ,gg)
var bGB=_n('view')
_rz(z,bGB,'class',165,t1,aZ,gg)
var oHB=_oz(z,166,t1,aZ,gg)
_(bGB,oHB)
_(eFB,bGB)
var xIB=_n('view')
_rz(z,xIB,'class',167,t1,aZ,gg)
var oJB=_oz(z,168,t1,aZ,gg)
_(xIB,oJB)
_(eFB,xIB)
_(tEB,eFB)
var fKB=_n('view')
_rz(z,fKB,'class',169,t1,aZ,gg)
var cLB=_oz(z,170,t1,aZ,gg)
_(fKB,cLB)
_(tEB,fKB)
_(x5,tEB)
_(o4,x5)
}
o4.wxXCkey=1
o4.wxXCkey=3
return e2
}
oX.wxXCkey=4
_2z(z,148,lY,e,s,gg,oX,'item','index','index')
hG.wxXCkey=1
hG.wxXCkey=3
_(fE,cF)
_(oB,fE)
var hMB=_n('view')
_rz(z,hMB,'class',171,e,s,gg)
_(oB,hMB)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var cOP=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'lockScroll',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,14,e,s,gg)){oPP.wxVkey=1
var lQP=_v()
_(oPP,lQP)
var aRP=_oz(z,16,e,s,gg)
var tSP=_gd(x[0],aRP,e_,d_)
if(tSP){
var eTP=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
lQP.wxXCkey=3
tSP(eTP,eTP,lQP,gg)
gg.f=cur_globalf
}
else _w(aRP,x[0],1,383)
}
else{oPP.wxVkey=2
var bUP=_v()
_(oPP,bUP)
var oVP=_oz(z,18,e,s,gg)
var xWP=_gd(x[0],oVP,e_,d_)
if(xWP){
var oXP=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bUP.wxXCkey=3
xWP(oXP,oXP,bUP,gg)
gg.f=cur_globalf
}
else _w(oVP,x[0],1,452)
}
oPP.wxXCkey=1
_(r,cOP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2d96.wxml'] = [$gwx43_XC_12, './asyncPackages/standardLanding/2d96.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2d96.wxml'] = $gwx43_XC_12( './asyncPackages/standardLanding/2d96.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/2d96.wxss'] = setCssToHead([".",[1],"lottery-ani{height:100vh;position:relative;transform-origin:50% 0;width:750px}\n.",[1],"BX_Class7{opacity:0;position:absolute;transform-origin:50% 50%}\n.",[1],"BX_Ani7{animation:BX_AniKey7 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey7{56%{opacity:0}\n60%{opacity:.33}\n64%{opacity:.67}\n68%{opacity:1}\n92%{opacity:.67}\n96%{opacity:.33}\nto{opacity:0}\n}.",[1],"BX_Class6{left:",[0,24],";opacity:0;position:absolute;top:",[0,473],";transform:scale(0);transform-origin:50% 50%}\n.",[1],"BX_Ani6{animation:BX_AniKey6 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey6{56%{opacity:0;transform:scale(0)}\n60%{opacity:1;transform:scale(.92)}\n64%{opacity:1;transform:scale(1.71)}\n68%{opacity:.67;transform:scale(2.35)}\n72%{opacity:.33;transform:scale(2.81)}\n76%{opacity:0;transform:scale(3)}\nto{opacity:0;transform:scale(3)}\n}.",[1],"BX_Class5{left:",[0,24],";opacity:0;position:absolute;top:",[0,473],";transform:scale(0);transform-origin:50% 50%}\n.",[1],"BX_Ani5{animation:BX_AniKey5 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey5{0%{opacity:0;transform:scale(0)}\n68%{opacity:.5;transform:scale(.47)}\n72%{opacity:1;transform:scale(1.33)}\n76%{opacity:.83;transform:scale(2.05)}\n80%{opacity:.5;transform:scale(2.61)}\n84%{opacity:.17;transform:scale(2.94)}\n88%{opacity:0;transform:scale(3)}\nto{opacity:0;transform:scale(3)}\n}.",[1],"BX_Class4{left:",[0,74],";opacity:1;position:absolute;top:",[0,450],";transform:scale(0);transform-origin:50% 50%}\n.",[1],"BX_Ani4{animation:BX_AniKey4 2.5s linear 0s 1 normal both}\n@keyframes BX_AniKey4{0%{opacity:0;transform:scale(0)}\n56%{opacity:1;transform:scale(0)}\n60%{opacity:1;transform:scale(.65,.651)}\n64%{opacity:1;transform:scale(1.07)}\n68%{opacity:1;transform:scale(1.12)}\n72%{opacity:1;transform:scale(.99)}\n76%{opacity:1;transform:scale(.93)}\n80%{opacity:1;transform:scale(.99)}\n84%{opacity:1;transform:scale(1)}\nto{opacity:1;transform:scale(1)}\n}.",[1],"BX_Class3{left:",[0,-1700],";opacity:0;position:absolute;top:",[0,597],";transform-origin:0 0}\n.",[1],"BX_Ani3{animation:BX_AniKey3 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey3{0%{opacity:0;transform:translateX(",[0,0],")}\n4%{opacity:.33;transform:translateX(",[0,585.44],")}\n8%{opacity:.67;transform:translateX(",[0,1012.46],")}\n12%{opacity:1;transform:translateX(",[0,1200],")}\n16%{opacity:1;transform:translateX(",[0,1221.19],")}\n20%{opacity:1;transform:translateX(",[0,1242.38],")}\n24%{opacity:1;transform:translateX(",[0,1263.57],")}\n28%{opacity:1;transform:translateX(",[0,1276.93],")}\n32%{opacity:1;transform:translateX(",[0,1255.74],")}\n36%{opacity:1;transform:translateX(",[0,1235.83],")}\n40%{opacity:1;transform:translateX(",[0,1257.02],")}\n44%{opacity:1;transform:translateX(",[0,1278.21],")}\n48%{opacity:1;transform:translateX(",[0,1299.4],")}\n52%{opacity:.83;transform:translateX(",[0,1360.76],")}\n56%{opacity:.5;transform:translateX(",[0,1669.84],")}\n60%{opacity:.17;transform:translateX(",[0,2153.95],")}\n64%{opacity:0;transform:translateX(",[0,2450],")}\nto{opacity:0;transform:translateX(",[0,2450],")}\n}.",[1],"BX_Class2{left:",[0,28],";opacity:0;position:absolute;top:",[0,613],";transform-origin:0 0}\n.",[1],"BX_Ani2{animation:BX_AniKey2 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey2{0%{opacity:0}\n12%{opacity:.2}\n16%{opacity:.6}\n20%{opacity:1}\n44%{opacity:.6}\n48%{opacity:.2}\n52%{opacity:0}\nto{opacity:0}\n}.",[1],"BX_Class1{left:",[0,-600],";opacity:0;position:absolute;top:",[0,706],";transform-origin:0 0}\n.",[1],"BX_Ani1{animation:BX_AniKey1 2.5s linear 0s 1 normal none}\n@keyframes BX_AniKey1{0%{opacity:0;transform:translateX(",[0,0],")}\n12%{opacity:.17;transform:translateX(",[0,175.24],")}\n16%{opacity:.5;transform:translateX(",[0,461.82],")}\n20%{opacity:.83;transform:translateX(",[0,644.77],")}\n24%{opacity:1;transform:translateX(",[0,676.62],")}\n28%{opacity:1;transform:translateX(",[0,680.22],")}\n32%{opacity:1;transform:translateX(",[0,683.81],")}\n36%{opacity:1;transform:translateX(",[0,687.41],")}\n40%{opacity:1;transform:translateX(",[0,691.01],")}\n44%{opacity:1;transform:translateX(",[0,694.6],")}\n48%{opacity:1;transform:translateX(",[0,698.2],")}\n52%{opacity:.83;transform:translateX(",[0,728.94],")}\n56%{opacity:.5;transform:translateX(",[0,905.17],")}\n60%{opacity:.17;transform:translateX(",[0,1181.2],")}\n64%{opacity:0;transform:translateX(",[0,1350],")}\nto{opacity:0;transform:translateX(",[0,1350],")}\n}.",[1],"pop-content.",[1],"pop-content-entry{height:",[0,774],";padding-top:",[0,160],";width:",[0,556],"}\n.",[1],"closeButton-style{box-sizing:border-box;display:block;height:",[0,54],";position:absolute;right:0;top:",[0,-96],";width:",[0,54],";z-index:200}\n.",[1],"pop-content{box-sizing:border-box;padding-top:",[0,140],";position:relative}\n.",[1],"pop-bg{left:0;position:absolute;top:0}\n.",[1],"content{height:100%;overflow:hidden;position:relative}\n.",[1],"title{color:rgba(0,0,0,.9);font-family:PingFangSC-Semibold;font-size:",[0,44],";font-weight:600;height:",[0,62],";line-height:",[0,62],";margin-bottom:",[0,8],";text-align:center}\n.",[1],"sub-title{color:rgba(0,0,0,.6);font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";text-align:center}\n.",[1],"amount-wrap{align-items:center;color:#ff2d19;display:flex;font-weight:600;justify-content:center;margin-top:",[0,28],"}\n.",[1],"amount-wrap .",[1],"amount{font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,140],";height:",[0,145],";line-height:",[0,145],"}\n.",[1],"amount-wrap .",[1],"unit{font-family:PingFangSC-Semibold;font-size:",[0,44],";margin-top:",[0,64],";text-align:center}\n.",[1],"btn{bottom:",[0,20],";font-family:PingFangSC-Medium;height:",[0,140],";width:100%}\n.",[1],"btn,.",[1],"btn-bg{position:absolute}\n.",[1],"btn-bg{left:50%;top:0;transform:translateX(-50%)}\n.",[1],"btn-text{display:flex;font-size:",[0,36],";font-weight:500;height:",[0,108],";justify-content:center;line-height:",[0,108],";position:relative;width:100%}\n.",[1],"pop-content-cash{background-image:linear-gradient(180deg,transparent ",[0,230],",#fff ",[0,230]," 100%);border-radius:0 0 ",[0,48]," ",[0,48],";padding-top:",[0,142],"}\n.",[1],"pop-content-cash .",[1],"btn-text{color:#fff}\n.",[1],"pop-content-normal .",[1],"btn{bottom:",[0,30],"}\n.",[1],"pop-content-normal .",[1],"btn-bg{display:none}\n.",[1],"pop-content-normal .",[1],"btn-text{color:rgba(0,0,0,.8)}\n.",[1],"cash .",[1],"reward-con{align-items:center;display:flex;height:",[0,202],";justify-content:center;margin-top:",[0,58],"}\n.",[1],"reward-card{color:#f20000;height:",[0,202],";position:relative;width:",[0,186],"}\n.",[1],"cashRewardCard{color:#00b850}\n.",[1],"reward-card-bg{left:0;position:absolute;top:0}\n.",[1],"reward-card-amount-wrap{align-items:center;display:flex;justify-content:center;margin:",[0,36]," 0 ",[0,44],";position:relative}\n.",[1],"reward-card-amount{font-size:",[0,66],";font-weight:700;height:",[0,66],";line-height:",[0,66],"}\n.",[1],"reward-card-unit{font-size:",[0,30],";font-weight:700;height:",[0,48],";line-height:",[0,48],";margin-top:",[0,19],"}\n.",[1],"reward-card-type{color:#fff;font-size:",[0,30],";font-weight:700;height:",[0,42],";line-height:",[0,42],";position:relative;text-align:center}\n.",[1],"reward-card-tips{background-image:linear-gradient(-45deg,#f20000,#f50);border-radius:",[0,18]," ",[0,18]," ",[0,18]," ",[0,2],";color:#fff;display:inline-block;font-size:",[0,24],";font-weight:700;height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,12],";position:absolute;right:",[0,-18],";top:",[0,-17],"}\n.",[1],"reward-plus{color:#fa6400;font-size:",[0,60],";font-weight:700;line-height:",[0,60],";margin:0 ",[0,30],";opacity:.3}\n.",[1],"pop-content-couponList{background-image:linear-gradient(180deg,transparent ",[0,230],",#ffeee6 ",[0,230]," 100%);border-radius:0 0 ",[0,48]," ",[0,48],"}\n.",[1],"pop-content-couponList .",[1],"btn-text{color:#fff}\n.",[1],"pop-content-couponList .",[1],"title{margin-bottom:",[0,18],"}\n.",[1],"pop-content-couponList .",[1],"btn-wrap{height:",[0,196],"}\n.",[1],"pop-content-couponList .",[1],"btn{bottom:",[0,16],"}\n.",[1],"couponList-wrap{padding:",[0,12]," ",[0,37],"}\n.",[1],"couponList-coupon{display:flex;height:",[0,130],";margin-bottom:",[0,12],";position:relative;width:",[0,552],"}\n.",[1],"couponList-coupon:last-child{margin-bottom:0}\n.",[1],"couponList-coupon-bg{left:0;position:absolute;top:0}\n.",[1],"couponList-coupon-left{box-sizing:border-box;height:",[0,130],";padding:",[0,6],";position:relative;width:",[0,160],"}\n.",[1],"couponList-coupon-left-wrap{color:#f20000;height:",[0,118],";padding:",[0,12]," 0 ",[0,14],"}\n.",[1],"couponList-coupon-amount{align-items:baseline;display:flex;font-size:",[0,58],";font-weight:700;justify-content:center;line-height:",[0,58],"}\n.",[1],"couponList-coupon-amount-unit{font-size:",[0,34],";line-height:",[0,34],";margin-right:",[0,4],"}\n.",[1],"couponList-coupon-desc{font-size:",[0,24],";font-weight:400;line-height:",[0,34],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"couponList-coupon-right{display:flex;flex:1;flex-direction:column;height:",[0,130],";justify-content:center;padding-left:",[0,18],";position:relative}\n.",[1],"couponList-coupon-type{align-items:center;display:flex;margin-bottom:",[0,4],"}\n.",[1],"couponList-coupon-typeDesc{border:",[0,1]," solid rgba(242,0,0,.68);border-radius:",[0,6],";color:#f20000;font-size:",[0,24],";height:",[0,32],";line-height:",[0,32],";padding:0 ",[0,6],"}\n.",[1],"couponList-coupon-typeText{color:rgba(0,0,0,.9);flex:1;font-size:",[0,30],";font-weight:700;height:",[0,42],";line-height:",[0,42],";margin-left:",[0,10],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,168],"}\n.",[1],"couponList-coupon-date{color:rgba(0,0,0,.35);font-size:",[0,24],";height:",[0,36],";letter-spacing:0;line-height:",[0,36],"}\n.",[1],"couponList-btn-wrap{background:#ff371f;border-radius:0 0 ",[0,60]," ",[0,60],";height:",[0,160],";position:relative;width:",[0,600],"}\n.",[1],"couponList-btn-bg,.",[1],"couponList-btn-wrap .",[1],"btn{left:",[0,18],";position:absolute}\n.",[1],"couponList-btn-bg{top:",[0,12],"}\n.",[1],"couponList-btn-wrap .",[1],"btn{height:",[0,100],";top:",[0,25],";width:",[0,564],"}\n.",[1],"couponList-scroll-wrap{height:",[0,462],"}\n.",[1],"couponList-cash{background:#fff;border-radius:",[0,24],"}\n.",[1],"couponList-cash .",[1],"couponList-coupon-left-wrap{background:#00b850;border-radius:",[0,18],";box-sizing:border-box;color:#fff}\n.",[1],"couponList-cash-typeIcon{height:",[0,36],";width:",[0,36],"}\n",],undefined,{path:"./asyncPackages/standardLanding/2d96.wxss"});
}$gwx43_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_13 || [];
function gz$gwx43_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'824rpx']]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([3,'bgImg'])
Z([3,'height: 700rpx;margin-top: -700rpx;'])
Z([3,'middle'])
Z([3,'margin-top:-542rpx;'])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'middle-item'])
Z([[10],[[9],[[9],[[9],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]],[[8],'itemStyle',[[12],[[6],[[7],[3,'tool']],[3,'calNewItemStyle']],[[5],[[5],[[5],[[5],[[7],[3,'current']]],[[6],[[7],[3,'popData']],[3,'skuBaseList']]],[[7],[3,'index']]],[[7],[3,'scroll2Left']]]]]],[[8],'index',[[7],[3,'index']]]],[[8],'sku',[[7],[3,'item']]]]])
Z([3,'skuCard'])
Z(z[9])
Z([3,'pop-btn'])
Z([3,'button'])
Z([3,'margin-top:24rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_13=true;
var x=['./asyncPackages/standardLanding/45e8.wxml','./25cf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_13_1()
var cZP=e_[x[0]].i
_ai(cZP,x[1],e_,x[0],1,1)
var h1P=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var o2P=_n('view')
_rz(z,o2P,'class',5,e,s,gg)
var c3P=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(o2P,c3P)
var o4P=_mz(z,'view',['bindtap',9,'class',1,'data-from',2,'style',3],[],e,s,gg)
_(o2P,o4P)
var l5P=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var a6P=_v()
_(l5P,a6P)
var t7P=function(b9P,e8P,o0P,gg){
var oBQ=_n('view')
_rz(z,oBQ,'class',17,b9P,e8P,gg)
var fCQ=_v()
_(oBQ,fCQ)
var cDQ=_oz(z,19,b9P,e8P,gg)
var hEQ=_gd(x[0],cDQ,e_,d_)
if(hEQ){
var oFQ=_1z(z,18,b9P,e8P,gg) || {}
var cur_globalf=gg.f
fCQ.wxXCkey=3
hEQ(oFQ,oFQ,fCQ,gg)
gg.f=cur_globalf
}
else _w(cDQ,x[0],1,576)
_(o0P,oBQ)
return o0P
}
a6P.wxXCkey=2
_2z(z,16,t7P,e,s,gg,a6P,'item','index','')
_(o2P,l5P)
var cGQ=_mz(z,'view',['bindtap',20,'class',1,'data-from',2,'style',3],[],e,s,gg)
_(o2P,cGQ)
_(h1P,o2P)
_(r,h1P)
cZP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/45e8.wxml'] = [$gwx43_XC_13, './asyncPackages/standardLanding/45e8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/45e8.wxml'] = $gwx43_XC_13( './asyncPackages/standardLanding/45e8.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/45e8.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex-shrink:0;height:",[0,52],";justify-content:center;margin-top:",[0,-4],";padding-top:",[0,4],";width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"middle,.",[1],"static-conatiner{position:relative}\n.",[1],"middle{display:flex;height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/45e8.wxss"});
}$gwx43_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_14 || [];
function gz$gwx43_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: -20rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'handler'])
Z([3,'bg'])
Z([[6],[[7],[3,'popData']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'640rpx']],[[8],'height',[1,'900rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_14=true;
var x=['./asyncPackages/standardLanding/4805.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_14_1()
var lIQ=_mz(z,'agde',['showCloseButton',-1,'bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'type',10,'zIndex',11],[],e,s,gg)
var aJQ=_n('view')
_rz(z,aJQ,'class',13,e,s,gg)
var tKQ=_mz(z,'aebi',['bindtap',14,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(aJQ,tKQ)
_(lIQ,aJQ)
_(r,lIQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/4805.wxml'] = [$gwx43_XC_14, './asyncPackages/standardLanding/4805.wxml'];else __wxAppCode__['asyncPackages/standardLanding/4805.wxml'] = $gwx43_XC_14( './asyncPackages/standardLanding/4805.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/4805.wxss'] = setCssToHead([".",[1],"pop-content{box-sizing:border-box;height:",[0,900],";position:relative;width:",[0,640],"}\n.",[1],"pop-content .",[1],"bg{left:0;position:absolute;top:0}\n",],undefined,{path:"./asyncPackages/standardLanding/4805.wxss"});
}$gwx43_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_15 || [];
function gz$gwx43_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'activityName']]],[[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'ssfg']]])
Z([3,'popFinish'])
Z([1,'top:46rpx;right:80rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[7],[3,'show']])
Z(z[3])
Z([3,'center'])
Z([3,'100'])
Z([a,[3,'pop-content '],[[6],[[7],[3,'popData']],[3,'activityName']]])
Z([3,'bgContainer'])
Z([3,'shellContainer'])
Z([3,'shellImg'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'bgPic']]],[1,'https://p0.meituan.net/scarlett/716d4217add3ee2d874f0453361fd781655483.png']])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'760rpx']]])
Z([3,'onRotateEnd'])
Z([a,[3,'wheelContainer '],[[2,'?:'],[[7],[3,'isRotate']],[1,'rotate1'],[1,'']]])
Z([3,'wheelImg'])
Z([3,'https://p0.meituan.net/scarlett/93e2d0108042352f9aac59250f898f46151975.png'])
Z([[9],[[8],'width',[1,'470rpx']],[[8],'height',[1,'470rpx']]])
Z([3,'item'])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([a,[3,'bagContainer bag'],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'bagValue'])
Z([a,[[6],[[6],[[6],[[7],[3,'wheel']],[[7],[3,'index']]],[3,'value']],[3,'text']]])
Z([3,'couponBagImg'])
Z([3,'https://p0.meituan.net/scarlett/64f1f6275b8adea0feeeeeb97e924dca4283.png'])
Z([[9],[[8],'width',[1,'123rpx']],[[8],'height',[1,'84rpx']]])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,[3,'luckbar luck'],z[30][2]])
Z([3,'luckValue'])
Z([3,'祝你好运'])
Z([3,'luck luckImg'])
Z([3,'https://p0.meituan.net/scarlett/d42120167ddc0abb627bf670105545c812870.png'])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([3,'onAnimationStart'])
Z([3,'pointerContainer'])
Z([3,'pointerImg'])
Z([3,'https://p0.meituan.net/scarlett/60b62c8af3e29f24de4dcb33c441e41154734.png'])
Z([[9],[[8],'width',[1,'238rpx']],[[8],'height',[1,'264rpx']]])
Z(z[46])
Z([3,'btnContainer'])
Z([3,'btnImg'])
Z([3,'https://p0.meituan.net/scarlett/ec22821e70c18b5cdd3a8c2d17be64fd54936.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z(z[1])
Z([1,'top:68rpx;right:80rpx;'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[14])
Z([3,'pop-content'])
Z(z[16])
Z([3,'bgImg'])
Z([3,'https://p0.meituan.net/mpe/18b0061e050bb2fff88007cb1884a396646822.png'])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'1049rpx']]])
Z([3,'titleContainer'])
Z([3,'titleImg'])
Z([3,'https://p0.meituan.net/mpe/06c4873a358f29cd8ea01b7d31d170be79313.png'])
Z([[9],[[8],'width',[1,'615rpx']],[[8],'height',[1,'231rpx']]])
Z(z[17])
Z(z[18])
Z([3,'https://p0.meituan.net/mpe/7d00fa40a3a761fdba839b2a64de316e412138.png'])
Z(z[20])
Z(z[21])
Z([a,z[22][1],z[22][2]])
Z(z[23])
Z([3,'https://p0.meituan.net/mpe/6aab9f0d4f16a51a7fbf1cba7db51ce5158078.png'])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,z[30][1],z[30][2]])
Z(z[33])
Z([3,'https://p0.meituan.net/mpe/f7481e3129323086c2d6da494bb99c0a10901.png'])
Z(z[35])
Z(z[31])
Z([a,z[32][1],[3,'元']])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z([a,[3,'luck luck'],z[30][2]])
Z([3,'https://p0.meituan.net/mpe/c5808e484e47a99498978747a62839683502.png'])
Z(z[45])
Z(z[46])
Z(z[47])
Z(z[48])
Z([3,'https://p0.meituan.net/mpe/262104f284265d4e4b88ae36630059d9219773.png'])
Z(z[50])
Z(z[46])
Z(z[52])
Z([3,'btnTextArea'])
Z([a,[[12],[[6],[[7],[3,'JSON']],[3,'stringify']],[[5],[[6],[[7],[3,'popData']],[3,'skin']]]],[3,' 点击抽红包']])
Z(z[53])
Z([3,'https://p0.meituan.net/mpe/4e7959e9a6dceaf159b6f9a266ca51e144637.png'])
Z(z[55])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_15=true;
var x=['./asyncPackages/standardLanding/52bf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_15_1()
var bMQ=_v()
_(r,bMQ)
if(_oz(z,0,e,s,gg)){bMQ.wxVkey=1
var oNQ=_mz(z,'agde',['bindclose',1,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var xOQ=_n('view')
_rz(z,xOQ,'class',15,e,s,gg)
var oPQ=_n('view')
_rz(z,oPQ,'class',16,e,s,gg)
var fQQ=_n('view')
_rz(z,fQQ,'class',17,e,s,gg)
var cRQ=_mz(z,'aebi',['class',18,'src',1,'webpConf',2],[],e,s,gg)
_(fQQ,cRQ)
_(oPQ,fQQ)
var hSQ=_mz(z,'view',['bind:animationend',21,'class',1],[],e,s,gg)
var oTQ=_mz(z,'aebi',['class',23,'src',1,'webpConf',2],[],e,s,gg)
_(hSQ,oTQ)
var cUQ=_v()
_(hSQ,cUQ)
var oVQ=function(aXQ,lWQ,tYQ,gg){
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,29,aXQ,lWQ,gg)){b1Q.wxVkey=1
var o2Q=_n('view')
_rz(z,o2Q,'class',30,aXQ,lWQ,gg)
var x3Q=_n('text')
_rz(z,x3Q,'class',31,aXQ,lWQ,gg)
var o4Q=_oz(z,32,aXQ,lWQ,gg)
_(x3Q,o4Q)
_(o2Q,x3Q)
var f5Q=_mz(z,'aebi',['class',33,'src',1,'webpConf',2],[],aXQ,lWQ,gg)
_(o2Q,f5Q)
_(b1Q,o2Q)
}
b1Q.wxXCkey=1
b1Q.wxXCkey=3
return tYQ
}
cUQ.wxXCkey=4
_2z(z,27,oVQ,e,s,gg,cUQ,'item','index','index')
var c6Q=_v()
_(hSQ,c6Q)
var h7Q=function(c9Q,o8Q,o0Q,gg){
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,39,c9Q,o8Q,gg)){aBR.wxVkey=1
var tCR=_n('view')
_rz(z,tCR,'class',40,c9Q,o8Q,gg)
var eDR=_n('text')
_rz(z,eDR,'class',41,c9Q,o8Q,gg)
var bER=_oz(z,42,c9Q,o8Q,gg)
_(eDR,bER)
_(tCR,eDR)
var oFR=_mz(z,'aebi',['class',43,'src',1,'webpConf',2],[],c9Q,o8Q,gg)
_(tCR,oFR)
_(aBR,tCR)
}
aBR.wxXCkey=1
aBR.wxXCkey=3
return o0Q
}
c6Q.wxXCkey=4
_2z(z,37,h7Q,e,s,gg,c6Q,'item','index','index')
_(oPQ,hSQ)
var xGR=_mz(z,'view',['bind:tap',46,'class',1],[],e,s,gg)
var oHR=_mz(z,'aebi',['class',48,'src',1,'webpConf',2],[],e,s,gg)
_(xGR,oHR)
_(oPQ,xGR)
var fIR=_mz(z,'view',['bind:tap',51,'class',1],[],e,s,gg)
var cJR=_mz(z,'aebi',['class',53,'src',1,'webpConf',2],[],e,s,gg)
_(fIR,cJR)
_(oPQ,fIR)
_(xOQ,oPQ)
_(oNQ,xOQ)
_(bMQ,oNQ)
}
else{bMQ.wxVkey=2
var hKR=_mz(z,'agde',['bindclose',56,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var oLR=_n('view')
_rz(z,oLR,'class',70,e,s,gg)
var cMR=_n('view')
_rz(z,cMR,'class',71,e,s,gg)
var oNR=_mz(z,'aebi',['class',72,'src',1,'webpConf',2],[],e,s,gg)
_(cMR,oNR)
var lOR=_n('view')
_rz(z,lOR,'class',75,e,s,gg)
var aPR=_mz(z,'aebi',['class',76,'src',1,'webpConf',2],[],e,s,gg)
_(lOR,aPR)
_(cMR,lOR)
var tQR=_n('view')
_rz(z,tQR,'class',79,e,s,gg)
var eRR=_mz(z,'aebi',['class',80,'src',1,'webpConf',2],[],e,s,gg)
_(tQR,eRR)
_(cMR,tQR)
var bSR=_mz(z,'view',['bind:animationend',83,'class',1],[],e,s,gg)
var oTR=_mz(z,'aebi',['class',85,'src',1,'webpConf',2],[],e,s,gg)
_(bSR,oTR)
var xUR=_v()
_(bSR,xUR)
var oVR=function(cXR,fWR,hYR,gg){
var c1R=_v()
_(hYR,c1R)
if(_oz(z,91,cXR,fWR,gg)){c1R.wxVkey=1
var o2R=_n('view')
_rz(z,o2R,'class',92,cXR,fWR,gg)
var l3R=_mz(z,'aebi',['class',93,'src',1,'webpConf',2],[],cXR,fWR,gg)
_(o2R,l3R)
var a4R=_n('text')
_rz(z,a4R,'class',96,cXR,fWR,gg)
var t5R=_oz(z,97,cXR,fWR,gg)
_(a4R,t5R)
_(o2R,a4R)
_(c1R,o2R)
}
c1R.wxXCkey=1
c1R.wxXCkey=3
return hYR
}
xUR.wxXCkey=4
_2z(z,89,oVR,e,s,gg,xUR,'item','index','index')
var e6R=_v()
_(bSR,e6R)
var b7R=function(x9R,o8R,o0R,gg){
var cBS=_v()
_(o0R,cBS)
if(_oz(z,101,x9R,o8R,gg)){cBS.wxVkey=1
var hCS=_mz(z,'aebi',['class',102,'src',1,'webpConf',2],[],x9R,o8R,gg)
_(cBS,hCS)
}
cBS.wxXCkey=1
cBS.wxXCkey=3
return o0R
}
e6R.wxXCkey=4
_2z(z,99,b7R,e,s,gg,e6R,'item','index','index')
_(cMR,bSR)
var oDS=_mz(z,'view',['bind:tap',105,'class',1],[],e,s,gg)
var cES=_mz(z,'aebi',['class',107,'src',1,'webpConf',2],[],e,s,gg)
_(oDS,cES)
_(cMR,oDS)
var oFS=_mz(z,'view',['bind:tap',110,'class',1],[],e,s,gg)
var lGS=_n('view')
_rz(z,lGS,'class',112,e,s,gg)
var aHS=_oz(z,113,e,s,gg)
_(lGS,aHS)
_(oFS,lGS)
var tIS=_mz(z,'aebi',['class',114,'src',1,'webpConf',2],[],e,s,gg)
_(oFS,tIS)
_(cMR,oFS)
_(oLR,cMR)
_(hKR,oLR)
_(bMQ,hKR)
}
bMQ.wxXCkey=1
bMQ.wxXCkey=3
bMQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/52bf.wxml'] = [$gwx43_XC_15, './asyncPackages/standardLanding/52bf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/52bf.wxml'] = $gwx43_XC_15( './asyncPackages/standardLanding/52bf.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/52bf.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/06f8.wxss"],".",[1],"pop-content{margin-top:",[0,100],";position:relative}\n.",[1],"bgContainer{height:",[0,990],"}\n.",[1],"bgContainer,.",[1],"bgImg{position:relative;width:",[0,750],"}\n.",[1],"bgImg{height:",[0,1049],"}\n.",[1],"shellContainer{left:0;position:absolute;top:",[0,163],"}\n.",[1],"shellContainer,.",[1],"shellImg{height:",[0,760],";width:",[0,750],";z-index:1}\n.",[1],"titleContainer{left:50%;position:absolute;top:",[0,-30],";transform:translate(-46%);z-index:2}\n.",[1],"titleImg{height:",[0,231],";width:",[0,615],"}\n.",[1],"wheelContainer{left:",[0,142],";position:absolute;top:",[0,215],"}\n.",[1],"wheelContainer,.",[1],"wheelImg{height:",[0,470],";width:",[0,470],";z-index:2}\n.",[1],"pointerContainer{height:",[0,264],";top:",[0,320],";width:",[0,238],";z-index:3}\n.",[1],"btnContainer,.",[1],"pointerContainer{left:50%;position:absolute;transform:translate(-50%)}\n.",[1],"btnContainer{bottom:0;z-index:10}\n.",[1],"btnTextArea{align-items:center;color:#8b0d00;display:flex;font-family:PingFangSC-Medium;font-size:",[0,34],";height:",[0,98],";justify-content:center;letter-spacing:0;line-height:",[0,40],";position:absolute;text-align:center;top:",[0,-2],";width:",[0,549],"}\n.",[1],"btnImg{height:",[0,98],";width:",[0,540],";z-index:2}\n.",[1],"pointerImg{height:",[0,264],";width:",[0,238],";z-index:3}\n.",[1],"bagContainer{position:absolute}\n.",[1],"bagContainer,.",[1],"couponBagImg{height:",[0,84],";width:",[0,123],"}\n.",[1],"bag1{left:",[0,30],";top:",[0,120],";transform:rotate(-60deg)}\n.",[1],"bag2{right:",[0,30],";top:",[0,114],";transform:rotate(60deg)}\n.",[1],"bag3{bottom:",[0,40],";left:",[0,180],"}\n.",[1],"luck{height:",[0,80],";position:absolute;width:",[0,80],"}\n.",[1],"luck1{left:",[0,192],";top:",[0,30],"}\n.",[1],"luck2{bottom:",[0,120],";right:",[0,40],";transform:rotate(120deg)}\n.",[1],"luck3{bottom:",[0,115],";left:",[0,45],";transform:rotate(-120deg)}\n.",[1],"bagValue{color:#ffe6ca;font-size:",[0,30],";font-weight:700;left:50%;letter-spacing:",[0,4.55],";position:absolute;text-align:center;text-shadow:",[0,1]," ",[0,1]," ",[0,1]," rgba(145,0,0,.38);top:50%;transform:translate(-50%,-50%);white-space:nowrap}\n.",[1],"rotate1{animation:rotate-1 2.5s ease-in-out;animation-fill-mode:forwards}\n@keyframes rotate-1{0%{transform:rotate(0deg)}\nto{transform:rotate(2220deg)}\n}.",[1],"cqshellImg{height:",[0,889],";width:",[0,634],"}\n.",[1],"cqwheelContainer{height:",[0,480],";left:",[0,77],";position:absolute;top:",[0,214],";width:",[0,480],";z-index:2}\n.",[1],"flash{left:0;top:",[0,136],"}\n.",[1],"flash,.",[1],"hands{position:absolute}\n.",[1],"hands{left:",[0,70],";top:",[0,97],"}\n.",[1],"rotate-success{animation:rotate-success 2.5s;animation-fill-mode:forwards;animation-timing-function:cubic-bezier(.4,0,0,.99)}\n.",[1],"rotate-fail{animation:rotate-fail 2.5s;animation-fill-mode:forwards;animation-timing-function:cubic-bezier(.4,0,0,.99)}\n@keyframes rotate-success{0%{transform:rotate(0deg)}\nto{transform:rotate(6turn)}\n}@keyframes rotate-fail{0%{transform:rotate(0deg)}\nto{transform:rotate(2110deg)}\n}.",[1],"close-container{height:",[0,54],";position:absolute;right:",[0,0],";top:",[0,-27],";width:",[0,54],";z-index:99}\n.",[1],"close-button{box-sizing:border-box;display:block;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"new-user-close{right:",[0,84],"}\n",],undefined,{path:"./asyncPackages/standardLanding/52bf.wxss"});
}$gwx43_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_16 || [];
function gz$gwx43_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleMaskClick'])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'customIpxBarColor']])
Z([[7],[3,'hidden']])
Z([[7],[3,'isFullScreen']])
Z([[7],[3,'isCatchTouchMove']])
Z([[7],[3,'isShowIpxBar']])
Z([[7],[3,'legacyPopupHeight']])
Z([[7],[3,'lockScroll']])
Z([[7],[3,'maskStyle']])
Z([[7],[3,'show']])
Z([[7],[3,'mask']])
Z([[7],[3,'showCloseButton']])
Z([[7],[3,'slideAnimation']])
Z([[7],[3,'type']])
Z([[7],[3,'useLegacySlideAnimation']])
Z([[7],[3,'zIndex']])
Z([3,'mainContent'])
Z([a,[3,'max-height: '],[[7],[3,'maxHeight']],[3,'rpx; '],[[7],[3,'customStyle']]])
Z([3,'closePop'])
Z([3,'closeButton-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showCloseButton']]],[[7],[3,'closeBtnPosi']]])
Z([a,[3,'closeButton-style '],[[7],[3,'closeBtnPosi']]])
Z([[7],[3,'closeBtnStyle']])
Z([1,true])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
Z([[9],[[8],'width',[1,'54rpx']],[[8],'height',[1,'54rpx']]])
Z([3,'popupContent'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_16=true;
var x=['./asyncPackages/standardLanding/548a.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_16_1()
var bKS=_mz(z,'gadc',['bind:maskclick',0,'containerStyle',1,'customIpxBarColor',1,'hidden',2,'isFullScreen',3,'isCatchTouchMove',4,'isShowIpxBar',5,'legacyPopupHeight',6,'lockScroll',7,'maskStyle',8,'show',9,'showMask',10,'showCloseButton',11,'slideAnimation',12,'type',13,'useLegacySlideAnimation',14,'zIndex',15],[],e,s,gg)
var oLS=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var xMS=_mz(z,'view',['bindtap',19,'class',1,'hidden',2],[],e,s,gg)
var oNS=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var fOS=_mz(z,'aebi',['isBlockImg',24,'src',1,'webpConf',2],[],e,s,gg)
_(oNS,fOS)
_(xMS,oNS)
_(oLS,xMS)
var cPS=_n('view')
_rz(z,cPS,'class',27,e,s,gg)
var hQS=_n('slot')
_(cPS,hQS)
_(oLS,cPS)
_(bKS,oLS)
_(r,bKS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/548a.wxml'] = [$gwx43_XC_16, './asyncPackages/standardLanding/548a.wxml'];else __wxAppCode__['asyncPackages/standardLanding/548a.wxml'] = $gwx43_XC_16( './asyncPackages/standardLanding/548a.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/548a.wxss'] = setCssToHead([".",[1],"closeButton-container{width:100%}\n.",[1],"closeButton-style{box-sizing:border-box;display:block;height:",[0,54],";position:absolute;right:0;top:",[0,-96],";width:",[0,54],";z-index:200}\n.",[1],"under{bottom:",[0,-102],";left:50%;top:unset;transform:translateX(-50%)}\n.",[1],"mainContent{align-items:center;display:flex;flex-direction:column;height:auto;justify-content:center;max-width:100vw;position:relative}\n.",[1],"popupContent{position:relative;width:100%;z-index:101}\n",],undefined,{path:"./asyncPackages/standardLanding/548a.wxss"});
}$gwx43_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_17 || [];
function gz$gwx43_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[7],[3,'show']])
Z(z[1])
Z([3,'center'])
Z([3,'100'])
Z([3,'free-pop'])
Z([3,'bg'])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'640rpx']]])
Z([3,'free-content'])
Z([3,'free-content-text'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'free-content-countdown'])
Z([[7],[3,'day']])
Z([a,[[7],[3,'day']],[3,'天']])
Z([3,'margin: 0 10rpx;margin-top: -4rpx'])
Z([3,'countdown-num'])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[7],[3,'endTimeNoDay']]]],[3,'hour']]])
Z([3,':'])
Z(z[24])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[7],[3,'endTimeNoDay']]]],[3,'minute']]])
Z(z[26])
Z(z[24])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[7],[3,'endTimeNoDay']]]],[3,'second']]])
Z([3,'后失效'])
Z([3,'close'])
Z([3,'free-bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_17=true;
var x=['./asyncPackages/standardLanding/582d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_17_1()
var cSS=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'mask',6,'maskStyle',7,'show',8,'showCloseButton',9,'type',10,'zIndex',11],[],e,s,gg)
var oTS=_n('view')
_rz(z,oTS,'class',13,e,s,gg)
var lUS=_mz(z,'aebi',['class',14,'src',1,'webpConf',2],[],e,s,gg)
_(oTS,lUS)
var aVS=_n('view')
_rz(z,aVS,'class',17,e,s,gg)
var tWS=_n('view')
_rz(z,tWS,'class',18,e,s,gg)
var eXS=_oz(z,19,e,s,gg)
_(tWS,eXS)
_(aVS,tWS)
var bYS=_n('view')
_rz(z,bYS,'class',20,e,s,gg)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,21,e,s,gg)){oZS.wxVkey=1
var x1S=_n('view')
var o2S=_oz(z,22,e,s,gg)
_(x1S,o2S)
_(oZS,x1S)
}
var f3S=_n('view')
_rz(z,f3S,'style',23,e,s,gg)
var c4S=_n('view')
_rz(z,c4S,'class',24,e,s,gg)
var h5S=_oz(z,25,e,s,gg)
_(c4S,h5S)
_(f3S,c4S)
var o6S=_oz(z,26,e,s,gg)
_(f3S,o6S)
var c7S=_n('view')
_rz(z,c7S,'class',27,e,s,gg)
var o8S=_oz(z,28,e,s,gg)
_(c7S,o8S)
_(f3S,c7S)
var l9S=_oz(z,29,e,s,gg)
_(f3S,l9S)
var a0S=_n('view')
_rz(z,a0S,'class',30,e,s,gg)
var tAT=_oz(z,31,e,s,gg)
_(a0S,tAT)
_(f3S,a0S)
_(bYS,f3S)
var eBT=_n('view')
var bCT=_oz(z,32,e,s,gg)
_(eBT,bCT)
_(bYS,eBT)
oZS.wxXCkey=1
_(aVS,bYS)
_(oTS,aVS)
var oDT=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
_(oTS,oDT)
_(cSS,oTS)
_(r,cSS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = [$gwx43_XC_17, './asyncPackages/standardLanding/582d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = $gwx43_XC_17( './asyncPackages/standardLanding/582d.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/582d.wxss'] = setCssToHead([".",[1],"free-pop{position:relative}\n.",[1],"bg,.",[1],"free-pop{height:",[0,640],";width:",[0,600],"}\n.",[1],"free-content{left:0;position:absolute;top:",[0,250],";width:100%}\n.",[1],"free-content-text{color:#f20000;font-size:",[0,42],";font-weight:700;line-height:",[0,59],";text-align:center}\n.",[1],"free-content-countdown{align-items:center;color:#f20000;display:flex;flex-direction:row;font-size:",[0,30],";font-weight:700;justify-content:center;margin-top:",[0,16],"}\n.",[1],"countdown-num{background:#ff2d2d;border-radius:",[0,7],";color:#fff;display:inline-block;font-size:",[0,24],";height:",[0,36],";text-align:center;width:",[0,36],"}\n.",[1],"free-bottom{bottom:0;height:",[0,154],";line-height:",[0,154],";position:absolute;text-align:center;width:100%}\n",],undefined,{path:"./asyncPackages/standardLanding/582d.wxss"});
}$gwx43_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_18 || [];
function gz$gwx43_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: 26rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'gift gift-ani'])
Z([3,'gift-bg'])
Z([3,'https://p0.meituan.net/travelcube/3ac19f1b2477896086b996a1827447da29523.png'])
Z([[9],[[8],'width',[1,'610rpx']],[[8],'height',[1,'610rpx']]])
Z([3,'gift-amount'])
Z([3,'total'])
Z([[6],[[7],[3,'popData']],[3,'totalList']])
Z([3,'index'])
Z([a,[3,'total-item '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,1]],[1,'total-item-ani'],[1,'total-item-un-ani']],[3,' total-item-ani-'],[[7],[3,'index']]])
Z([3,'num'])
Z([[7],[3,'item']])
Z([a,[[7],[3,'num']]])
Z([3,'total-unit'])
Z([3,'元'])
Z([3,'gift-list'])
Z([[6],[[7],[3,'popData']],[3,'gifts']])
Z(z[21])
Z([a,[3,'gift-item gift-item-len-'],[[6],[[6],[[7],[3,'popData']],[3,'gifts']],[3,'length']],[3,' gift-item-'],[[6],[[7],[3,'item']],[3,'type']],[3,' gift-item-'],z[22][4]])
Z([3,'gift-item-bg'])
Z([[6],[[7],[3,'item']],[3,'bg']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'190rpx']]])
Z([3,'item-wrap'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'item-tag'])
Z([3,'item-tag-bg'])
Z([a,[[6],[[7],[3,'item']],[3,'tag']]])
Z([3,'item-amount'])
Z([3,'amount'])
Z([a,[[6],[[7],[3,'item']],[3,'amount']]])
Z([3,'item-unit'])
Z([a,[[6],[[7],[3,'item']],[3,'unit']]])
Z([3,'item-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'desc']]])
Z([[6],[[7],[3,'popData']],[3,'showCountdown']])
Z([3,'countdown'])
Z([3,'handler'])
Z([[6],[[7],[3,'popData']],[3,'countdownTime']])
Z([1,1500])
Z(z[48])
Z([3,'display: inline'])
Z([3,'s后自动跳转'])
Z([3,'footer'])
Z(z[49])
Z([3,'footer-bg'])
Z([3,'https://p0.meituan.net/travelcube/cb6b76e9f3350fdf7376047b418bf68916867.png'])
Z([[9],[[8],'width',[1,'598rpx']],[[8],'height',[1,'316rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_18=true;
var x=['./asyncPackages/standardLanding/5aea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_18_1()
var oFT=_mz(z,'agde',['showCloseButton',-1,'bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'type',10,'zIndex',11],[],e,s,gg)
var fGT=_n('view')
_rz(z,fGT,'class',13,e,s,gg)
var hIT=_n('view')
_rz(z,hIT,'class',14,e,s,gg)
var oJT=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(hIT,oJT)
var cKT=_n('view')
_rz(z,cKT,'class',18,e,s,gg)
var oLT=_n('view')
_rz(z,oLT,'class',19,e,s,gg)
var lMT=_v()
_(oLT,lMT)
var aNT=function(ePT,tOT,bQT,gg){
var xST=_n('view')
_rz(z,xST,'class',22,ePT,tOT,gg)
var oTT=_v()
_(xST,oTT)
var fUT=function(hWT,cVT,oXT,gg){
var oZT=_n('view')
var l1T=_oz(z,25,hWT,cVT,gg)
_(oZT,l1T)
_(oXT,oZT)
return oXT
}
oTT.wxXCkey=2
_2z(z,24,fUT,ePT,tOT,gg,oTT,'num','index','')
_(bQT,xST)
return bQT
}
lMT.wxXCkey=2
_2z(z,20,aNT,e,s,gg,lMT,'item','index','index')
_(cKT,oLT)
var a2T=_n('view')
_rz(z,a2T,'class',26,e,s,gg)
var t3T=_oz(z,27,e,s,gg)
_(a2T,t3T)
_(cKT,a2T)
_(hIT,cKT)
var e4T=_n('view')
_rz(z,e4T,'class',28,e,s,gg)
var b5T=_v()
_(e4T,b5T)
var o6T=function(o8T,x7T,f9T,gg){
var hAU=_n('view')
_rz(z,hAU,'class',31,o8T,x7T,gg)
var oBU=_mz(z,'aebi',['class',32,'src',1,'webpConf',2],[],o8T,x7T,gg)
_(hAU,oBU)
var cCU=_n('view')
_rz(z,cCU,'class',35,o8T,x7T,gg)
var oDU=_v()
_(cCU,oDU)
if(_oz(z,36,o8T,x7T,gg)){oDU.wxVkey=1
var lEU=_n('view')
_rz(z,lEU,'class',37,o8T,x7T,gg)
var aFU=_n('view')
_rz(z,aFU,'class',38,o8T,x7T,gg)
_(lEU,aFU)
var tGU=_oz(z,39,o8T,x7T,gg)
_(lEU,tGU)
_(oDU,lEU)
}
var eHU=_n('view')
_rz(z,eHU,'class',40,o8T,x7T,gg)
var bIU=_n('view')
_rz(z,bIU,'class',41,o8T,x7T,gg)
var oJU=_oz(z,42,o8T,x7T,gg)
_(bIU,oJU)
_(eHU,bIU)
var xKU=_n('view')
_rz(z,xKU,'class',43,o8T,x7T,gg)
var oLU=_oz(z,44,o8T,x7T,gg)
_(xKU,oLU)
_(eHU,xKU)
_(cCU,eHU)
var fMU=_n('view')
_rz(z,fMU,'class',45,o8T,x7T,gg)
var cNU=_oz(z,46,o8T,x7T,gg)
_(fMU,cNU)
_(cCU,fMU)
oDU.wxXCkey=1
_(hAU,cCU)
_(f9T,hAU)
return f9T
}
b5T.wxXCkey=4
_2z(z,29,o6T,e,s,gg,b5T,'item','index','index')
_(hIT,e4T)
_(fGT,hIT)
var cHT=_v()
_(fGT,cHT)
if(_oz(z,47,e,s,gg)){cHT.wxVkey=1
var hOU=_n('view')
_rz(z,hOU,'class',48,e,s,gg)
var oPU=_mz(z,'geib',['bindcountdownEnd',49,'countdown',1,'delay',2,'id',3,'style',4],[],e,s,gg)
_(hOU,oPU)
var cQU=_oz(z,54,e,s,gg)
_(hOU,cQU)
_(cHT,hOU)
}
var oRU=_n('view')
_rz(z,oRU,'class',55,e,s,gg)
var lSU=_mz(z,'aebi',['bindtap',56,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(oRU,lSU)
_(fGT,oRU)
cHT.wxXCkey=1
cHT.wxXCkey=3
_(oFT,fGT)
_(r,oFT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5aea.wxml'] = [$gwx43_XC_18, './asyncPackages/standardLanding/5aea.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5aea.wxml'] = $gwx43_XC_18( './asyncPackages/standardLanding/5aea.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/5aea.wxss'] = setCssToHead(["@keyframes new-cus-total-amount{0%{transform:translateY(0)}\nto{transform:translateY(",[0,-500],")}\n}@keyframes new-cus-gift-pannel{0%{transform:translateY(",[0,208],")}\nto{transform:translateY(0)}\n}@keyframes new-cus-gift-item{0%{transform:translateY(0)}\n50%{transform:translateY(",[0,-20],")}\nto{transform:translateY(0)}\n}.",[1],"total-item-ani.",[1],"total-item-ani-0{animation:new-cus-total-amount 475ms linear both}\n.",[1],"total-item-ani.",[1],"total-item-ani-1{animation:new-cus-total-amount 525ms linear both}\n.",[1],"total-item-ani.",[1],"total-item-ani-2{animation:new-cus-total-amount 575ms linear both}\n.",[1],"total-item-ani.",[1],"total-item-ani-3{animation:new-cus-total-amount 625ms linear both}\n.",[1],"gift-ani{animation:new-cus-gift-pannel 295ms linear both;animation-delay:.83s}\n.",[1],"gift-item-0{animation:new-cus-gift-item .25s linear both;animation-delay:1s}\n.",[1],"gift-item-1{animation:new-cus-gift-item .25s linear both;animation-delay:1.08s}\n.",[1],"gift-item-2{animation:new-cus-gift-item .25s linear both;animation-delay:1165ms}\n.",[1],"pop-content{height:",[0,828],"}\n.",[1],"gift,.",[1],"pop-content{box-sizing:border-box;position:relative;width:",[0,610],"}\n.",[1],"gift{height:",[0,610],";padding-top:",[0,260],";transform:translateY(",[0,208],")}\n.",[1],"gift-bg,.",[1],"gift-item-bg,.",[1],"item-tag-bg{left:0;position:absolute;top:0}\n.",[1],"gift-amount{color:red;justify-content:center}\n.",[1],"gift-amount,.",[1],"total{align-items:center;display:flex;position:relative}\n.",[1],"total{font-family:PingFangSC-Medium;height:",[0,100],";margin:",[0,24]," 0 ",[0,16],";overflow:hidden;text-align:start}\n.",[1],"total-item{font-size:",[0,90],";font-weight:500;height:",[0,100],";line-height:",[0,100],";position:relative;text-align:center;transform:translateY(0)}\n.",[1],"total-unit{font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;line-height:",[0,112],";margin:",[0,30]," 0 0 ",[0,8],"}\n.",[1],"gift-list{display:flex;justify-content:center;position:relative}\n.",[1],"gift-item{color:#fff;font-family:PingFangSC-Medium;font-weight:500;height:",[0,190],";margin-right:",[0,10],";position:relative;width:",[0,160],"}\n.",[1],"gift-item-len-2{margin-right:",[0,30],"}\n.",[1],"gift-item-cash{color:#07c160}\n.",[1],"gift-item:last-child{margin-right:0}\n.",[1],"item-wrap{justify-content:center;padding-top:",[0,36],";position:relative;text-align:center}\n.",[1],"item-tag{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,36],";left:50%;line-height:",[0,36],";padding:0 ",[0,8],";position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}\n.",[1],"item-tag-bg{background:#ffeaeb;border-radius:0 0 ",[0,12]," ",[0,12],";height:100%;opacity:.24;width:100%}\n.",[1],"item-amount{align-items:center;display:flex;font-size:",[0,60],";height:",[0,100],";justify-content:center;line-height:",[0,100],"}\n.",[1],"item-unit{margin-top:",[0,18],"}\n.",[1],"item-desc,.",[1],"item-unit{font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"item-desc{color:#fff;height:",[0,42],";margin-top:",[0,4],"}\n.",[1],"footer{bottom:0;left:",[0,6],";position:absolute}\n.",[1],"countdown{color:#fff;font-size:",[0,30],";font-weight:700;padding-top:",[0,242],";position:relative;text-align:center}\n",],undefined,{path:"./asyncPackages/standardLanding/5aea.wxss"});
}$gwx43_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_19 || [];
function gz$gwx43_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isCatchTouchMove']],[1,'handleTouchMove'],[1,'']])
Z([a,[3,'bitc-pop bitc-pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'bitc-pop--show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'hidden']],[1,'bitc-pop--hide'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'slideAnimation']],[1,'slide-animation'],[1,'']]])
Z([a,[3,'--bottom:'],[[12],[[6],[[7],[3,'tools']],[3,'calBottom']],[[5],[[5],[[5],[[5],[[7],[3,'isIpx']]],[[7],[3,'type']]],[[7],[3,'isShowIpxBar']]],[[7],[3,'isShowTabBarBlock']]]],[3,';'],[[7],[3,'popupStyle']],[3,';']])
Z([[7],[3,'showMask']])
Z([3,'handleMaskClick'])
Z([1,true])
Z([a,[3,'bitc-pop__mask '],[[2,'?:'],[[7],[3,'showOverlay']],[1,''],[1,'bitc-pop__mask--hide']]])
Z([a,[3,'z-index: var(--bitc-pop-base-z-index, '],[[7],[3,'zIndex']],[3,'); '],[[7],[3,'maskStyle']]])
Z([a,[3,'bitc-pop__container '],[[2,'?:'],[[7],[3,'isShowTabBarBlock']],[1,'has-custom-tab-bar'],[1,'']],z[1][3],[[2,'?:'],[[7],[3,'isIpx']],[1,'ipx'],[1,'']],z[1][3],[[2,'?:'],[[7],[3,'isShowIpxBar']],[1,''],[1,'ipx-bar-hidden']],z[1][3],[[2,'?:'],[[7],[3,'hideAnimation']],[1,'no-animation'],[1,'']],z[1][3],[[2,'?:'],[[2,'&&'],[[7],[3,'useLegacySlideAnimation']],[[7],[3,'isAndroid']]],[1,'legacy-mode'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'isFullScreen']],[1,'width:100%;'],[1,'']],[3,'; z-index: var(--bitc-pop-base-z-index, '],z[7][2],z[7][3],[[7],[3,'containerStyle']],z[2][3]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isIpx']],[[7],[3,'show']]],[[2,'==='],[[7],[3,'type']],[1,'bottom']]],[[7],[3,'isShowIpxBar']]])
Z([a,[[2,'?:'],[[7],[3,'isIpx']],[1,'fix-iphonex-bottom-fixed'],[1,'']],z[1][3],z[8][2]])
Z([a,[3,'background: '],[[7],[3,'customIpxBarColor']],z[9][2],z[7][2],[3,');']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_19=true;
var x=['./asyncPackages/standardLanding/5bd2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_19_1()
var eVU=_mz(z,'view',['catch:touchmove',0,'class',1,'style',1],[],e,s,gg)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,3,e,s,gg)){bWU.wxVkey=1
var oXU=_mz(z,'view',['bind:tap',4,'catch:touchmove',1,'class',2,'style',3],[],e,s,gg)
_(bWU,oXU)
}
var xYU=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oZU=_n('slot')
_(xYU,oZU)
_(eVU,xYU)
bWU.wxXCkey=1
_(r,eVU)
var tUU=_v()
_(r,tUU)
if(_oz(z,10,e,s,gg)){tUU.wxVkey=1
var f1U=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
_(tUU,f1U)
}
tUU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = [$gwx43_XC_19, './asyncPackages/standardLanding/5bd2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = $gwx43_XC_19( './asyncPackages/standardLanding/5bd2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/5bd2.wxss'] = setCssToHead([".",[1],"bitc-pop{display:none}\n.",[1],"bitc-pop__mask{background:rgba(0,0,0,.8);bottom:0;display:none;left:0;position:fixed;right:0;top:0;z-index:99}\n.",[1],"bitc-pop__mask--hide{background:transparent}\n.",[1],"bitc-pop__container{left:50%;opacity:0;position:fixed;top:50%;transform:translate3d(-50%,-50%,0);transform-origin:center}\n.",[1],"bitc-pop--show{display:block}\n.",[1],"bitc-pop--show .",[1],"bitc-pop__container{opacity:1}\n.",[1],"bitc-pop--show .",[1],"bitc-pop__mask{display:block}\n.",[1],"bitc-pop--show.",[1],"slide-animation .",[1],"bitc-pop__container{animation:pop-in .35s ease-in-out forwards;will-change:transform}\n.",[1],"bitc-pop--show.",[1],"slide-animation .",[1],"bitc-pop__mask{animation:fade-in .35s ease-in-out forwards}\n.",[1],"bitc-pop--hide.",[1],"slide-animation{display:block}\n.",[1],"bitc-pop--hide.",[1],"slide-animation .",[1],"bitc-pop__container{animation:pop-out .15s ease-in-out forwards}\n.",[1],"bitc-pop--hide.",[1],"slide-animation .",[1],"bitc-pop__mask{animation:fade-out .15s ease-in-out forwards;display:block}\n.",[1],"no-animation{transition:none}\n.",[1],"bitc-pop--left .",[1],"bitc-pop__container{left:0;top:50%;transform:translate3d(-100%,-50%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--left .",[1],"bitc-pop__container{transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--right .",[1],"bitc-pop__container{left:auto;right:0;top:50%;transform:translate3d(100%,-50%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--right .",[1],"bitc-pop__container{transform:translate3d(0,-50%,0)}\n.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container{bottom:0;left:50%;top:auto;transform:translate3d(-50%,100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx{bottom:",[0,68],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx.",[1],"has-custom-tab-bar{bottom:",[0,168],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx-bar-hidden{bottom:0}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"ipx-bar-hidden.",[1],"has-custom-tab-bar{bottom:",[0,98],"}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container{transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom .",[1],"bitc-pop__container.",[1],"has-custom-tab-bar{bottom:",[0,98],"}\n.",[1],"bitc-pop--top .",[1],"bitc-pop__container{left:50%;top:0;transform:translate3d(-50%,-100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--top .",[1],"bitc-pop__container{transform:translate3d(-50%,0,0)}\n.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container{left:50%;top:0;transform:translate3d(-50%,-100%,0)}\n.",[1],"bitc-pop--show.",[1],"bitc-pop--top_center .",[1],"bitc-pop__container{top:50%;transform:translate3d(-50%,-50%,0)}\n.",[1],"bitc-pop--bottom_bottom .",[1],"bitc-pop__container,.",[1],"bitc-pop--show.",[1],"bitc-pop--bottom_bottom .",[1],"bitc-pop__container{bottom:0;left:50%;top:auto;transform:translate3d(-50%,0,0)}\n.",[1],"fix-iphonex-bottom-fixed{background:#fff;bottom:0;height:",[0,80],"!important;left:0;position:fixed;width:100%;z-index:101}\n.",[1],"fix-iphonex-bottom-fixed.",[1],"has-custom-tab-bar{height:",[0,168],"!important}\n@keyframes pop-in{0%{transform:translate3d(-50%,250%,0)}\nto{transform:translate3d(-50%,0,0)}\n}@keyframes pop-out{0%{transform:translate3d(-50%,0,0)}\nto{transform:translate3d(-50%,150%,0)}\n}@keyframes fade-in{0%{opacity:0}\nto{opacity:1}\n}@keyframes fade-out{0%{opacity:1}\nto{opacity:0}\n}",],undefined,{path:"./asyncPackages/standardLanding/5bd2.wxss"});
}$gwx43_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_20 || [];
function gz$gwx43_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-result-pop'])
Z([3,'draw-result-pop__content-bg-wrap'])
Z([3,'draw-result-pop__content-bg'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/40bcba8a8c3b8f113ea862023ac705d9560451.png']])
Z([[9],[[8],'width',[1,'609rpx']],[[8],'height',[1,'609rpx']]])
Z([3,'draw-result-pop__content'])
Z([3,'draw-result-pop__text'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'draw-result-pop__countdown'])
Z([3,'距结束'])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'hour']],[3,':']])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'minute']],z[24][2]])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'second']]])
Z([3,'handleCloseDrawResultPop'])
Z([3,'draw-result-pop__btn'])
Z([3,'draw-result-pop__btn-bg'])
Z([3,'https://p1.meituan.net/mallimgs/1eccb003f7ba42e9919fffd00a3c493278767.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'draw-result-pop__btn-text'])
Z([3,'开心收下'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_20=true;
var x=['./asyncPackages/standardLanding/5f2e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_20_1()
var h3U=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var o4U=_n('view')
_rz(z,o4U,'class',14,e,s,gg)
var c5U=_n('view')
_rz(z,c5U,'class',15,e,s,gg)
var o6U=_mz(z,'aebi',['class',16,'src',1,'webpConf',2],[],e,s,gg)
_(c5U,o6U)
var l7U=_n('view')
_rz(z,l7U,'class',19,e,s,gg)
var a8U=_n('view')
_rz(z,a8U,'class',20,e,s,gg)
var t9U=_oz(z,21,e,s,gg)
_(a8U,t9U)
_(l7U,a8U)
var e0U=_n('view')
_rz(z,e0U,'class',22,e,s,gg)
var bAV=_n('text')
var oBV=_oz(z,23,e,s,gg)
_(bAV,oBV)
_(e0U,bAV)
var xCV=_n('text')
var oDV=_oz(z,24,e,s,gg)
_(xCV,oDV)
_(e0U,xCV)
var fEV=_n('text')
var cFV=_oz(z,25,e,s,gg)
_(fEV,cFV)
_(e0U,fEV)
var hGV=_n('text')
var oHV=_oz(z,26,e,s,gg)
_(hGV,oHV)
_(e0U,hGV)
_(l7U,e0U)
_(c5U,l7U)
_(o4U,c5U)
var cIV=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var oJV=_mz(z,'aebi',['class',29,'src',1,'webpConf',2],[],e,s,gg)
_(cIV,oJV)
var lKV=_n('text')
_rz(z,lKV,'class',32,e,s,gg)
var aLV=_oz(z,33,e,s,gg)
_(lKV,aLV)
_(cIV,lKV)
_(o4U,cIV)
_(h3U,o4U)
_(r,h3U)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5f2e.wxml'] = [$gwx43_XC_20, './asyncPackages/standardLanding/5f2e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5f2e.wxml'] = $gwx43_XC_20( './asyncPackages/standardLanding/5f2e.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/5f2e.wxss'] = setCssToHead([".",[1],"draw-result-pop__content-bg-wrap{box-sizing:border-box;height:",[0,609],";padding-top:",[0,346],";position:relative;width:",[0,609],"}\n.",[1],"draw-result-pop__content-bg{height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}\n.",[1],"draw-result-pop__btn{align-items:center;box-sizing:border-box;color:#8b0d00;display:flex;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:700;height:",[0,98],";justify-content:center;margin:",[0,76]," auto 0;padding:",[0,24]," 0 ",[0,34],";position:relative;width:",[0,540],"}\n.",[1],"draw-result-pop__btn-bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"draw-result-pop__btn-text{z-index:2}\n.",[1],"draw-result-pop__content{align-items:center;display:flex;flex-direction:column;left:50%;position:absolute;top:",[0,346],";transform:translateX(-50%);white-space:nowrap;z-index:2}\n.",[1],"draw-result-pop__text{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#fff;display:-webkit-box;font-size:",[0,42],";font-weight:700;height:",[0,59],";line-height:",[0,59],";overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.",[1],"draw-result-pop__countdown{align-items:center;color:#fff;display:flex;flex-direction:row;font-size:",[0,32],";height:",[0,45],";justify-content:center;line-height:",[0,45],";margin-top:",[0,16],"}\n.",[1],"draw-result-pop__free-order-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,62],";font-weight:600;letter-spacing:0;line-height:",[0,76],";margin-top:",[0,8],";text-align:center}\n",],undefined,{path:"./asyncPackages/standardLanding/5f2e.wxss"});
}$gwx43_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_21 || [];
function gz$gwx43_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-result-pop'])
Z([3,'draw-result-pop__content-bg-wrap'])
Z([3,'draw-result-pop__content-bg'])
Z([3,'https://p0.meituan.net/mallimgs/40bcba8a8c3b8f113ea862023ac705d9560451.png'])
Z([[9],[[8],'width',[1,'609rpx']],[[8],'height',[1,'609rpx']]])
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'FREE_ORDER']])
Z([3,'draw-result-pop__content'])
Z([3,'draw-result-pop__free-order-text'])
Z([a,[[6],[[7],[3,'popData']],[3,'awardName']]])
Z(z[20])
Z([3,'draw-result-pop__text'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'draw-result-pop__countdown'])
Z([3,'距结束'])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'hour']],[3,':']])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'minute']],z[28][2]])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'resultNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'second']]])
Z([3,'handleCloseDrawResultPop'])
Z([3,'draw-result-pop__btn'])
Z([3,'draw-result-pop__btn-bg'])
Z([3,'https://p1.meituan.net/mallimgs/1eccb003f7ba42e9919fffd00a3c493278767.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'draw-result-pop__btn-text'])
Z([3,'开心收下'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_21=true;
var x=['./asyncPackages/standardLanding/6011.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_21_1()
var eNV=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var bOV=_n('view')
_rz(z,bOV,'class',14,e,s,gg)
var oPV=_n('view')
_rz(z,oPV,'class',15,e,s,gg)
var oRV=_mz(z,'aebi',['class',16,'src',1,'webpConf',2],[],e,s,gg)
_(oPV,oRV)
var xQV=_v()
_(oPV,xQV)
if(_oz(z,19,e,s,gg)){xQV.wxVkey=1
var fSV=_n('view')
_rz(z,fSV,'class',20,e,s,gg)
var cTV=_n('view')
_rz(z,cTV,'class',21,e,s,gg)
var hUV=_oz(z,22,e,s,gg)
_(cTV,hUV)
_(fSV,cTV)
_(xQV,fSV)
}
else{xQV.wxVkey=2
var oVV=_n('view')
_rz(z,oVV,'class',23,e,s,gg)
var cWV=_n('view')
_rz(z,cWV,'class',24,e,s,gg)
var oXV=_oz(z,25,e,s,gg)
_(cWV,oXV)
_(oVV,cWV)
var lYV=_n('view')
_rz(z,lYV,'class',26,e,s,gg)
var aZV=_n('text')
var t1V=_oz(z,27,e,s,gg)
_(aZV,t1V)
_(lYV,aZV)
var e2V=_n('text')
var b3V=_oz(z,28,e,s,gg)
_(e2V,b3V)
_(lYV,e2V)
var o4V=_n('text')
var x5V=_oz(z,29,e,s,gg)
_(o4V,x5V)
_(lYV,o4V)
var o6V=_n('text')
var f7V=_oz(z,30,e,s,gg)
_(o6V,f7V)
_(lYV,o6V)
_(oVV,lYV)
_(xQV,oVV)
}
xQV.wxXCkey=1
_(bOV,oPV)
var c8V=_mz(z,'view',['bindtap',31,'class',1],[],e,s,gg)
var h9V=_mz(z,'aebi',['class',33,'src',1,'webpConf',2],[],e,s,gg)
_(c8V,h9V)
var o0V=_n('text')
_rz(z,o0V,'class',36,e,s,gg)
var cAW=_oz(z,37,e,s,gg)
_(o0V,cAW)
_(c8V,o0V)
_(bOV,c8V)
_(eNV,bOV)
_(r,eNV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/6011.wxml'] = [$gwx43_XC_21, './asyncPackages/standardLanding/6011.wxml'];else __wxAppCode__['asyncPackages/standardLanding/6011.wxml'] = $gwx43_XC_21( './asyncPackages/standardLanding/6011.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/6011.wxss'] = setCssToHead([".",[1],"draw-result-pop__content-bg-wrap{box-sizing:border-box;height:",[0,609],";padding-top:",[0,346],";position:relative;width:",[0,609],"}\n.",[1],"draw-result-pop__content-bg{height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}\n.",[1],"draw-result-pop__btn{align-items:center;box-sizing:border-box;color:#8b0d00;display:flex;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:700;height:",[0,98],";justify-content:center;margin:",[0,76]," auto 0;padding:",[0,24]," 0 ",[0,34],";position:relative;width:",[0,540],"}\n.",[1],"draw-result-pop__btn-bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"draw-result-pop__btn-text{z-index:2}\n.",[1],"draw-result-pop__content{align-items:center;display:flex;flex-direction:column;left:50%;position:absolute;top:",[0,346],";transform:translateX(-50%);white-space:nowrap;z-index:2}\n.",[1],"draw-result-pop__text{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#fff;display:-webkit-box;font-size:",[0,42],";font-weight:700;height:",[0,59],";line-height:",[0,59],";overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.",[1],"draw-result-pop__countdown{align-items:center;color:#fff;display:flex;flex-direction:row;font-size:",[0,32],";height:",[0,45],";justify-content:center;line-height:",[0,45],";margin-top:",[0,16],"}\n.",[1],"draw-result-pop__free-order-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,62],";font-weight:600;letter-spacing:0;line-height:",[0,76],";margin-top:",[0,8],";text-align:center}\n",],undefined,{path:"./asyncPackages/standardLanding/6011.wxss"});
}$gwx43_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_22 || [];
function gz$gwx43_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showRender']])
Z([3,'handlePopupAction'])
Z([3,'activeClick'])
Z([3,'handlePopFinish'])
Z([3,'popShown'])
Z([3,'timeout'])
Z([3,'willGoLandPage'])
Z([3,'popup-render'])
Z([[7],[3,'isPopupFlow']])
Z([[7],[3,'popData']])
Z([[7],[3,'currentIndex']])
Z([[7],[3,'popupType']])
Z([[7],[3,'renderData']])
Z(z[0])
Z([[7],[3,'showDrawPop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z([[7],[3,'showDrawResultPop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[24])
Z([[7],[3,'showCentBuyList']])
Z(z[1])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[36])
Z([[7],[3,'showLotteryWheel']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[44])
Z([[7],[3,'showFreeResultPop']])
Z(z[2])
Z(z[9])
Z(z[53])
Z([[7],[3,'showDynamicPopup']])
Z(z[1])
Z([[7],[3,'templateKey']])
Z([[9],[[9],[[9],[[9],[[8],'popupType',[[7],[3,'popupType']]],[[8],'popupIndex',[[7],[3,'currentIndex']]]],[[8],'popData',[[7],[3,'popData']]]],[[8],'show',[[7],[3,'showDynamicPopup']]]],[[8],'longTermActivityType',[[7],[3,'longTermActivityType']]]])
Z([[7],[3,'showCouponPopup']])
Z(z[1])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[61])
Z([[7],[3,'showRedPacketPopup']])
Z(z[1])
Z([1,true])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[67])
Z([[7],[3,'showDropCoupon']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'backgroundColor']]],[1,'']])
Z(z[2])
Z(z[3])
Z(z[6])
Z([3,'useNow'])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnColor']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnLink']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnLabel']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'couponList']]],[[4],[[5]]]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'url']]],[1,'']])
Z(z[74])
Z([[7],[3,'showVMarketSku']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[86])
Z([[7],[3,'showPrePayment']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[91])
Z([[7],[3,'showShareSkuPop']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[96])
Z([[7],[3,'showPromotionPop']])
Z(z[9])
Z([3,'promotionPopupClick'])
Z([3,'promotionPopupClose'])
Z([3,'promotionPopupCompMounted'])
Z([3,'promotionPopupFinish'])
Z([3,'promotionPopupGoto'])
Z([3,'promotionPopupMounted'])
Z([3,'promotionPopupNext'])
Z([3,'promotionPopupNoPop'])
Z([3,'promotionPopupStart'])
Z([3,'promotion-popup'])
Z([[7],[3,'showMtBanner']])
Z(z[1])
Z(z[9])
Z(z[113])
Z([[7],[3,'showCutOffOrderPop']])
Z(z[1])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_22=true;
var x=['./asyncPackages/standardLanding/61b3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_22_1()
var lCW=_v()
_(r,lCW)
if(_oz(z,0,e,s,gg)){lCW.wxVkey=1
var tSW=_mz(z,'fafi',['bind:popupAction',1,'bindactiveClick',1,'bindpopFinish',2,'bindpopShown',3,'bindtimeout',4,'bindwillGoLandPage',5,'id',6,'isPopupFlow',7,'popupData',8,'popupIndex',9,'popupType',10,'renderData',11,'show',12],[],e,s,gg)
_(lCW,tSW)
}
var aDW=_v()
_(r,aDW)
if(_oz(z,14,e,s,gg)){aDW.wxVkey=1
var eTW=_mz(z,'iidg',['bind:popupAction',15,'bindactiveClick',1,'bindpopFinish',2,'isPopupFlow',3,'popData',4,'popupData',5,'popupIndex',6,'popupType',7,'show',8],[],e,s,gg)
_(aDW,eTW)
}
var tEW=_v()
_(r,tEW)
if(_oz(z,24,e,s,gg)){tEW.wxVkey=1
var bUW=_mz(z,'edfa',['bind:popupAction',25,'bindactiveClick',1,'bindpopFinish',2,'bindtimeout',3,'bindwillGoLandPage',4,'isPopupFlow',5,'popData',6,'popupData',7,'popupIndex',8,'popupType',9,'show',10],[],e,s,gg)
_(tEW,bUW)
}
var eFW=_v()
_(r,eFW)
if(_oz(z,36,e,s,gg)){eFW.wxVkey=1
var oVW=_mz(z,'bbaf',['bind:popupAction',37,'isPopupFlow',1,'popData',2,'popupData',3,'popupIndex',4,'popupType',5,'show',6],[],e,s,gg)
_(eFW,oVW)
}
var bGW=_v()
_(r,bGW)
if(_oz(z,44,e,s,gg)){bGW.wxVkey=1
var xWW=_mz(z,'gbia',['bind:popupAction',45,'bindactiveClick',1,'bindpopFinish',2,'isPopupFlow',3,'popData',4,'popupIndex',5,'popupType',6,'show',7],[],e,s,gg)
_(bGW,xWW)
}
var oHW=_v()
_(r,oHW)
if(_oz(z,53,e,s,gg)){oHW.wxVkey=1
var oXW=_mz(z,'fgbf',['bindactiveClick',54,'popData',1,'show',2],[],e,s,gg)
_(oHW,oXW)
}
var xIW=_v()
_(r,xIW)
if(_oz(z,57,e,s,gg)){xIW.wxVkey=1
var fYW=_mz(z,'cfib',['bind:popupAction',58,'dyKey',1,'dyProps',2],[],e,s,gg)
_(xIW,fYW)
}
var oJW=_v()
_(r,oJW)
if(_oz(z,61,e,s,gg)){oJW.wxVkey=1
var cZW=_mz(z,'ehdb',['bind:popupAction',62,'popData',1,'popupIndex',2,'popupType',3,'show',4],[],e,s,gg)
_(oJW,cZW)
}
var fKW=_v()
_(r,fKW)
if(_oz(z,67,e,s,gg)){fKW.wxVkey=1
var h1W=_mz(z,'dadd',['bind:popupAction',68,'justUseDetainCoupon',1,'popData',2,'popupIndex',3,'popupType',4,'show',5],[],e,s,gg)
_(fKW,h1W)
}
var cLW=_v()
_(r,cLW)
if(_oz(z,74,e,s,gg)){cLW.wxVkey=1
var o2W=_mz(z,'bdjf',['bgColor',75,'bindactiveClick',1,'bindclose',2,'bindwillGoLandPage',3,'btnAction',4,'btnColor',5,'btnLink',6,'btnTxt',7,'couponData',8,'dropCouponPic',9,'showDrop',10],[],e,s,gg)
_(cLW,o2W)
}
var hMW=_v()
_(r,hMW)
if(_oz(z,86,e,s,gg)){hMW.wxVkey=1
var c3W=_mz(z,'bjaj',['bindactiveClick',87,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(hMW,c3W)
}
var oNW=_v()
_(r,oNW)
if(_oz(z,91,e,s,gg)){oNW.wxVkey=1
var o4W=_mz(z,'ddjh',['bindactiveClick',92,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(oNW,o4W)
}
var cOW=_v()
_(r,cOW)
if(_oz(z,96,e,s,gg)){cOW.wxVkey=1
var l5W=_mz(z,'efed',['bindactiveClick',97,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(cOW,l5W)
}
var oPW=_v()
_(r,oPW)
if(_oz(z,101,e,s,gg)){oPW.wxVkey=1
var a6W=_mz(z,'jafa',['apiData',102,'bindclick',1,'bindclose',2,'bindcompMounted',3,'bindfinish',4,'bindgoto',5,'bindmounted',6,'bindnext',7,'bindnoPop',8,'bindstart',9,'id',10],[],e,s,gg)
_(oPW,a6W)
}
var lQW=_v()
_(r,lQW)
if(_oz(z,113,e,s,gg)){lQW.wxVkey=1
var t7W=_mz(z,'mt-banner',['bind:popupAction',114,'popData',1,'show',2],[],e,s,gg)
_(lQW,t7W)
}
var aRW=_v()
_(r,aRW)
if(_oz(z,117,e,s,gg)){aRW.wxVkey=1
var e8W=_mz(z,'cbde',['bind:popupAction',118,'popData',1],[],e,s,gg)
_(aRW,e8W)
}
lCW.wxXCkey=1
lCW.wxXCkey=3
aDW.wxXCkey=1
aDW.wxXCkey=3
tEW.wxXCkey=1
tEW.wxXCkey=3
eFW.wxXCkey=1
eFW.wxXCkey=3
bGW.wxXCkey=1
bGW.wxXCkey=3
oHW.wxXCkey=1
oHW.wxXCkey=3
xIW.wxXCkey=1
xIW.wxXCkey=3
oJW.wxXCkey=1
oJW.wxXCkey=3
fKW.wxXCkey=1
fKW.wxXCkey=3
cLW.wxXCkey=1
cLW.wxXCkey=3
hMW.wxXCkey=1
hMW.wxXCkey=3
oNW.wxXCkey=1
oNW.wxXCkey=3
cOW.wxXCkey=1
cOW.wxXCkey=3
oPW.wxXCkey=1
oPW.wxXCkey=3
lQW.wxXCkey=1
aRW.wxXCkey=1
aRW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/61b3.wxml'] = [$gwx43_XC_22, './asyncPackages/standardLanding/61b3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/61b3.wxml'] = $gwx43_XC_22( './asyncPackages/standardLanding/61b3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/61b3.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/61b3.wxss"});
}$gwx43_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_23 || [];
function gz$gwx43_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mvComp customer-style'])
Z([[7],[3,'customStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_23=true;
var x=['./asyncPackages/standardLanding/77d2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_23_1()
var o0W=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xAX=_n('slot')
_(o0W,xAX)
_(r,o0W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = [$gwx43_XC_23, './asyncPackages/standardLanding/77d2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = $gwx43_XC_23( './asyncPackages/standardLanding/77d2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/77d2.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/77d2.wxss"});
}$gwx43_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_24 || [];
function gz$gwx43_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'margin: 84rpx 0 40rpx 0;'])
Z([3,'toUseReward'])
Z([3,'reward-pop'])
Z([a,[3,'height:'],[[7],[3,'rewardBgHeight']],[3,'rpx;background:url('],[[7],[3,'rewardBg']],[3,') no-repeat center;background-size:cover;']])
Z([[2,'==='],[[7],[3,'titleTheme']],[1,'detain']])
Z([3,'reward-pop__title-detain'])
Z([3,'reward-pop__title-detain-image'])
Z([3,'https://p0.meituan.net/scarlett/aa82bbbc12dd476b5ccd8d7b01d40e3b14733.png'])
Z([[9],[[8],'width',[1,'480rpx']],[[8],'height',[1,'112rpx']]])
Z([3,'reward-pop__title-detain-image reward-pop__title-detain-text'])
Z([a,[[2,'||'],[[6],[[7],[3,'popData']],[3,'title']],[1,'确认放弃新人专享资格吗？']]])
Z([3,'reward-pop__title'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'reward-pop__countdownWrap'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[2,'==='],[[7],[3,'titleTheme']],[1,'detain']],[1,10],[1,0]],[3,'rpx;']])
Z([3,'time-count-container'])
Z([3,'https://p1.meituan.net/mallimgs/2fa8ef1a1e3825dd19c77358720eb7815301.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z([3,'time-count-text'])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'hour']]])
Z([3,'time-count-divider'])
Z([3,':'])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'minute']]])
Z(z[35])
Z(z[36])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'second']]])
Z(z[19])
Z([3,'reward-pop__countdown-text'])
Z([3,'后结束'])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']]])
Z([3,'reward-pop__skuList'])
Z([3,'sku'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([3,'reward-pop__skuItem'])
Z([3,'reward-pop__skuItem-tag'])
Z([3,'https://p0.meituan.net/mallimgs/aa381ef3ab650a361cef76e37e8d50b96182.png'])
Z([[9],[[8],'width',[1,'134rpx']],[[8],'height',[1,'56rpx']]])
Z([3,'reward-pop__skuImg2'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPic']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'gifPicUrl']]],[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPic']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'155rpx']],[[8],'height',[1,'155rpx']]])
Z([3,'reward-pop__skuContent'])
Z([3,'reward-pop__skuTitle'])
Z([a,[[6],[[7],[3,'sku']],[3,'skuName']]])
Z([3,'reward-pop__skuPriceWrap'])
Z([3,'reward-pop__skuPrice'])
Z([3,'reward-pop__priceSymbol'])
Z([[6],[[7],[3,'item']],[3,'priceSymbolStyle']])
Z([3,'¥'])
Z([3,'reward-pop__price'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPrice']],[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]]]]])
Z([3,'reward-pop__skuPriceTag'])
Z([3,'https://p1.meituan.net/mallimgs/5288af44d7cfdc58437490147fa916f67950.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'32rpx']]])
Z([3,'reward-pop__dashContainer'])
Z([3,'reward-pop__dashPrice'])
Z([a,[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPrice']],[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'dashPrice']]]])
Z([3,'activeClick'])
Z([3,'reward-pop__btn'])
Z([3,'reward-pop__btn-img'])
Z([3,'https://p1.meituan.net/mallimgs/6366d0f1b732a482ca3076c6b80cb90543643.png'])
Z([[9],[[8],'width',[1,'552rpx']],[[8],'height',[1,'90rpx']]])
Z([3,'reward-pop__btn-text'])
Z([a,[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'okText']]],[[6],[[6],[[7],[3,'popData']],[3,'okText']],[3,'text']]],[1,'立即抢购']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'titleTheme']],[1,'detain']],[[7],[3,'popData']]],[[6],[[7],[3,'popData']],[3,'cancelText']]],[[6],[[6],[[7],[3,'popData']],[3,'cancelText']],[3,'text']]])
Z([3,'closePop'])
Z([3,'reward-pop__cancel'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'cancelText']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_24=true;
var x=['./asyncPackages/standardLanding/8444.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_24_1()
var fCX=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var cDX=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var oFX=_mz(z,'view',['bindtap',16,'class',1,'style',2],[],e,s,gg)
var cGX=_v()
_(oFX,cGX)
if(_oz(z,19,e,s,gg)){cGX.wxVkey=1
var lIX=_n('view')
_rz(z,lIX,'class',20,e,s,gg)
var aJX=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],e,s,gg)
_(lIX,aJX)
var tKX=_n('view')
_rz(z,tKX,'class',24,e,s,gg)
var eLX=_oz(z,25,e,s,gg)
_(tKX,eLX)
_(lIX,tKX)
_(cGX,lIX)
}
else{cGX.wxVkey=2
var bMX=_n('view')
_rz(z,bMX,'class',26,e,s,gg)
var oNX=_oz(z,27,e,s,gg)
_(bMX,oNX)
_(cGX,bMX)
}
var xOX=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var fQX=_n('view')
_rz(z,fQX,'class',30,e,s,gg)
var cRX=_mz(z,'aebi',['src',31,'webpConf',1],[],e,s,gg)
_(fQX,cRX)
var hSX=_n('view')
_rz(z,hSX,'class',33,e,s,gg)
var oTX=_oz(z,34,e,s,gg)
_(hSX,oTX)
_(fQX,hSX)
_(xOX,fQX)
var cUX=_n('view')
_rz(z,cUX,'class',35,e,s,gg)
var oVX=_oz(z,36,e,s,gg)
_(cUX,oVX)
_(xOX,cUX)
var lWX=_n('view')
_rz(z,lWX,'class',37,e,s,gg)
var aXX=_mz(z,'aebi',['src',38,'webpConf',1],[],e,s,gg)
_(lWX,aXX)
var tYX=_n('view')
_rz(z,tYX,'class',40,e,s,gg)
var eZX=_oz(z,41,e,s,gg)
_(tYX,eZX)
_(lWX,tYX)
_(xOX,lWX)
var b1X=_n('view')
_rz(z,b1X,'class',42,e,s,gg)
var o2X=_oz(z,43,e,s,gg)
_(b1X,o2X)
_(xOX,b1X)
var x3X=_n('view')
_rz(z,x3X,'class',44,e,s,gg)
var o4X=_mz(z,'aebi',['src',45,'webpConf',1],[],e,s,gg)
_(x3X,o4X)
var f5X=_n('view')
_rz(z,f5X,'class',47,e,s,gg)
var c6X=_oz(z,48,e,s,gg)
_(f5X,c6X)
_(x3X,f5X)
_(xOX,x3X)
var oPX=_v()
_(xOX,oPX)
if(_oz(z,49,e,s,gg)){oPX.wxVkey=1
var h7X=_n('view')
_rz(z,h7X,'class',50,e,s,gg)
var o8X=_oz(z,51,e,s,gg)
_(h7X,o8X)
_(oPX,h7X)
}
oPX.wxXCkey=1
_(oFX,xOX)
var oHX=_v()
_(oFX,oHX)
if(_oz(z,52,e,s,gg)){oHX.wxVkey=1
var c9X=_n('view')
_rz(z,c9X,'class',53,e,s,gg)
var o0X=_v()
_(c9X,o0X)
var lAY=function(tCY,aBY,eDY,gg){
var oFY=_n('view')
_rz(z,oFY,'class',57,tCY,aBY,gg)
var xGY=_mz(z,'aebi',['class',58,'src',1,'webpConf',2],[],tCY,aBY,gg)
_(oFY,xGY)
var oHY=_mz(z,'aebi',['class',61,'src',1,'webpConf',2],[],tCY,aBY,gg)
_(oFY,oHY)
var fIY=_n('view')
_rz(z,fIY,'class',64,tCY,aBY,gg)
var cJY=_n('view')
_rz(z,cJY,'class',65,tCY,aBY,gg)
var hKY=_oz(z,66,tCY,aBY,gg)
_(cJY,hKY)
_(fIY,cJY)
var oLY=_n('view')
_rz(z,oLY,'class',67,tCY,aBY,gg)
var cMY=_n('view')
_rz(z,cMY,'class',68,tCY,aBY,gg)
var oNY=_mz(z,'text',['class',69,'style',1],[],tCY,aBY,gg)
var lOY=_oz(z,71,tCY,aBY,gg)
_(oNY,lOY)
_(cMY,oNY)
var aPY=_n('text')
_rz(z,aPY,'class',72,tCY,aBY,gg)
var tQY=_oz(z,73,tCY,aBY,gg)
_(aPY,tQY)
_(cMY,aPY)
_(oLY,cMY)
var eRY=_mz(z,'aebi',['class',74,'src',1,'webpConf',2],[],tCY,aBY,gg)
_(oLY,eRY)
_(fIY,oLY)
var bSY=_n('view')
_rz(z,bSY,'class',77,tCY,aBY,gg)
var oTY=_n('view')
_rz(z,oTY,'class',78,tCY,aBY,gg)
var xUY=_oz(z,79,tCY,aBY,gg)
_(oTY,xUY)
_(bSY,oTY)
_(fIY,bSY)
_(oFY,fIY)
_(eDY,oFY)
return eDY
}
o0X.wxXCkey=4
_2z(z,55,lAY,e,s,gg,o0X,'sku','index','skuId')
_(oHX,c9X)
}
var oVY=_mz(z,'view',['catchtap',80,'class',1],[],e,s,gg)
var fWY=_mz(z,'aebi',['class',82,'src',1,'webpConf',2],[],e,s,gg)
_(oVY,fWY)
var cXY=_n('text')
_rz(z,cXY,'class',85,e,s,gg)
var hYY=_oz(z,86,e,s,gg)
_(cXY,hYY)
_(oVY,cXY)
_(oFX,oVY)
cGX.wxXCkey=1
cGX.wxXCkey=3
oHX.wxXCkey=1
oHX.wxXCkey=3
_(cDX,oFX)
var hEX=_v()
_(cDX,hEX)
if(_oz(z,87,e,s,gg)){hEX.wxVkey=1
var oZY=_mz(z,'view',['bindtap',88,'class',1],[],e,s,gg)
var c1Y=_oz(z,90,e,s,gg)
_(oZY,c1Y)
_(hEX,oZY)
}
hEX.wxXCkey=1
_(fCX,cDX)
_(r,fCX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8444.wxml'] = [$gwx43_XC_24, './asyncPackages/standardLanding/8444.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8444.wxml'] = $gwx43_XC_24( './asyncPackages/standardLanding/8444.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/8444.wxss'] = setCssToHead([".",[1],"close-view{position:absolute;right:0;top:",[0,-96],"}\n.",[1],"drop-close-button{display:block;height:",[0,48],";width:",[0,48],"}\n.",[1],"drop-close-button,.",[1],"reward-pop{box-sizing:border-box;position:relative}\n.",[1],"reward-pop{align-items:center;display:flex;flex-direction:column;padding:",[0,28]," 0 ",[0,30],";width:",[0,600],"}\n.",[1],"reward-pop__title{color:#fff;font-size:",[0,38],";font-weight:700;height:",[0,53],";line-height:",[0,53],"}\n.",[1],"reward-pop__countdownWrap{display:flex;flex-direction:row;margin-top:",[0,12],"}\n.",[1],"reward-pop__skuList{margin-top:",[0,26],";width:",[0,564],"}\n.",[1],"reward-pop__skuItem{align-items:center;background:#fff;border-radius:",[0,12],";box-sizing:border-box;display:flex;height:",[0,167],";justify-content:center;padding:",[0,6]," ",[0,19]," ",[0,6]," ",[0,6],";position:relative;width:100%}\n.",[1],"reward-pop__skuItem:not(:last-child){margin-bottom:",[0,12],"}\n.",[1],"reward-pop__skuImg2{box-sizing:border-box;height:",[0,155],";margin-right:",[0,12],";width:",[0,155],"}\n.",[1],"reward-pop__skuTitle{-webkit-box-orient:vertical;-webkit-line-clamp:1;color:#121924;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:700;height:",[0,40],";line-height:",[0,40],";margin-top:",[0,15],";overflow:hidden;text-overflow:ellipsis;white-space:normal;word-break:break-all}\n.",[1],"reward-pop__skuPriceWrap{display:flex;height:",[0,32],";margin-top:",[0,12],"}\n.",[1],"reward-pop__skuPrice{align-items:baseline;display:flex}\n.",[1],"reward-pop__skuPriceTag{height:",[0,32],";margin-left:",[0,6],";width:",[0,90],"}\n.",[1],"reward-pop__priceSymbol{font-size:",[0,24],";width:",[0,22],"}\n.",[1],"reward-pop__price,.",[1],"reward-pop__priceSymbol{color:#ff1929;font-weight:700;height:",[0,32],";line-height:",[0,32],"}\n.",[1],"reward-pop__price{font-size:",[0,40],"}\n.",[1],"reward-pop__dashContainer{display:flex;flex-direction:row;margin-top:",[0,6],"}\n.",[1],"reward-pop__dashPrice{color:#95989e;font-size:",[0,24],";height:",[0,32],";line-height:",[0,32],"}\n.",[1],"reward-pop__skuItem-tag{bottom:0;height:",[0,56],";position:absolute;right:0;width:",[0,134],"}\n.",[1],"reward-pop__skuContent{display:flex;flex:1;flex-direction:column}\n.",[1],"reward-pop__btn{align-items:center;color:#db1716;display:flex;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:700;height:",[0,90],";justify-content:center;margin-top:",[0,30],";position:relative;width:",[0,552],"}\n.",[1],"reward-pop__btn-img{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"reward-pop__btn-text{z-index:2}\n.",[1],"time-count-container{height:",[0,62],";position:relative;width:",[0,62],"}\n.",[1],"time-count-text{bottom:0;color:#ff1b24;left:0;position:absolute;right:0;top:0}\n.",[1],"time-count-divider,.",[1],"time-count-text{font-size:",[0,32],";font-weight:700;line-height:",[0,62],";text-align:center}\n.",[1],"time-count-divider{color:#fff;width:",[0,21],"}\n.",[1],"reward-pop__title-detain{font-weight:700;height:",[0,51],";width:100%}\n.",[1],"reward-pop__title-detain-image{left:50%;position:absolute;top:",[0,-41],";transform:translateX(-50%)}\n.",[1],"reward-pop__title-detain-text{align-items:center;color:#000;display:flex;font-size:",[0,32],";height:",[0,112],";justify-content:center;width:100%}\n.",[1],"reward-pop__countdown-text{align-items:center;color:#fff;display:flex;font-size:",[0,28],";justify-content:center;margin:0 0 0 ",[0,20],"}\n.",[1],"reward-pop__cancel{color:hsla(0,0%,100%,.5);font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;letter-spacing:0;line-height:",[0,40],";margin-top:",[0,24],";text-align:center;text-decoration:underline}\n",],undefined,{path:"./asyncPackages/standardLanding/8444.wxss"});
}$gwx43_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_25 || [];
function gz$gwx43_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPop']])
Z([1,true])
Z(z[1])
Z(z[0])
Z([3,'center'])
Z([1,100])
Z([3,'popMv'])
Z([3,'pop-content-container'])
Z([3,'head head-text'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'closePop'])
Z([3,'count-down-pop'])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([3,'normal-count-down'])
Z([3,'msg'])
Z([[12],[[6],[[7],[3,'tools']],[3,'transformSubTitle']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]])
Z([3,'message'])
Z([a,[[7],[3,'msg']]])
Z([3,'handleConfirm'])
Z([3,'confirm-btn confirm-text'])
Z([3,'我知道了'])
Z([3,'handleClose'])
Z([3,'clost-btn'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/cf2aa2970b91cae6eda857edac7f6123629.png'])
Z([[9],[[8],'width',[1,'30rpx']],[[8],'height',[1,'30rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_25=true;
var x=['./asyncPackages/standardLanding/8a2e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_25_1()
var l3Y=_v()
_(r,l3Y)
if(_oz(z,0,e,s,gg)){l3Y.wxVkey=1
var a4Y=_mz(z,'gadc',['isCatchTouchMove',1,'lockScroll',1,'show',2,'type',3,'zIndex',4],[],e,s,gg)
var t5Y=_mz(z,'gfdd',['noData',-1,'bind:mvReport',6],[],e,s,gg)
var e6Y=_n('view')
_rz(z,e6Y,'class',7,e,s,gg)
var b7Y=_n('view')
_rz(z,b7Y,'class',8,e,s,gg)
var o8Y=_n('view')
_rz(z,o8Y,'class',9,e,s,gg)
var x9Y=_oz(z,10,e,s,gg)
_(o8Y,x9Y)
_(b7Y,o8Y)
var o0Y=_mz(z,'ejff',['bindcountEnd',11,'customerClassWrap',1,'endTime',2,'scene',3],[],e,s,gg)
_(b7Y,o0Y)
_(e6Y,b7Y)
var fAZ=_v()
_(e6Y,fAZ)
var cBZ=function(oDZ,hCZ,cEZ,gg){
var lGZ=_n('view')
_rz(z,lGZ,'class',17,oDZ,hCZ,gg)
var aHZ=_oz(z,18,oDZ,hCZ,gg)
_(lGZ,aHZ)
_(cEZ,lGZ)
return cEZ
}
fAZ.wxXCkey=2
_2z(z,16,cBZ,e,s,gg,fAZ,'msg','index','')
var tIZ=_mz(z,'view',['bind:tap',19,'class',1],[],e,s,gg)
var eJZ=_oz(z,21,e,s,gg)
_(tIZ,eJZ)
_(e6Y,tIZ)
var bKZ=_mz(z,'aebi',['bind:tap',22,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(e6Y,bKZ)
_(t5Y,e6Y)
_(a4Y,t5Y)
_(l3Y,a4Y)
}
l3Y.wxXCkey=1
l3Y.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8a2e.wxml'] = [$gwx43_XC_25, './asyncPackages/standardLanding/8a2e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8a2e.wxml'] = $gwx43_XC_25( './asyncPackages/standardLanding/8a2e.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/8a2e.wxss'] = setCssToHead([".",[1],"pop-content-container{background:#fff;border-radius:",[0,36],";display:inline-block;height:",[0,350],";position:relative;width:",[0,624],"}\n.",[1],"head{display:flex;height:",[0,50],";justify-content:center;margin:",[0,42]," auto ",[0,20],";position:relative;width:",[0,560],"}\n.",[1],"title{padding-right:",[0,8],"}\n.",[1],"head-text{font-size:",[0,36],";font-weight:500;line-height:",[0,50],"}\n.",[1],"head-text,.",[1],"message{color:#000000e5;font-family:PingFang SC;letter-spacing:",[0,0],";text-align:center;-webkit-text-decoration:NONE;text-decoration:NONE}\n.",[1],"message{font-size:",[0,28],";font-weight:400;height:",[0,42],";line-height:",[0,42],";margin:0 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"confirm-btn,.",[1],"message{position:relative;width:",[0,560],"}\n.",[1],"confirm-btn{background:linear-gradient(98deg,#fee34d,#ffcf4d);border-radius:",[0,40],";height:",[0,80],";margin:",[0,42]," auto ",[0,0],"}\n.",[1],"confirm-text{color:#000000e5;font-family:PingFang SC;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,80],";text-align:center;-webkit-text-decoration:NONE;text-decoration:NONE}\n.",[1],"clost-btn{position:absolute;right:",[0,26],";top:",[0,26],"}\n.",[1],"count-down-pop{color:#ff2d19;font-family:PingFang SC;font-size:",[0,36],";font-weight:500;letter-spacing:",[0,0],";line-height:",[0,50],";text-align:center;-webkit-text-decoration:NONE;text-decoration:NONE}\n",],undefined,{path:"./asyncPackages/standardLanding/8a2e.wxss"});
}$gwx43_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_26 || [];
function gz$gwx43_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'pop-content'])
Z([3,'margin-top:94rpx;'])
Z([3,'avatar-wrap flex-box'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([a,[3,'avatar-item '],[[2,'+'],[1,'item-'],[[7],[3,'index']]]])
Z([3,'border-radius: 50%; border: 4rpx solid #fff'])
Z(z[2])
Z([[7],[3,'item']])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([3,'title'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']],[3,'人正在抢购']])
Z([3,'order-title'])
Z([3,'order-text'])
Z([a,[[12],[[6],[[7],[3,'mod']],[3,'getPreTitle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDesc']]]]])
Z([3,'order-bargain order-text'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayReduceAmount']]])
Z(z[28])
Z([a,[[12],[[6],[[7],[3,'mod']],[3,'getAfterTitle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDesc']]]]])
Z([3,'order-sub-wrap flex-box'])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDeadLineTime']])
Z(z[5])
Z([3,'pre-payment-popup'])
Z([3,'order-sub-text'])
Z([3,'后订单取消'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'sku-container'])
Z([a,[3,'sku-img-big '],z[20][2]])
Z([3,'border-radius: 6rpx;'])
Z(z[2])
Z([[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'120rpx']],[[8],'height',[1,'120rpx']]])
Z([3,'sku-big-wrap'])
Z([3,'sku-big-name'])
Z([a,[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuName']]])
Z([3,'sku-big-price'])
Z([a,[[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPrice']],[3,'sellPrice']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'scroll-view'])
Z(z[2])
Z(z[2])
Z([a,[3,'scroll-wrap '],[[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,3]],[1,'justify'],[1,'']]])
Z([3,'item'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'scroll-card-wrap'])
Z([3,'scroll-img'])
Z([3,'border-radius: 8rpx;'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([3,'scroll-price'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]])
Z([3,'activeClick'])
Z([3,'pop-btn flex-box'])
Z([3,'btn-text'])
Z([3,'去支付'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_26=true;
var x=['./asyncPackages/standardLanding/8ec3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_26_1()
var xMZ=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oNZ=_n('view')
_rz(z,oNZ,'class',14,e,s,gg)
var fOZ=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oRZ=_n('view')
_rz(z,oRZ,'class',17,e,s,gg)
var cSZ=_v()
_(oRZ,cSZ)
var oTZ=function(aVZ,lUZ,tWZ,gg){
var bYZ=_v()
_(tWZ,bYZ)
if(_oz(z,19,aVZ,lUZ,gg)){bYZ.wxVkey=1
var oZZ=_mz(z,'aebi',['class',20,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],aVZ,lUZ,gg)
_(bYZ,oZZ)
}
bYZ.wxXCkey=1
bYZ.wxXCkey=3
return tWZ
}
cSZ.wxXCkey=4
_2z(z,18,oTZ,e,s,gg,cSZ,'item','index','')
_(fOZ,oRZ)
var x1Z=_n('view')
_rz(z,x1Z,'class',25,e,s,gg)
var o2Z=_oz(z,26,e,s,gg)
_(x1Z,o2Z)
_(fOZ,x1Z)
var f3Z=_n('view')
_rz(z,f3Z,'class',27,e,s,gg)
var c4Z=_n('view')
_rz(z,c4Z,'class',28,e,s,gg)
var h5Z=_oz(z,29,e,s,gg)
_(c4Z,h5Z)
_(f3Z,c4Z)
var o6Z=_n('view')
_rz(z,o6Z,'class',30,e,s,gg)
var c7Z=_oz(z,31,e,s,gg)
_(o6Z,c7Z)
_(f3Z,o6Z)
var o8Z=_n('view')
_rz(z,o8Z,'class',32,e,s,gg)
var l9Z=_oz(z,33,e,s,gg)
_(o8Z,l9Z)
_(f3Z,o8Z)
_(fOZ,f3Z)
var a0Z=_n('view')
_rz(z,a0Z,'class',34,e,s,gg)
var tA1=_mz(z,'ceic',['endTime',35,'isUseEndSeconds',1,'scene',2],[],e,s,gg)
_(a0Z,tA1)
var eB1=_n('text')
_rz(z,eB1,'class',38,e,s,gg)
var bC1=_oz(z,39,e,s,gg)
_(eB1,bC1)
_(a0Z,eB1)
_(fOZ,a0Z)
var cPZ=_v()
_(fOZ,cPZ)
if(_oz(z,40,e,s,gg)){cPZ.wxVkey=1
var oD1=_n('view')
_rz(z,oD1,'class',41,e,s,gg)
var xE1=_mz(z,'aebi',['class',42,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(oD1,xE1)
var oF1=_n('view')
_rz(z,oF1,'class',47,e,s,gg)
var fG1=_n('view')
_rz(z,fG1,'class',48,e,s,gg)
var cH1=_oz(z,49,e,s,gg)
_(fG1,cH1)
_(oF1,fG1)
var hI1=_n('view')
_rz(z,hI1,'class',50,e,s,gg)
var oJ1=_oz(z,51,e,s,gg)
_(hI1,oJ1)
_(oF1,hI1)
_(oD1,oF1)
_(cPZ,oD1)
}
var hQZ=_v()
_(fOZ,hQZ)
if(_oz(z,52,e,s,gg)){hQZ.wxVkey=1
var cK1=_mz(z,'scroll-view',['class',53,'scrollWithAnimation',1,'scrollX',2],[],e,s,gg)
var oL1=_n('view')
_rz(z,oL1,'class',56,e,s,gg)
var lM1=_v()
_(oL1,lM1)
var aN1=function(eP1,tO1,bQ1,gg){
var xS1=_n('view')
_rz(z,xS1,'class',59,eP1,tO1,gg)
var oT1=_mz(z,'aebi',['class',60,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],eP1,tO1,gg)
_(xS1,oT1)
var fU1=_n('view')
_rz(z,fU1,'class',65,eP1,tO1,gg)
var cV1=_oz(z,66,eP1,tO1,gg)
_(fU1,cV1)
_(xS1,fU1)
_(bQ1,xS1)
return bQ1
}
lM1.wxXCkey=4
_2z(z,58,aN1,e,s,gg,lM1,'item','index','')
_(cK1,oL1)
_(hQZ,cK1)
}
var hW1=_mz(z,'view',['bindtap',67,'class',1],[],e,s,gg)
var oX1=_n('view')
_rz(z,oX1,'class',69,e,s,gg)
var cY1=_oz(z,70,e,s,gg)
_(oX1,cY1)
_(hW1,oX1)
_(fOZ,hW1)
cPZ.wxXCkey=1
cPZ.wxXCkey=3
hQZ.wxXCkey=1
hQZ.wxXCkey=3
_(oNZ,fOZ)
_(xMZ,oNZ)
_(r,xMZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8ec3.wxml'] = [$gwx43_XC_26, './asyncPackages/standardLanding/8ec3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8ec3.wxml'] = $gwx43_XC_26( './asyncPackages/standardLanding/8ec3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/8ec3.wxss'] = setCssToHead([".",[1],"flex-box{align-items:center;display:flex;justify-content:center}\n.",[1],"base-pop{background-color:#fff;border-radius:",[0,24],";min-height:",[0,526],";position:relative;width:",[0,624],";z-index:108}\n.",[1],"pop-content{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative}\n.",[1],"close-container{position:absolute;right:0;top:",[0,-96],"}\n.",[1],"avatar-wrap{margin-left:",[0,32],";position:absolute;top:",[0,-46],"}\n.",[1],"avatar-item{border-radius:50%;height:",[0,80],";margin-left:",[0,-32],";width:",[0,80],"}\n.",[1],"item-0{z-index:3}\n.",[1],"item-1{z-index:2}\n.",[1],"item-2{z-index:1}\n.",[1],"title{color:rgba(0,0,0,.5);font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],";margin:",[0,54]," 0 ",[0,24],"}\n.",[1],"order-title{color:rgba(0,0,0,.9);display:inline;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:700;letter-spacing:0;line-height:",[0,48],";margin-bottom:",[0,6],";max-width:",[0,610],";text-align:center}\n.",[1],"order-bargain{color:#f20000}\n.",[1],"order-text{display:inline;flex:none;white-space:nowrap}\n.",[1],"order-sub-wrap{color:rgba(0,0,0,.5);font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],";margin-bottom:",[0,24],"}\n.",[1],"order-sub-text{margin-left:",[0,6],"}\n.",[1],"sku-container{background:#f8f8f8;border-radius:",[0,12],";display:flex;margin-bottom:",[0,36],";width:",[0,590],"}\n.",[1],"sku-img-big{height:",[0,120],";margin:",[0,12]," ",[0,16]," ",[0,12]," ",[0,12],";width:",[0,120],"}\n.",[1],"sku-big-wrap{display:flex;flex:1;flex-direction:column;justify-content:space-between;margin:",[0,18]," ",[0,12]," ",[0,12]," 0}\n.",[1],"sku-big-name{color:#121924;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,38],";max-width:",[0,430],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"sku-big-price{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,42],"}\n.",[1],"justify{justify-content:center}\n.",[1],"scroll-view{margin-bottom:",[0,36],";overflow:hidden;white-space:nowrap;width:",[0,552],"}\n.",[1],"scroll-wrap{display:flex}\n.",[1],"scroll-card-wrap{align-items:center;background:#fafafa;border-radius:",[0,12],";display:flex;flex:none;flex-direction:column;height:",[0,214],";margin-right:",[0,18],";padding-top:",[0,6],";width:",[0,172],"}\n.",[1],"scroll-empty{height:",[0,216],";width:",[0,18],"}\n.",[1],"scroll-price{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,38],"}\n.",[1],"scroll-img{height:",[0,160],";margin-bottom:",[0,6],";width:",[0,160],"}\n.",[1],"pop-btn{background:#ffd100;border-radius:",[0,45],";height:",[0,80],";margin-bottom:",[0,30],";width:",[0,590],"}\n.",[1],"btn-text{color:rgba(0,0,0,.9);font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,48],";text-align:center}\n.",[1],"gif-close-button{height:",[0,54],";width:",[0,54],"}\n",],undefined,{path:"./asyncPackages/standardLanding/8ec3.wxss"});
}$gwx43_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_27 || [];
function gz$gwx43_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'newCustomerBackVersion']],[1,'V2']])
Z([3,'activeClick'])
Z([3,'base-pop rookie-back'])
Z([3,'margin:-10rpx 0 -10rpx 0'])
Z([3,'bg-image'])
Z(z[2])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'backgroundImage']]])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'803rpx']]])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([1,'transparent'])
Z([3,'onCouponCountDown'])
Z([3,'count-down'])
Z(z[22])
Z(z[5])
Z([3,'new-custom'])
Z([1,'#F20000'])
Z([3,'pop-subWrap'])
Z([[6],[[7],[3,'popData']],[3,'subTitle']])
Z([3,'pop-subLine'])
Z([3,'zz1'])
Z([a,[[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,0]]])
Z([3,'cd-wrap'])
Z([[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,1]])
Z(z[23])
Z([3,'cd-dot'])
Z([3,'cd-num'])
Z([3,'cd-outter'])
Z(z[36])
Z(z[5])
Z(z[28])
Z([3,'zz3'])
Z([a,[[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,2]]])
Z([3,'pop-content'])
Z([3,'pop-sku-list'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z(z[15])
Z([3,'pop-sku'])
Z([[7],[3,'index']])
Z(z[2])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'sku-image'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([3,'border-radius: 10rpx'])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[6],[[7],[3,'item']],[3,'skuProfitTag']])
Z([3,'sku-promotion'])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[62])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']])
Z([3,'orgPromotionPrice ellipsis'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]])
Z([3,'sku-name ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'skuName']]])
Z([3,'sku-price'])
Z([3,'sku-price-unit'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([3,'￥'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]]]])
Z([3,'pop-user-info'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z([3,'pop-user-head'])
Z(z[83])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'pop-user-head-image'])
Z(z[2])
Z([[7],[3,'item']])
Z([a,[3,'z-index:'],[[2,'-'],[1,5],[[7],[3,'index']]]])
Z([[7],[3,'img38']])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']])
Z([3,'pop-user-num'])
Z([3,'附近'])
Z([3,'num'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']]])
Z([3,'人正在抢购'])
Z(z[15])
Z([3,'pop-btn'])
Z([3,'rookie-btn-wrap'])
Z([3,'立即抢购'])
Z([3,'onTap'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'openbtns']],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]],[1,'container addTop'],[1,'container']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,''],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]],[1,'fade'],[1,'fades']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'0a9bff5b9fa1f2ac19b7445af653ddf914494']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'730rpx']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,''],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]],[1,'base'],[1,'']]])
Z([3,'newBgLoad'])
Z([[2,'?:'],[[7],[3,'openbtns']],[1,'top-image fade-image'],[1,'top-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'624fef57acad0d8a1a82165620c7e7af33501']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'553rpx']]])
Z([[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']])
Z(z[111])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'base-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'3810d2bad83132d013d92f40c4bfe0fc13287']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'574rpx']]])
Z(z[111])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'whitehid'],[1,'white-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'e7da4d7ab9185082b2c39ff27d6121702163']]])
Z([[9],[[8],'width',[1,'526rpx']],[[8],'height',[1,'566rpx']]])
Z([[7],[3,'openbtns']])
Z([3,'robbtnClick'])
Z([3,'btn-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'5f50f04a80ad06fbf294e907d4e9cda68861']],[1,1]]])
Z([[9],[[8],'width',[1,'422rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'finger-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'325cca4f5c69e95d31753ab0bdd1bfef2935']]])
Z([[9],[[8],'width',[1,'95rpx']],[[8],'height',[1,'95rpx']]])
Z([3,'circle-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'fed04a7c964a1439806a81454e5b2c16479']]])
Z([[9],[[8],'width',[1,'40rpx']],[[8],'height',[1,'40rpx']]])
Z([3,'handleAnimationend'])
Z([3,'openclick'])
Z(z[111])
Z([[2,'?:'],[[7],[3,'openbtns']],[1,'open-image fade-image-btn'],[1,'open-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'4a44191dcc9c48710e3ad0826e298fef14158']],[1,1]]])
Z([[9],[[8],'width',[1,'256rpx']],[[8],'height',[1,'256rpx']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'bottom-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'2394cb1faed2392b7f47de064148e93725845']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'300rpx']]])
Z([[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z(z[111])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'Nobase-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'a2372b92fed63d9739bd0ce4fa2a49fa7017']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'431rpx']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'openbtns']]],[[7],[3,'loaded']]],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z([3,'beforecontent'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'popData']],[3,'beforeOpenTitle']]])
Z([3,'price'])
Z([3,'price-number'])
Z([a,[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z([3,'unit'])
Z([3,'元'])
Z([3,'tips'])
Z([3,'tips-text'])
Z([3,'最高'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'openbtns']]],[[7],[3,'loaded']]],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]])
Z([3,'Nobeforecontent'])
Z(z[151])
Z([3,'给你发了一个红包'])
Z([3,'title-two'])
Z([3,'继续享新人优惠'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openbtns']],[[7],[3,'loaded']]],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z([3,'aftercontent'])
Z(z[151])
Z([3,'title-text'])
Z([a,[[6],[[7],[3,'popData']],[3,'title']]])
Z([3,'prices'])
Z(z[154])
Z([a,z[155][1]])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z([3,'title-line'])
Z([3,'left-line'])
Z([3,'titles'])
Z([a,[[6],[[7],[3,'popData']],[3,'subTitle']]])
Z([3,'right-line'])
Z([3,'commodity-image'])
Z(z[48])
Z([3,'commoditybox'])
Z([3,'newtitle'])
Z([3,'images'])
Z(z[57])
Z([3,'border-radius: 12rpx'])
Z([[9],[[8],'width',[1,'136rpx']],[[8],'height',[1,'136rpx']]])
Z(z[151])
Z([3,'新人特惠'])
Z(z[153])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'whitehid'],[1,'NOwhite-image']])
Z(z[144])
Z(z[111])
Z(z[122])
Z(z[123])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openbtns']],[[7],[3,'loaded']]],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]])
Z([3,'Noaftercontent'])
Z(z[151])
Z(z[170])
Z([3,'继续享新人特惠'])
Z([3,'NOcommodity-image'])
Z(z[48])
Z([3,'NOcommoditybox'])
Z([3,'NOnewtitle'])
Z([3,'NOimage'])
Z(z[57])
Z(z[191])
Z(z[192])
Z([3,'NOtitle'])
Z(z[194])
Z([3,'NOprice'])
Z([a,z[196][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_27=true;
var x=['./asyncPackages/standardLanding/9b1b.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_27_1()
var l11=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var a21=_v()
_(l11,a21)
if(_oz(z,14,e,s,gg)){a21.wxVkey=1
var t31=_mz(z,'view',['bind:tap',15,'class',1,'style',2],[],e,s,gg)
var b51=_mz(z,'aebi',['class',18,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(t31,b51)
var e41=_v()
_(t31,e41)
if(_oz(z,22,e,s,gg)){e41.wxVkey=1
var o61=_mz(z,'ejff',['backGroudColor',23,'bind:countEnd',1,'class',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(e41,o61)
}
var x71=_mz(z,'view',['class',30,'wxif',1],[],e,s,gg)
var o81=_n('view')
_rz(z,o81,'class',32,e,s,gg)
var f91=_n('view')
_rz(z,f91,'class',33,e,s,gg)
var c01=_oz(z,34,e,s,gg)
_(f91,c01)
_(o81,f91)
var hA2=_n('view')
_rz(z,hA2,'class',35,e,s,gg)
var oB2=_v()
_(hA2,oB2)
if(_oz(z,36,e,s,gg)){oB2.wxVkey=1
var cC2=_mz(z,'ejff',['backGroudColor',37,'customerClassDot',1,'customerClassNum',2,'customerClassWrap',3,'endTime',4,'isUseEndSeconds',5,'scene',6],[],e,s,gg)
_(oB2,cC2)
}
oB2.wxXCkey=1
oB2.wxXCkey=3
_(o81,hA2)
var oD2=_n('view')
_rz(z,oD2,'class',44,e,s,gg)
var lE2=_oz(z,45,e,s,gg)
_(oD2,lE2)
_(o81,oD2)
_(x71,o81)
_(t31,x71)
var aF2=_n('view')
_rz(z,aF2,'class',46,e,s,gg)
var tG2=_n('view')
_rz(z,tG2,'class',47,e,s,gg)
var eH2=_v()
_(tG2,eH2)
var bI2=function(xK2,oJ2,oL2,gg){
var cN2=_mz(z,'view',['catch:tap',50,'class',1,'data-index',2,'data-sku',3],[],xK2,oJ2,gg)
var hO2=_v()
_(cN2,hO2)
if(_oz(z,54,xK2,oJ2,gg)){hO2.wxVkey=1
var cQ2=_mz(z,'aebi',['class',55,'isBlockImg',1,'src',2,'styleStr',3,'webpConf',4],[],xK2,oJ2,gg)
_(hO2,cQ2)
var oP2=_v()
_(hO2,oP2)
if(_oz(z,60,xK2,oJ2,gg)){oP2.wxVkey=1
var oR2=_n('view')
_rz(z,oR2,'class',61,xK2,oJ2,gg)
var lS2=_v()
_(oR2,lS2)
if(_oz(z,62,xK2,oJ2,gg)){lS2.wxVkey=1
var tU2=_mz(z,'aebi',['class',63,'isBlockImg',1,'src',2,'webpConf',3],[],xK2,oJ2,gg)
_(lS2,tU2)
}
var aT2=_v()
_(oR2,aT2)
if(_oz(z,67,xK2,oJ2,gg)){aT2.wxVkey=1
var eV2=_n('view')
_rz(z,eV2,'class',68,xK2,oJ2,gg)
var bW2=_oz(z,69,xK2,oJ2,gg)
_(eV2,bW2)
_(aT2,eV2)
}
lS2.wxXCkey=1
lS2.wxXCkey=3
aT2.wxXCkey=1
_(oP2,oR2)
}
var oX2=_n('view')
_rz(z,oX2,'class',70,xK2,oJ2,gg)
var xY2=_oz(z,71,xK2,oJ2,gg)
_(oX2,xY2)
_(hO2,oX2)
var oZ2=_n('view')
_rz(z,oZ2,'class',72,xK2,oJ2,gg)
var f12=_mz(z,'text',['class',73,'decode',1,'selectable',2,'space',3],[],xK2,oJ2,gg)
var c22=_oz(z,77,xK2,oJ2,gg)
_(f12,c22)
_(oZ2,f12)
var h32=_mz(z,'text',['decode',78,'selectable',1,'space',2],[],xK2,oJ2,gg)
var o42=_oz(z,81,xK2,oJ2,gg)
_(h32,o42)
_(oZ2,h32)
_(hO2,oZ2)
oP2.wxXCkey=1
oP2.wxXCkey=3
}
hO2.wxXCkey=1
hO2.wxXCkey=3
_(oL2,cN2)
return oL2
}
eH2.wxXCkey=4
_2z(z,48,bI2,e,s,gg,eH2,'item','index','skuId')
_(aF2,tG2)
var c52=_n('view')
_rz(z,c52,'class',82,e,s,gg)
var o62=_v()
_(c52,o62)
if(_oz(z,83,e,s,gg)){o62.wxVkey=1
var a82=_n('view')
_rz(z,a82,'class',84,e,s,gg)
var t92=_v()
_(a82,t92)
var e02=function(oB3,bA3,xC3,gg){
var fE3=_v()
_(xC3,fE3)
if(_oz(z,86,oB3,bA3,gg)){fE3.wxVkey=1
var cF3=_mz(z,'aebi',['class',87,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],oB3,bA3,gg)
_(fE3,cF3)
}
fE3.wxXCkey=1
fE3.wxXCkey=3
return xC3
}
t92.wxXCkey=4
_2z(z,85,e02,e,s,gg,t92,'item','index','')
_(o62,a82)
}
var l72=_v()
_(c52,l72)
if(_oz(z,92,e,s,gg)){l72.wxVkey=1
var hG3=_n('view')
_rz(z,hG3,'class',93,e,s,gg)
var oH3=_oz(z,94,e,s,gg)
_(hG3,oH3)
var cI3=_mz(z,'text',['class',95,'decode',1,'selectable',2,'space',3],[],e,s,gg)
var oJ3=_oz(z,99,e,s,gg)
_(cI3,oJ3)
_(hG3,cI3)
var lK3=_oz(z,100,e,s,gg)
_(hG3,lK3)
_(l72,hG3)
}
o62.wxXCkey=1
o62.wxXCkey=3
l72.wxXCkey=1
_(aF2,c52)
_(t31,aF2)
var aL3=_mz(z,'view',['catch:tap',101,'class',1],[],e,s,gg)
var tM3=_n('view')
_rz(z,tM3,'class',103,e,s,gg)
var eN3=_oz(z,104,e,s,gg)
_(tM3,eN3)
_(aL3,tM3)
_(t31,aL3)
e41.wxXCkey=1
e41.wxXCkey=3
_(a21,t31)
}
else{a21.wxVkey=2
var bO3=_n('view')
_rz(z,bO3,'bind:tap',105,e,s,gg)
var oP3=_n('view')
_rz(z,oP3,'class',106,e,s,gg)
var cW3=_mz(z,'aebi',['class',107,'src',1,'webpConf',2],[],e,s,gg)
_(oP3,cW3)
var oX3=_n('view')
_rz(z,oX3,'class',110,e,s,gg)
var lY3=_mz(z,'aebi',['bindload',111,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(oX3,lY3)
_(oP3,oX3)
var xQ3=_v()
_(oP3,xQ3)
if(_oz(z,115,e,s,gg)){xQ3.wxVkey=1
var aZ3=_n('view')
var t13=_mz(z,'aebi',['bindload',116,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(aZ3,t13)
var e23=_mz(z,'aebi',['bindload',120,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(aZ3,e23)
_(xQ3,aZ3)
}
var oR3=_v()
_(oP3,oR3)
if(_oz(z,124,e,s,gg)){oR3.wxVkey=1
var b33=_n('view')
var o43=_mz(z,'aebi',['bind:tap',125,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(b33,o43)
var x53=_mz(z,'aebi',['class',129,'src',1,'webpConf',2],[],e,s,gg)
_(b33,x53)
var o63=_mz(z,'aebi',['class',132,'src',1,'webpConf',2],[],e,s,gg)
_(b33,o63)
_(oR3,b33)
}
var f73=_mz(z,'aebi',['bind:animationend',135,'bind:tap',1,'bindload',2,'class',3,'src',4,'webpConf',5],[],e,s,gg)
_(oP3,f73)
var c83=_mz(z,'aebi',['class',141,'src',1,'webpConf',2],[],e,s,gg)
_(oP3,c83)
var fS3=_v()
_(oP3,fS3)
if(_oz(z,144,e,s,gg)){fS3.wxVkey=1
var h93=_mz(z,'aebi',['bindload',145,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(fS3,h93)
}
var cT3=_v()
_(oP3,cT3)
if(_oz(z,149,e,s,gg)){cT3.wxVkey=1
var o03=_n('view')
_rz(z,o03,'class',150,e,s,gg)
var cA4=_n('view')
_rz(z,cA4,'class',151,e,s,gg)
var oB4=_oz(z,152,e,s,gg)
_(cA4,oB4)
_(o03,cA4)
var lC4=_n('view')
_rz(z,lC4,'class',153,e,s,gg)
var aD4=_n('view')
_rz(z,aD4,'class',154,e,s,gg)
var tE4=_oz(z,155,e,s,gg)
_(aD4,tE4)
_(lC4,aD4)
var eF4=_n('view')
_rz(z,eF4,'class',156,e,s,gg)
var bG4=_oz(z,157,e,s,gg)
_(eF4,bG4)
_(lC4,eF4)
var oH4=_n('view')
_rz(z,oH4,'class',158,e,s,gg)
var xI4=_n('text')
_rz(z,xI4,'class',159,e,s,gg)
var oJ4=_oz(z,160,e,s,gg)
_(xI4,oJ4)
_(oH4,xI4)
_(lC4,oH4)
_(o03,lC4)
_(cT3,o03)
}
var hU3=_v()
_(oP3,hU3)
if(_oz(z,161,e,s,gg)){hU3.wxVkey=1
var fK4=_n('view')
_rz(z,fK4,'class',162,e,s,gg)
var cL4=_n('view')
_rz(z,cL4,'class',163,e,s,gg)
var hM4=_oz(z,164,e,s,gg)
_(cL4,hM4)
_(fK4,cL4)
var oN4=_n('view')
_rz(z,oN4,'class',165,e,s,gg)
var cO4=_oz(z,166,e,s,gg)
_(oN4,cO4)
_(fK4,oN4)
_(hU3,fK4)
}
var oV3=_v()
_(oP3,oV3)
if(_oz(z,167,e,s,gg)){oV3.wxVkey=1
var oP4=_n('view')
_rz(z,oP4,'class',168,e,s,gg)
var lQ4=_n('view')
_rz(z,lQ4,'class',169,e,s,gg)
var aR4=_n('text')
_rz(z,aR4,'class',170,e,s,gg)
var tS4=_oz(z,171,e,s,gg)
_(aR4,tS4)
_(lQ4,aR4)
_(oP4,lQ4)
var eT4=_n('view')
_rz(z,eT4,'class',172,e,s,gg)
var bU4=_n('view')
_rz(z,bU4,'class',173,e,s,gg)
var oV4=_oz(z,174,e,s,gg)
_(bU4,oV4)
_(eT4,bU4)
var xW4=_n('view')
_rz(z,xW4,'class',175,e,s,gg)
var oX4=_oz(z,176,e,s,gg)
_(xW4,oX4)
_(eT4,xW4)
var fY4=_n('view')
_rz(z,fY4,'class',177,e,s,gg)
var cZ4=_n('text')
_rz(z,cZ4,'class',178,e,s,gg)
var h14=_oz(z,179,e,s,gg)
_(cZ4,h14)
_(fY4,cZ4)
_(eT4,fY4)
_(oP4,eT4)
var o24=_n('view')
_rz(z,o24,'class',180,e,s,gg)
var c34=_n('text')
_rz(z,c34,'class',181,e,s,gg)
_(o24,c34)
var o44=_n('text')
_rz(z,o44,'class',182,e,s,gg)
var l54=_oz(z,183,e,s,gg)
_(o44,l54)
_(o24,o44)
var a64=_n('text')
_rz(z,a64,'class',184,e,s,gg)
_(o24,a64)
_(oP4,o24)
var t74=_n('view')
_rz(z,t74,'class',185,e,s,gg)
var e84=_v()
_(t74,e84)
var b94=function(xA5,o04,oB5,gg){
var cD5=_n('view')
_rz(z,cD5,'class',187,xA5,o04,gg)
var hE5=_n('view')
_rz(z,hE5,'class',188,xA5,o04,gg)
var oF5=_mz(z,'aebi',['class',189,'src',1,'styleStr',2,'webpConf',3],[],xA5,o04,gg)
_(hE5,oF5)
var cG5=_n('text')
_rz(z,cG5,'class',193,xA5,o04,gg)
var oH5=_oz(z,194,xA5,o04,gg)
_(cG5,oH5)
_(hE5,cG5)
var lI5=_n('text')
_rz(z,lI5,'class',195,xA5,o04,gg)
var aJ5=_oz(z,196,xA5,o04,gg)
_(lI5,aJ5)
_(hE5,lI5)
_(cD5,hE5)
_(oB5,cD5)
return oB5
}
e84.wxXCkey=4
_2z(z,186,b94,e,s,gg,e84,'item','index','')
_(oP4,t74)
_(oV3,oP4)
}
var tK5=_n('view')
_rz(z,tK5,'class',197,e,s,gg)
var eL5=_v()
_(tK5,eL5)
if(_oz(z,198,e,s,gg)){eL5.wxVkey=1
var oN5=_mz(z,'aebi',['bindload',199,'src',1,'webpConf',2],[],e,s,gg)
_(eL5,oN5)
}
var bM5=_v()
_(tK5,bM5)
if(_oz(z,202,e,s,gg)){bM5.wxVkey=1
var xO5=_n('view')
_rz(z,xO5,'class',203,e,s,gg)
var oP5=_n('view')
_rz(z,oP5,'class',204,e,s,gg)
var fQ5=_n('text')
_rz(z,fQ5,'class',205,e,s,gg)
var cR5=_oz(z,206,e,s,gg)
_(fQ5,cR5)
_(oP5,fQ5)
_(xO5,oP5)
var hS5=_n('view')
_rz(z,hS5,'class',207,e,s,gg)
var oT5=_v()
_(hS5,oT5)
var cU5=function(lW5,oV5,aX5,gg){
var eZ5=_n('view')
_rz(z,eZ5,'class',209,lW5,oV5,gg)
var b15=_n('view')
_rz(z,b15,'class',210,lW5,oV5,gg)
var o25=_mz(z,'aebi',['class',211,'src',1,'styleStr',2,'webpConf',3],[],lW5,oV5,gg)
_(b15,o25)
var x35=_n('text')
_rz(z,x35,'class',215,lW5,oV5,gg)
var o45=_oz(z,216,lW5,oV5,gg)
_(x35,o45)
_(b15,x35)
var f55=_n('text')
_rz(z,f55,'class',217,lW5,oV5,gg)
var c65=_oz(z,218,lW5,oV5,gg)
_(f55,c65)
_(b15,f55)
_(eZ5,b15)
_(aX5,eZ5)
return aX5
}
oT5.wxXCkey=4
_2z(z,208,cU5,e,s,gg,oT5,'item','index','')
_(xO5,hS5)
_(bM5,xO5)
}
eL5.wxXCkey=1
eL5.wxXCkey=3
bM5.wxXCkey=1
bM5.wxXCkey=3
_(oP3,tK5)
xQ3.wxXCkey=1
xQ3.wxXCkey=3
oR3.wxXCkey=1
oR3.wxXCkey=3
fS3.wxXCkey=1
fS3.wxXCkey=3
cT3.wxXCkey=1
hU3.wxXCkey=1
oV3.wxXCkey=1
oV3.wxXCkey=3
_(bO3,oP3)
_(a21,bO3)
}
a21.wxXCkey=1
a21.wxXCkey=3
a21.wxXCkey=3
_(r,l11)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9b1b.wxml'] = [$gwx43_XC_27, './asyncPackages/standardLanding/9b1b.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9b1b.wxml'] = $gwx43_XC_27( './asyncPackages/standardLanding/9b1b.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/9b1b.wxss'] = setCssToHead([".",[1],"base-pop{position:relative;z-index:108}\n.",[1],"base-pop,.",[1],"bg-image{height:",[0,803],";width:",[0,606],"}\n.",[1],"bg-image{left:0;position:absolute;top:0}\n.",[1],"gif-close-container{height:",[0,54],";position:absolute;right:",[0,0],";top:",[0,-27],";width:",[0,54],";z-index:99}\n.",[1],"gif-close-button{box-sizing:border-box;display:block;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"pop-btn{bottom:0}\n.",[1],"pop-btn,.",[1],"pop-btn-image{height:",[0,156],";left:0;position:absolute;width:",[0,606],"}\n.",[1],"pop-btn-image{top:0;z-index:1}\n.",[1],"pop-btn-text{color:#8d0808;font-size:",[0,36],";font-weight:700;line-height:",[0,156],";position:relative;text-align:center;width:",[0,606],";z-index:2}\n.",[1],"pop-btn-gif{height:",[0,174],";position:absolute;right:",[0,28],";top:",[0,29],";width:",[0,174],";z-index:1}\n.",[1],"pop-content{flex-direction:column;height:",[0,367],";left:0;position:relative;top:",[0,280],"}\n.",[1],"pop-content,.",[1],"pop-user-info{align-items:center;display:flex;justify-content:center;width:",[0,606],"}\n.",[1],"pop-user-info{height:",[0,90],";margin-bottom:",[0,5],"}\n.",[1],"pop-user-head{align-items:center;display:flex;justify-content:center;margin-right:",[0,20],"}\n.",[1],"pop-user-head-image{border:",[0,2]," solid #fff;border-radius:50%;height:",[0,45],";margin-right:",[0,-9],";overflow:hidden;width:",[0,45],"}\n.",[1],"pop-user-num{color:#000;font-size:",[0,24],";line-height:",[0,24],"}\n.",[1],"pop-user-num .",[1],"num{color:#f20000}\n.",[1],"pop-sku-list{align-items:center;display:flex;height:",[0,239],";justify-content:center;padding-top:",[0,33],";width:",[0,606],"}\n.",[1],"pop-sku{margin:0 ",[0,6],";position:relative}\n.",[1],"pop-sku,.",[1],"sku-image{display:block;width:",[0,160],"}\n.",[1],"sku-image{border-radius:",[0,6],";height:",[0,160],";overflow:hidden}\n.",[1],"sku-promotion{align-items:center;background-image:linear-gradient(-134deg,#ff6a00,#f20000);border-radius:0 0 ",[0,10]," ",[0,10],";display:flex;height:",[0,32],";justify-content:center;position:absolute;top:",[0,130],";width:",[0,160],"}\n.",[1],"sku-image-icon{display:inline-block;margin-right:",[0,5],"}\n.",[1],"orgPromotionPrice{color:#fff;font-size:",[0,22],";line-height:",[0,32],";text-align:center}\n.",[1],"sku-name{color:#121924;font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin-top:",[0,9],"}\n.",[1],"sku-name,.",[1],"sku-price{text-align:center;width:",[0,160],"}\n.",[1],"sku-price{color:#f20000;font-size:",[0,34],";font-weight:700;height:",[0,48],";line-height:",[0,48],"}\n.",[1],"sku-price-unit{color:#f20000;font-size:",[0,22],";line-height:",[0,32],"}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"count-down{display:none;position:absolute}\n.",[1],"rookie-back .",[1],"bg-image{height:",[0,824],";left:0;position:absolute;top:0;width:",[0,622],"}\n.",[1],"rookie-back .",[1],"pop-content{align-items:flex-start;top:",[0,245],"}\n.",[1],"rookie-back .",[1],"pop-sku-list{padding-top:0}\n.",[1],"rookie-back .",[1],"pop-subWrap{align-items:center;color:#8c2800;display:flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,42],";position:relative;top:",[0,238],"}\n.",[1],"rookie-back .",[1],"gif-close-container{height:",[0,54],";position:absolute;right:",[0,12],";top:",[0,-40],";width:",[0,54],";z-index:5}\n.",[1],"rookie-back .",[1],"pop-subLine{align-items:center;display:flex;flex-wrap:nowrap;max-width:",[0,510],";overflow:hidden}\n.",[1],"rookie-back .",[1],"pop-user-head-image{height:",[0,38],";width:",[0,38],"}\n.",[1],"rookie-back .",[1],"pop-user-info{bottom:",[0,-44],";position:relative}\n.",[1],"rookie-back .",[1],"cd-wrap{border:",[0,2]," solid rgba(140,40,0,.12);border-radius:",[0,6],";box-sizing:border-box;margin-left:",[0,12],";margin-right:",[0,10],";padding:0 ",[0,4],"}\n.",[1],"rookie-back .",[1],"cd-num{color:#8c2800;line-height:",[0,30],";min-width:",[0,32],"}\n.",[1],"rookie-back .",[1],"cd-dot{color:#d9900a;height:",[0,24],";line-height:",[0,20],"}\n.",[1],"rookie-back .",[1],"cd-dot,.",[1],"rookie-back .",[1],"cd-num{font-size:",[0,26],"}\n.",[1],"rookie-back .",[1],"cd-outter{align-items:center;display:flex}\n.",[1],"rookie-back .",[1],"pop-btn,.",[1],"rookie-back .",[1],"rookie-btn-wrap{align-items:center;display:flex;justify-content:center}\n.",[1],"rookie-back .",[1],"rookie-btn-wrap{background-image:linear-gradient(0deg,red,#ff5e00);border-radius:",[0,48],";box-shadow:0 ",[0,9]," ",[0,20]," ",[0,-5]," rgba(255,53,0,.36);color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,90],";letter-spacing:0;line-height:",[0,50],";text-align:center;width:",[0,534],"}\n.",[1],"rookie-back .",[1],"pop-user-num{color:#8c2800;font-size:",[0,26],"}\n.",[1],"zz1,.",[1],"zz3{flex:none;white-space:nowrap}\n@keyframes Imgtop{0.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(1)}\n25.00%{opacity:.5;transform:translate3D(0,",[0,-75.75],",0) rotate(0deg) scale(1)}\n50.00%{opacity:0;transform:translate3D(0,",[0,-151.5],",0) rotate(0deg) scale(1)}\n100.00%{opacity:0;transform:translate3D(0,",[0,-151.5],",0) rotate(0deg) scale(1)}\n}@keyframes Openbtn{0.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.8)}\n12.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.83125000021161)}\n25.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.90000000000045)}\n37.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.96874999978906)}\n50.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(1)}\n62.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.96874999978839)}\n75.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.89999999999955)}\n87.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.83125000021094)}\n100.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.8)}\n}@keyframes whiteness{0.00%{opacity:0;transform:translateZ(",[0,0],") rotate(0deg) scale(1)}\n22.5%{opacity:0}\n25.00%{transform:translate3D(",[0,0],",",[0,-62],",",[0,0],") rotate(0deg) scale(1)}\n27.5%{opacity:1}\n50.00%{transform:translate3D(",[0,0],",",[0,-124],",",[0,0],") rotate(0deg) scale(1)}\n100.00%{transform:translate3D(",[0,0],",",[0,-124],",",[0,0],") rotate(0deg) scale(1)}\n}@keyframes SnapUp{0.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(1)}\n12.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.99062499993652)}\n25.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.96999999999986)}\n37.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.94937500006328)}\n50.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.94)}\n62.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.94937500006348)}\n75.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.97000000000013)}\n87.50%{opacity:1;transform:translateZ(0) rotate(0deg) scale(.99062499993672)}\n100.00%{opacity:1;transform:translateZ(0) rotate(0deg) scale(1)}\n}@keyframes Finger{0.00%{opacity:0;transform:translateZ(0) rotate(0deg) scale(1.4)}\n12.50%{opacity:.16;transform:translate3D(-3.13px,-1.56px,0) rotate(0deg) scale(1.4)}\n25.00%{opacity:.5;transform:translate3D(-10px,-5px,0) rotate(0deg) scale(1.4)}\n37.50%{opacity:.84;transform:translate3D(-16.86px,-8.43px,0) rotate(0deg) scale(1.4)}\n50.00%{opacity:1;transform:translate3D(-20px,-10px,0) rotate(0deg) scale(1.4)}\n62.50%{opacity:.79;transform:translate3D(-16.87px,-8.44px,0) rotate(0deg) scale(1.4)}\n75.00%{opacity:.5;transform:translate3D(-10px,-5px,0) rotate(0deg) scale(1.4)}\n87.50%{opacity:.21;transform:translate3D(-3.12px,-1.56px,0) rotate(0deg) scale(1.4)}\n100.00%{opacity:0;transform:translateZ(0) rotate(0deg) scale(1.4)}\n}@keyframes Circle{0.00%{opacity:0;transform:translateZ(0) rotate(0deg) scale(.2)}\n12.50%{opacity:.16;transform:translate3D(-3.91px,-3.13px,0) rotate(0deg) scale(.32500000084645)}\n25.00%{opacity:.5;transform:translate3D(-12.49px,-10px,0) rotate(0deg) scale(.6000000000018)}\n37.50%{opacity:.84;transform:translate3D(-21.09px,-16.87px,0) rotate(0deg) scale(.87499999915625)}\n50.00%{opacity:1;transform:translate3D(-25px,-20px,0) rotate(0deg) scale(1)}\n62.50%{opacity:.84;transform:translate3D(-21.09px,-16.87px,0) rotate(0deg) scale(.87499999915355)}\n75.00%{opacity:.5;transform:translate3D(-12.49px,-10px,0) rotate(0deg) scale(.5999999999982)}\n87.50%{opacity:.16;transform:translate3D(-3.91px,-3.13px,0) rotate(0deg) scale(.32500000084375)}\n100.00%{opacity:0;transform:translateZ(0) rotate(0deg) scale(.2)}\n}@keyframes Aftercontent{0.00%{opacity:0}\n50.00%{opacity:0}\n75.00%{opacity:.5}\n100.00%{opacity:1}\n}.",[1],"addTop{top:",[0,30],"}\n.",[1],"container{position:relative}\n.",[1],"container .",[1],"finger-image{animation:Finger .8s linear 0s infinite normal none;bottom:",[0,-38],";position:absolute;right:",[0,20],";z-index:5}\n.",[1],"container .",[1],"base{height:",[0,730],";left:",[0,0],";position:absolute;top:",[0,-180],";width:",[0,558],"}\n.",[1],"container .",[1],"btn-image{animation:SnapUp .8s linear 0s infinite normal none;bottom:",[0,48],";left:",[0,68],";position:absolute;z-index:4}\n.",[1],"container .",[1],"NObase-image,.",[1],"container .",[1],"base-image{bottom:0;left:0;opacity:1;position:absolute}\n.",[1],"container .",[1],"see{bottom:0;left:0;opacity:0;position:absolute}\n.",[1],"container .",[1],"whitehid{bottom:0;left:",[0,16],";opacity:0;position:absolute}\n.",[1],"container .",[1],"NOwhite-image,.",[1],"container .",[1],"white-image{animation-duration:.4s;animation-fill-mode:forwards;animation-name:whiteness;animation-timing-function:ease-out;bottom:0;left:",[0,16],";opacity:1;position:absolute;z-index:1}\n.",[1],"container .",[1],"NOwhite-image{font-weight:700;height:",[0,365],";overflow:hidden}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent{animation-duration:.4s;animation-fill-mode:forwards;animation-name:Aftercontent;height:",[0,280],";left:50%;position:absolute;top:",[0,0],";transform:translateX(-50%);width:",[0,526],";z-index:1}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"title{background:#fff1f0;border-radius:",[0,0]," ",[0,0]," ",[0,24]," ",[0,24],";height:",[0,61],";left:",[0,79],";position:absolute;text-align:center;top:",[0,0],";width:",[0,368],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"title .",[1],"title-text{color:#ff2d19;font-family:PingFang SC;font-size:",[0,32],";font-weight:700;position:relative;top:",[0,8],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"left-white{background:linear-gradient(180deg,#fff 18%,#fff4f4 59%);height:",[0,20],";left:",[0,0],";position:absolute;top:",[0,97],";width:",[0,20],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"right-white{background:linear-gradient(180deg,#fff 18%,#fff4f4 59%);height:",[0,20],";position:absolute;right:",[0,0],";top:",[0,97],";width:",[0,20],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image{bottom:",[0,-16],";display:flex;height:",[0,180],";left:",[0,48],";position:absolute;width:",[0,440],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image .",[1],"NOcommoditybox{margin-right:",[0,16],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image .",[1],"NOcommoditybox .",[1],"NOnewtitle{bottom:",[0,16],";display:flex;flex-wrap:wrap;height:",[0,174],";position:relative;width:",[0,136],"}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image .",[1],"NOcommoditybox .",[1],"NOnewtitle .",[1],"NOimage{z-index:1}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image .",[1],"NOcommoditybox .",[1],"NOnewtitle .",[1],"NOtitle{background:linear-gradient(180deg,hsla(4,100%,97%,.9) 2%,#fff1f0);border-radius:0 0 ",[0,12]," ",[0,12],";bottom:",[0,39],";color:#ff2d19;font-size:",[0,20],";font-weight:700;height:",[0,36],";left:0;line-height:",[0,36],";position:absolute;text-align:center;width:",[0,136],";z-index:1}\n.",[1],"container .",[1],"NOwhite-image .",[1],"Noaftercontent .",[1],"NOcommodity-image .",[1],"NOcommoditybox .",[1],"NOnewtitle .",[1],"NOprice{background:linear-gradient(110deg,#ff6619 -4%,#ff2d19);border-radius:0 0 ",[0,12]," ",[0,12],";bottom:",[0,-2],";color:#fff;display:inline-block;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,26],";font-weight:700;height:",[0,50],";line-height:",[0,60],";position:absolute;text-align:center;width:",[0,136],"}\n.",[1],"container .",[1],"top-image{left:0;position:absolute;top:0}\n.",[1],"container .",[1],"fade{display:none}\n.",[1],"container .",[1],"fades{opacity:0}\n.",[1],"container .",[1],"fade-image{animation-duration:.4s;animation-fill-mode:forwards;animation-name:Imgtop;animation-timing-function:ease-in;z-index:1}\n.",[1],"container .",[1],"fade-image-btn{animation-duration:.4s!important;animation-fill-mode:forwards;animation-iteration-count:1!important;animation-name:Imgtop!important}\n.",[1],"container .",[1],"bottom-image{bottom:0;left:0;opacity:1;position:absolute;z-index:2}\n.",[1],"container .",[1],"open-image{animation-duration:.6s;animation-iteration-count:1;animation-name:Openbtn;bottom:",[0,77],";left:",[0,151],";position:absolute;z-index:3}\n.",[1],"container .",[1],"circle-image{animation:Circle .8s linear 0s infinite normal none;bottom:",[0,36],";position:absolute;right:",[0,86],";z-index:4}\n.",[1],"container .",[1],"beforecontent{color:#faf6df;font-size:",[0,36],";left:50%;position:absolute;top:",[0,129],";transform:translateX(-50%)}\n.",[1],"container .",[1],"beforecontent .",[1],"title{font-weight:700;height:",[0,50],";text-align:center}\n.",[1],"container .",[1],"beforecontent .",[1],"price{display:flex;font-size:",[0,140],";font-weight:700;justify-content:center;margin-top:",[0,4],";width:",[0,526],"}\n.",[1],"container .",[1],"beforecontent .",[1],"price .",[1],"price-number{font-family:MTfin-number,serif;left:",[0,28],";margin-top:",[0,16],";position:relative}\n.",[1],"container .",[1],"beforecontent .",[1],"price .",[1],"unit{font-size:",[0,42],";height:",[0,59],";left:",[0,30],";line-height:",[0,59],";position:relative;text-align:center;top:",[0,92],";width:",[0,42],"}\n.",[1],"container .",[1],"beforecontent .",[1],"price .",[1],"tips{align-items:center;border:1px solid #faf6df;border-radius:",[0,18]," ",[0,18]," ",[0,18]," ",[0,2],";display:flex;height:",[0,30],";justify-content:center;margin-left:",[0,-10],";margin-top:",[0,36],";width:",[0,60],"}\n.",[1],"container .",[1],"beforecontent .",[1],"price .",[1],"tips .",[1],"tips-text{font-family:PingFang SC;font-size:",[0,22],";font-weight:700}\n.",[1],"container .",[1],"Nobeforecontent{height:",[0,136],";left:",[0,83],";position:absolute;top:",[0,128],";width:",[0,392],"}\n.",[1],"container .",[1],"Nobeforecontent .",[1],"title{color:#faf6df;font-family:PingFang SC;font-size:",[0,36],";font-weight:700;height:",[0,50],";margin-left:",[0,52],";text-align:center;width:",[0,288],"}\n.",[1],"container .",[1],"Nobeforecontent .",[1],"title-two{color:#faf6df;font-family:meituan type;font-size:",[0,56],";font-weight:700;height:",[0,78],";margin-top:",[0,10],";text-align:center;width:",[0,392],"}\n.",[1],"container .",[1],"aftercontent{animation-duration:.4s;animation-fill-mode:forwards;animation-name:Aftercontent;font-weight:700;height:",[0,566],";left:50%;position:absolute;top:",[0,19],";transform:translateX(-50%);width:",[0,526],";z-index:1}\n.",[1],"container .",[1],"aftercontent .",[1],"title{background:#fff1f0;border-radius:",[0,0]," ",[0,0]," ",[0,24]," ",[0,24],";display:flex;height:",[0,61],";justify-content:center;left:",[0,79],";position:absolute;top:",[0,25],";width:",[0,368],"}\n.",[1],"container .",[1],"aftercontent .",[1],"title .",[1],"title-text{color:#ff2d19;font-family:PingFang SC;font-size:",[0,32],";font-weight:700;position:relative;top:",[0,6],"}\n.",[1],"container .",[1],"aftercontent .",[1],"prices{color:#ff2d19;display:flex;font-size:",[0,140],";font-weight:700;height:",[0,146],";justify-content:center;left:0;line-height:",[0,146],";position:relative;top:",[0,112],";width:",[0,526],"}\n.",[1],"container .",[1],"aftercontent .",[1],"prices .",[1],"price-number{font-family:MTfin-number,serif}\n.",[1],"container .",[1],"aftercontent .",[1],"prices .",[1],"unit{font-size:",[0,42],";height:",[0,59],";line-height:",[0,59],";margin-top:",[0,78],";text-align:center;width:",[0,42],"}\n.",[1],"container .",[1],"aftercontent .",[1],"prices .",[1],"tips{align-items:center;border:1px solid #ffc6c1;border-radius:",[0,18]," ",[0,18]," ",[0,18]," ",[0,2],";display:flex;font-family:Meituan Digital Type;height:",[0,30],";justify-content:center;margin-left:",[0,-40],";margin-top:",[0,18],";width:",[0,60],"}\n.",[1],"container .",[1],"aftercontent .",[1],"prices .",[1],"tips .",[1],"tips-text{color:#ff2d19;font-family:PingFang SC;font-size:",[0,22],";font-weight:700}\n.",[1],"container .",[1],"aftercontent .",[1],"title-line .",[1],"left-line{border:",[0,1]," dashed #000;left:",[0,43],";opacity:.1;position:absolute;top:",[0,300],";width:",[0,100],"}\n.",[1],"container .",[1],"aftercontent .",[1],"title-line .",[1],"titles{color:rgba(0,0,0,.9);font-family:PingFang-SC;font-size:",[0,24],";font-weight:700;height:",[0,34],";left:",[0,155],";position:absolute;top:",[0,284],";width:",[0,216],"}\n.",[1],"container .",[1],"aftercontent .",[1],"title-line .",[1],"right-line{border:",[0,1]," dashed #000;left:",[0,377],";opacity:.1;position:absolute;top:",[0,300],";width:",[0,100],"}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image{display:flex;height:",[0,180],";left:",[0,43],";position:relative;top:",[0,190],";width:",[0,440],"}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image .",[1],"commoditybox{margin-right:",[0,16],"}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image .",[1],"commoditybox .",[1],"newtitle{bottom:",[0,6],";display:flex;height:",[0,174],";position:relative;width:",[0,136],"}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image .",[1],"commoditybox .",[1],"newtitle .",[1],"images{z-index:1}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image .",[1],"commoditybox .",[1],"newtitle .",[1],"title{background:linear-gradient(180deg,hsla(4,100%,97%,.9) 2%,#fff1f0);border-radius:0 0 ",[0,12]," ",[0,12],";color:#ff2d19;font-size:",[0,20],";font-weight:700;height:",[0,36],";left:0;line-height:",[0,36],";position:absolute;top:",[0,106],";width:",[0,136],";z-index:1}\n.",[1],"container .",[1],"aftercontent .",[1],"commodity-image .",[1],"commoditybox .",[1],"newtitle .",[1],"price{background:linear-gradient(110deg,#ff6619 -4%,#ff2d19);border-radius:0 0 ",[0,12]," ",[0,12],";bottom:",[0,-2],";color:#fff;display:inline-block;font-family:MEITUANDIGITALTYPE-SEMIBOLD;font-size:",[0,26],";font-weight:700;height:",[0,50],";line-height:",[0,60],";position:absolute;text-align:center;width:",[0,136],"}\n",],undefined,{path:"./asyncPackages/standardLanding/9b1b.wxss"});
}$gwx43_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_28 || [];
function gz$gwx43_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: -76rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([[2,'!'],[[7],[3,'isRotaryLight']]])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/travelcube/3b3079d643c74121868e382dd4301a9356877.png']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'870rpx']]])
Z([a,[3,'lights '],[[2,'?:'],[[7],[3,'isRotaryLight']],[1,'rotary-light1'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/2ae6a020f459c12f2cea73ba1a9b6db817042.png'])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'440rpx']]])
Z([a,z[18][1],[[2,'?:'],[[7],[3,'isRotaryLight']],[1,'rotary-light2'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/9109f4ee6a63dc8d1919dd9d1c1df0d217461.png'])
Z(z[20])
Z([3,'lotteryEnd'])
Z([a,[3,'rotary '],[[2,'?:'],[[7],[3,'isRotary']],[[2,'?:'],[[7],[3,'rotaryResult']],[1,'pop-rotary-success'],[1,'pop-rotary-failure']],[1,'']]])
Z([3,'rotary-bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'rotaryBg']],[1,'https://p0.meituan.net/travelcube/f1779adca88fb7b912877e7b0d2c146435809.png']])
Z([[9],[[8],'width',[1,'516rpx']],[[8],'height',[1,'516rpx']]])
Z([[6],[[7],[3,'popData']],[3,'rotaryPart']])
Z([3,'index'])
Z([a,[3,'rotary-part rotary-part-'],[[7],[3,'index']]])
Z([[10],[[7],[3,'item']]])
Z([[6],[[7],[3,'popData']],[3,'template']])
Z([3,'countdown'])
Z([3,'自动抽奖('])
Z([3,'countdownEnd'])
Z(z[34])
Z([3,'display: inline'])
Z([3,')'])
Z([3,'lottery'])
Z([a,[3,'pointer '],[[2,'?:'],[[7],[3,'isRotary']],[1,''],[1,'rotary-pointer']]])
Z([3,'https://p0.meituan.net/travelcube/7c0d1dad0fe3702f5e8abbf63e7d1fbe23845.png'])
Z([[9],[[8],'width',[1,'162rpx']],[[8],'height',[1,'215rpx']]])
Z([3,'normal'])
Z([[7],[3,'num']])
Z([3,'num'])
Z([a,[[7],[3,'num']]])
Z([3,'text'])
Z([a,[[7],[3,'text']]])
Z([3,'fullReturn'])
Z([a,[3,'fullReturn '],[[2,'?:'],[[7],[3,'num']],[1,'fullReturn-num'],[1,'']]])
Z(z[45])
Z([3,'fullReturn-tips'])
Z([3,'https://p0.meituan.net/travelcube/348f67adb35ec80873d1f768f72e945d6267.png'])
Z([[9],[[8],'width',[1,'51rpx']],[[8],'height',[1,'30rpx']]])
Z([[9],[[8],'num',[[7],[3,'num']]],[[8],'text',[[7],[3,'text']]]])
Z(z[44])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_28=true;
var x=['./asyncPackages/standardLanding/9d3e.wxml'];d_[x[0]]={}
d_[x[0]]["normal"]=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var b=x[0]+':normal'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9d3e.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,45,e,s,gg)){oB.wxVkey=1
var xC=_n('text')
_rz(z,xC,'class',46,e,s,gg)
var oD=_oz(z,47,e,s,gg)
_(xC,oD)
_(oB,xC)
}
var fE=_n('text')
_rz(z,fE,'class',48,e,s,gg)
var cF=_oz(z,49,e,s,gg)
_(fE,cF)
_(r,fE)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["fullReturn"]=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var b=x[0]+':fullReturn'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9d3e.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',51,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'aebi',['class',53,'src',1,'webpConf',2],[],e,s,gg)
_(xC,oD)
}
var fE=_v()
_(oB,fE)
var cF=_oz(z,57,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,56,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],1,2149)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var o85=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var c95=_n('view')
_rz(z,c95,'class',14,e,s,gg)
var o05=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(c95,o05)
var lA6=_mz(z,'aebi',['class',18,'src',1,'webpConf',2],[],e,s,gg)
_(c95,lA6)
var aB6=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],e,s,gg)
_(c95,aB6)
var tC6=_mz(z,'view',['bind:animationend',24,'class',1],[],e,s,gg)
var eD6=_mz(z,'aebi',['class',26,'src',1,'webpConf',2],[],e,s,gg)
_(tC6,eD6)
var bE6=_v()
_(tC6,bE6)
var oF6=function(oH6,xG6,fI6,gg){
var hK6=_n('view')
_rz(z,hK6,'class',31,oH6,xG6,gg)
var oL6=_v()
_(hK6,oL6)
var cM6=_oz(z,33,oH6,xG6,gg)
var oN6=_gd(x[0],cM6,e_,d_)
if(oN6){
var lO6=_1z(z,32,oH6,xG6,gg) || {}
var cur_globalf=gg.f
oL6.wxXCkey=3
oN6(lO6,lO6,oL6,gg)
gg.f=cur_globalf
}
else _w(cM6,x[0],1,1346)
_(fI6,hK6)
return fI6
}
bE6.wxXCkey=2
_2z(z,29,oF6,e,s,gg,bE6,'item','index','index')
_(c95,tC6)
var aP6=_n('view')
_rz(z,aP6,'class',34,e,s,gg)
var tQ6=_oz(z,35,e,s,gg)
_(aP6,tQ6)
var eR6=_mz(z,'geib',['bindcountdownEnd',36,'id',1,'style',2],[],e,s,gg)
_(aP6,eR6)
var bS6=_oz(z,39,e,s,gg)
_(aP6,bS6)
_(c95,aP6)
var oT6=_mz(z,'aebi',['bindtap',40,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(c95,oT6)
_(o85,c95)
_(r,o85)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9d3e.wxml'] = [$gwx43_XC_28, './asyncPackages/standardLanding/9d3e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9d3e.wxml'] = $gwx43_XC_28( './asyncPackages/standardLanding/9d3e.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/9d3e.wxss'] = setCssToHead(["@keyframes pointer{0%{transform:scale(1.3)}\n50%{transform:scale(1)}\nto{transform:scale(1.3)}\n}.",[1],"rotary-pointer{animation:pointer 1s ease infinite}\n@keyframes flashing1{0%{opacity:1}\n50%{opacity:1}\n51%{opacity:0}\nto{opacity:0}\n}@keyframes flashing2{0%{opacity:0}\n50%{opacity:0}\n51%{opacity:1}\nto{opacity:1}\n}.",[1],"rotary-light1{animation:flashing1 .5s ease 0s infinite;opacity:0}\n.",[1],"rotary-light2{animation:flashing2 .5s ease 0s infinite}\n@keyframes pop-rotary-failure{0%{transform:rotate(0deg)}\nto{transform:rotate(1980deg)}\n}.",[1],"pop-rotary-failure{animation:pop-rotary-failure 3.5s ease 0s both}\n@keyframes pop-rotary-success{0%{transform:rotate(0deg)}\nto{transform:rotate(1920deg)}\n}.",[1],"pop-rotary-success{animation:pop-rotary-success 3.5s ease 0s both}\n.",[1],"pop-content{height:",[0,870],";position:relative;width:",[0,624],"}\n.",[1],"pop-content .",[1],"bg{left:0;position:absolute;top:0}\n.",[1],"pop-content .",[1],"rotary{height:",[0,516],";left:",[0,54],";position:absolute;top:",[0,185],";width:",[0,516],"}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-bg{left:0;position:absolute;top:0}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part{align-items:baseline;color:#b34719;display:flex;font-size:",[0,31],";font-weight:700;height:",[0,226],";justify-content:center;left:0;line-height:",[0,44],";padding-top:",[0,33],";position:absolute;text-align:center;top:0;transform-origin:50% 100%;width:",[0,516],"}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part .",[1],"num{font-size:",[0,48],";line-height:",[0,42],"}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part.",[1],"rotary-part-1{transform:rotate(120deg)}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part.",[1],"rotary-part-2{transform:rotate(240deg)}\n.",[1],"pop-content .",[1],"lights{left:0;position:absolute;top:",[0,215],"}\n.",[1],"pop-content .",[1],"pointer{left:",[0,231],";position:absolute;top:",[0,326],";transform:scale(1.3)}\n.",[1],"pop-content .",[1],"countdown{bottom:",[0,86],";color:#fff;font-size:",[0,30],";height:",[0,52],";line-height:",[0,52],";position:absolute;text-align:center;width:100%}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part .",[1],"fullReturn-num .",[1],"num{font-size:",[0,36],";line-height:",[0,50],";position:relative}\n.",[1],"pop-content .",[1],"rotary .",[1],"rotary-part .",[1],"fullReturn-num .",[1],"text{font-size:",[0,20],";line-height:",[0,50],";position:relative}\n.",[1],"fullReturn-num{position:relative}\n.",[1],"fullReturn-num .",[1],"fullReturn-tips{left:50%;margin-left:",[0,-25],";position:absolute;top:",[0,-24],"}\n",],undefined,{path:"./asyncPackages/standardLanding/9d3e.wxss"});
}$gwx43_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_29 || [];
function gz$gwx43_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'callSubScribe'])
Z(z[0])
Z([3,'popFinish'])
Z([3,'\x27\x27'])
Z([1,true])
Z(z[3])
Z([3,'#fff'])
Z([1,false])
Z(z[7])
Z(z[4])
Z(z[4])
Z(z[3])
Z([[7],[3,'show']])
Z(z[4])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([a,[3,'height:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupHeight']],[[7],[3,'windowHeight']]],[[2,'-'],[[2,'-'],[[2,'-'],[[2,'-'],[[7],[3,'windowHeight']],[[7],[3,'statusBarHeight']]],[[7],[3,'menuButtonSafeHeight']]],[[2,'*'],[1,54],[1,2]]],[1,96]],[[7],[3,'popupHeight']]],[3,'px;width:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupWidth']],[[7],[3,'windowWidth']]],[[2,'-'],[[7],[3,'windowWidth']],[[2,'*'],[1,54],[1,2]]],[[7],[3,'popupWidth']]],[3,'px;']])
Z([3,'popClick'])
Z([3,'pop-content'])
Z([[6],[[7],[3,'imgConfig']],[3,'url']])
Z([3,'imageLoad'])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[4])
Z([3,'transparent'])
Z(z[20])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_29=true;
var x=['./asyncPackages/standardLanding/9e66.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_29_1()
var oV6=_mz(z,'agde',['bind:clickclose',0,'bind:clickmask',1,'bindclose',1,'closeBtnStyle',2,'closeOnClickMask',3,'containerStyle',4,'customIpxBarColor',5,'isCatchTouchMove',6,'isFullScreen',7,'isShowIpxBar',8,'mask',9,'maskStyle',10,'show',11,'showCloseButton',12,'type',13,'zIndex',14],[],e,s,gg)
var fW6=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cX6=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var hY6=_v()
_(cX6,hY6)
if(_oz(z,20,e,s,gg)){hY6.wxVkey=1
var oZ6=_mz(z,'aebi',['bindload',21,'class',1,'customPlaceholder',2,'isBlockImg',3,'pbgColor',4,'src',5,'style',6,'webpConf',7],[],e,s,gg)
_(hY6,oZ6)
}
hY6.wxXCkey=1
hY6.wxXCkey=3
_(fW6,cX6)
_(oV6,fW6)
_(r,oV6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9e66.wxml'] = [$gwx43_XC_29, './asyncPackages/standardLanding/9e66.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9e66.wxml'] = $gwx43_XC_29( './asyncPackages/standardLanding/9e66.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/9e66.wxss'] = setCssToHead([".",[1],"base-pop{position:relative;width:100vw;z-index:108}\n.",[1],"pop-content{align-items:center;display:flex;justify-content:center;left:50%;position:relative;top:50%;transform:translate(-50%,-50%)}\n.",[1],"popPreShown{transform:scale(0)}\n.",[1],"popShown{transform:scale(1)}\n.",[1],"render-image{position:absolute}\n",],undefined,{path:"./asyncPackages/standardLanding/9e66.wxss"});
}$gwx43_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_30 || [];
function gz$gwx43_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'\x27\x27'])
Z([1,true])
Z(z[1])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[1])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([a,[3,'height:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupHeight']],[[7],[3,'windowHeight']]],[[2,'-'],[[2,'-'],[[2,'-'],[[2,'-'],[[7],[3,'windowHeight']],[[7],[3,'statusBarHeight']]],[[7],[3,'menuButtonSafeHeight']]],[[2,'*'],[1,54],[1,2]]],[1,96]],[[7],[3,'popupHeight']]],[3,'px;width:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupWidth']],[[7],[3,'windowWidth']]],[[2,'-'],[[7],[3,'windowWidth']],[[2,'*'],[1,54],[1,2]]],[[7],[3,'popupWidth']]],[3,'px;']])
Z([3,'pop-content'])
Z([[6],[[7],[3,'imgConfig']],[3,'url']])
Z([3,'imageLoad'])
Z([3,'popClick'])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[2])
Z([3,'transparent'])
Z(z[17])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
Z(z[19])
Z([3,'render-view'])
Z([a,[3,'width:'],[[2,'||'],[[6],[[6],[[7],[3,'viewConfig']],[3,'size']],[3,'width']],[1,0]],[3,'rpx; height:'],[[2,'||'],[[6],[[6],[[7],[3,'viewConfig']],[3,'size']],[3,'height']],[1,0]],[3,'rpx;transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'viewConfig']],[3,'position']],[3,'x']],[1,0]],z[25][3],[[2,'||'],[[6],[[6],[[7],[3,'viewConfig']],[3,'position']],[3,'y']],[1,0]],z[25][5]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_30=true;
var x=['./asyncPackages/standardLanding/a1f2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_30_1()
var o26=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var l36=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var a46=_n('view')
_rz(z,a46,'class',16,e,s,gg)
var t56=_v()
_(a46,t56)
if(_oz(z,17,e,s,gg)){t56.wxVkey=1
var e66=_mz(z,'aebi',['bindload',18,'bindtap',1,'class',2,'customPlaceholder',3,'isBlockImg',4,'pbgColor',5,'src',6,'style',7,'webpConf',8],[],e,s,gg)
_(t56,e66)
}
var b76=_mz(z,'view',['bindtap',27,'class',1,'style',2],[],e,s,gg)
_(a46,b76)
t56.wxXCkey=1
t56.wxXCkey=3
_(l36,a46)
_(o26,l36)
_(r,o26)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a1f2.wxml'] = [$gwx43_XC_30, './asyncPackages/standardLanding/a1f2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a1f2.wxml'] = $gwx43_XC_30( './asyncPackages/standardLanding/a1f2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/a1f2.wxss'] = setCssToHead([".",[1],"base-pop{position:relative;width:100vw;z-index:108}\n.",[1],"pop-content{align-items:center;display:flex;justify-content:center;left:50%;position:relative;top:50%;transform:translate(-50%,-50%)}\n.",[1],"popPreShown{transform:scale(0)}\n.",[1],"popShown{transform:scale(1)}\n.",[1],"render-image,.",[1],"render-view{position:absolute}\n.",[1],"render-view{display:flex}\n",],undefined,{path:"./asyncPackages/standardLanding/a1f2.wxss"});
}$gwx43_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_31 || [];
function gz$gwx43_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'690rpx']]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([3,'bgImg'])
Z([3,'static-conatiner'])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
Z(z[9])
Z([3,'pop-btn'])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_31=true;
var x=['./asyncPackages/standardLanding/a365.wxml','./7461.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_31_1()
var x96=e_[x[0]].i
_ai(x96,x[1],e_,x[0],1,1)
var o06=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var fA7=_n('view')
_rz(z,fA7,'class',5,e,s,gg)
var cB7=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(fA7,cB7)
var hC7=_mz(z,'view',['bindtap',9,'class',1,'data-from',2],[],e,s,gg)
_(fA7,hC7)
var oD7=_n('view')
_rz(z,oD7,'class',12,e,s,gg)
var cE7=_v()
_(oD7,cE7)
var oF7=function(aH7,lG7,tI7,gg){
var bK7=_v()
_(tI7,bK7)
var oL7=_oz(z,16,aH7,lG7,gg)
var xM7=_gd(x[0],oL7,e_,d_)
if(xM7){
var oN7=_1z(z,15,aH7,lG7,gg) || {}
var cur_globalf=gg.f
bK7.wxXCkey=3
xM7(oN7,oN7,bK7,gg)
gg.f=cur_globalf
}
else _w(oL7,x[0],1,488)
return tI7
}
cE7.wxXCkey=2
_2z(z,14,oF7,e,s,gg,cE7,'item','index','')
_(fA7,oD7)
var fO7=_mz(z,'view',['bindtap',17,'class',1,'data-from',2],[],e,s,gg)
_(fA7,fO7)
_(o06,fA7)
_(r,o06)
x96.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a365.wxml'] = [$gwx43_XC_31, './asyncPackages/standardLanding/a365.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a365.wxml'] = $gwx43_XC_31( './asyncPackages/standardLanding/a365.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/a365.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex:none;justify-content:center;width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{height:",[0,566],";margin-top:",[0,-566],";width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"static-conatiner{background-color:#fff;border-radius:",[0,24],";flex-wrap:wrap;justify-content:space-between;margin-top:",[0,-412],";padding:",[0,12],";width:",[0,528],"}\n.",[1],"middle,.",[1],"static-conatiner{display:flex;position:relative}\n.",[1],"middle{height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;margin-top:",[0,30],";position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/a365.wxss"});
}$gwx43_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_32 || [];
function gz$gwx43_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-pop'])
Z([3,'draw-pop__bg'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/cdf3e6e629b2e6e497e7e2d4cf348303574810.png']])
Z([[9],[[8],'width',[1,'690rpx']],[[8],'height',[1,'1023rpx']]])
Z([3,'draw-pop__content'])
Z([3,'item'])
Z([[7],[3,'drawData']])
Z([3,'index'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isbtn']]])
Z([3,'draw-item'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'activeIndex']],[[6],[[7],[3,'item']],[3,'activeIndex']]],[1,'opacity: 0.6;'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'faceimg']],[1,'width: 78rpx;height: 78rpx;'],[1,'width: 76rpx;height: 82rpx;']])
Z([[9],[[8],'width',[1,'78rpx']],[[8],'height',[1,'78rpx']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'priceArr']],[1,0]])
Z([3,'normal-text'])
Z([3,'money-num'])
Z([a,[[6],[[7],[3,'priceArr']],[[6],[[7],[3,'item']],[3,'priceArr']]]])
Z(z[29])
Z([3,'谢谢参与'])
Z([3,'draw'])
Z([3,'draw-opt-btn'])
Z([[2,'?:'],[[7],[3,'drawClicked']],[1,'opacity: 0.6;'],[1,'']])
Z([1,'https://p0.meituan.net/mallimgs/7843b91660590658b439364857c7cfc377147.png'])
Z([[9],[[8],'width',[1,'182rpx']],[[8],'height',[1,'182rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_32=true;
var x=['./asyncPackages/standardLanding/abfd.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_32_1()
var hQ7=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oR7=_n('view')
_rz(z,oR7,'class',14,e,s,gg)
var cS7=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(oR7,cS7)
var oT7=_n('view')
_rz(z,oT7,'class',18,e,s,gg)
var lU7=_v()
_(oT7,lU7)
var aV7=function(eX7,tW7,bY7,gg){
var x17=_v()
_(bY7,x17)
if(_oz(z,22,eX7,tW7,gg)){x17.wxVkey=1
var o27=_mz(z,'view',['class',23,'style',1],[],eX7,tW7,gg)
var c47=_mz(z,'aebi',['src',25,'style',1,'webpConf',2],[],eX7,tW7,gg)
_(o27,c47)
var f37=_v()
_(o27,f37)
if(_oz(z,28,eX7,tW7,gg)){f37.wxVkey=1
var h57=_n('view')
_rz(z,h57,'class',29,eX7,tW7,gg)
var o67=_n('text')
_rz(z,o67,'class',30,eX7,tW7,gg)
var c77=_oz(z,31,eX7,tW7,gg)
_(o67,c77)
_(h57,o67)
_(f37,h57)
}
else{f37.wxVkey=2
var o87=_n('view')
_rz(z,o87,'class',32,eX7,tW7,gg)
var l97=_oz(z,33,eX7,tW7,gg)
_(o87,l97)
_(f37,o87)
}
f37.wxXCkey=1
_(x17,o27)
}
else{x17.wxVkey=2
var a07=_mz(z,'view',['bindtap',34,'class',1,'style',2],[],eX7,tW7,gg)
var tA8=_mz(z,'aebi',['src',37,'webpConf',1],[],eX7,tW7,gg)
_(a07,tA8)
_(x17,a07)
}
x17.wxXCkey=1
x17.wxXCkey=3
x17.wxXCkey=3
return bY7
}
lU7.wxXCkey=4
_2z(z,20,aV7,e,s,gg,lU7,'item','index','index')
_(oR7,oT7)
_(hQ7,oR7)
_(r,hQ7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/abfd.wxml'] = [$gwx43_XC_32, './asyncPackages/standardLanding/abfd.wxml'];else __wxAppCode__['asyncPackages/standardLanding/abfd.wxml'] = $gwx43_XC_32( './asyncPackages/standardLanding/abfd.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/abfd.wxss'] = setCssToHead([".",[1],"draw-pop{box-sizing:border-box;height:",[0,1023],";padding:",[0,391]," ",[0,58]," ",[0,58],";position:relative;width:",[0,690],"}\n.",[1],"draw-pop__bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"draw-pop__content{display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,574],";justify-content:space-between;left:",[0,58],";position:absolute;top:",[0,395],";width:",[0,574],"}\n.",[1],"draw-item{align-items:center;background:#fffaec;border-radius:",[0,20],";box-shadow:inset 0 ",[0,-4]," ",[0,11]," 0 #ffedd1,inset 0 ",[0,-6]," ",[0,29]," 0 #ffa85d;display:flex;flex-direction:column;height:",[0,182],";justify-content:center;position:relative;width:",[0,182],"}\n.",[1],"normal-emoji{height:",[0,78],";width:",[0,78],"}\n.",[1],"packet-emoji{height:",[0,82],";width:",[0,76],"}\n.",[1],"normal-text{color:#8b0d00;margin-top:",[0,6],";text-align:center}\n.",[1],"money-num,.",[1],"normal-text{font-size:",[0,32],";height:",[0,45],";line-height:",[0,45],"}\n.",[1],"money-num{color:#ff1800;font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"draw-opt-btn{height:",[0,182],";width:",[0,182],"}\n",],undefined,{path:"./asyncPackages/standardLanding/abfd.wxss"});
}$gwx43_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_33 || [];
function gz$gwx43_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_33=true;
var x=['./asyncPackages/standardLanding/alita.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_33_1()
var bC8=_n('view')
_(r,bC8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/alita.wxml'] = [$gwx43_XC_33, './asyncPackages/standardLanding/alita.wxml'];else __wxAppCode__['asyncPackages/standardLanding/alita.wxml'] = $gwx43_XC_33( './asyncPackages/standardLanding/alita.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/alita.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/alita.wxss"});
}$gwx43_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_34 || [];
function gz$gwx43_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'dyReady']]])
Z(z[1])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([a,[3,'height:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupHeight']],[[7],[3,'windowHeight']]],[[2,'-'],[[2,'-'],[[2,'-'],[[2,'-'],[[7],[3,'windowHeight']],[[7],[3,'statusBarHeight']]],[[7],[3,'menuButtonSafeHeight']]],[[2,'*'],[1,54],[1,2]]],[1,96]],[[7],[3,'popupHeight']]],[3,'px;width:'],[[2,'?:'],[[2,'>'],[[7],[3,'popupWidth']],[[7],[3,'windowWidth']]],[[2,'-'],[[7],[3,'windowWidth']],[[2,'*'],[1,54],[1,2]]],[[7],[3,'popupWidth']]],[3,'px;']])
Z([3,'pop-content'])
Z([3,'item'])
Z([[6],[[7],[3,'renderData']],[3,'itemList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'turnTableAni',[[7],[3,'turnTableAni']]]],[[8],'activeIndex',[[7],[3,'activeIndex']]]],[[8],'sudokuRollEnd',[[7],[3,'sudokuRollEnd']]]])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_34=true;
var x=['./asyncPackages/standardLanding/bbc6.wxml','./7fa4.wxml','./ef63.wxml','./0e8d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_34_1()
var xE8=e_[x[0]].i
_ai(xE8,x[1],e_,x[0],1,1)
_ai(xE8,x[2],e_,x[0],1,28)
_ai(xE8,x[3],e_,x[0],1,55)
var oF8=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'mask',6,'maskStyle',7,'show',8,'showCloseButton',9,'type',10,'zIndex',11],[],e,s,gg)
var fG8=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var cH8=_n('view')
_rz(z,cH8,'class',15,e,s,gg)
var hI8=_v()
_(cH8,hI8)
var oJ8=function(oL8,cK8,lM8,gg){
var tO8=_v()
_(lM8,tO8)
var eP8=_oz(z,20,oL8,cK8,gg)
var bQ8=_gd(x[0],eP8,e_,d_)
if(bQ8){
var oR8=_1z(z,19,oL8,cK8,gg) || {}
var cur_globalf=gg.f
tO8.wxXCkey=3
bQ8(oR8,oR8,tO8,gg)
gg.f=cur_globalf
}
else _w(eP8,x[0],1,689)
return lM8
}
hI8.wxXCkey=2
_2z(z,17,oJ8,e,s,gg,hI8,'item','index','index')
_(fG8,cH8)
_(oF8,fG8)
_(r,oF8)
xE8.pop()
xE8.pop()
xE8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/bbc6.wxml'] = [$gwx43_XC_34, './asyncPackages/standardLanding/bbc6.wxml'];else __wxAppCode__['asyncPackages/standardLanding/bbc6.wxml'] = $gwx43_XC_34( './asyncPackages/standardLanding/bbc6.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/bbc6.wxss'] = setCssToHead([".",[1],"render-close,.",[1],"render-countDown,.",[1],"render-image,.",[1],"render-sku,.",[1],"render-text{position:absolute}\n.",[1],"render-text{line-height:1;white-space:nowrap}\n.",[1],"render-view{display:flex;position:absolute}\n.",[1],"render-view.",[1],"center{align-items:center;justify-content:center}\n.",[1],"render-view.",[1],"baseline{align-items:baseline;justify-content:center}\n.",[1],"render-view .",[1],"render-view-chird{position:relative}\n.",[1],"render-close{padding:",[0,30],"}\n.",[1],"render-countDown{display:flex;white-space:nowrap}\n.",[1],"relative{position:relative}\n.",[1],"prizeItem,.",[1],"turnTable-body{position:absolute}\n.",[1],"prizeItem{display:flex;justify-content:center;left:50%;top:50%;transform:translate(-50%,-50%)}\n.",[1],"truntable{animation-fill-mode:forwards;transform:rotate(0deg);transition:all 5s cubic-bezier(.5,.8,.5,1)}\n.",[1],"prizes{position:absolute}\n.",[1],"prizeItem{align-items:center;display:flex;justify-content:center;opacity:1}\n.",[1],"prizeItem-active{opacity:.6}\n.",[1],"base-pop{position:relative;width:100vw;z-index:108}\n.",[1],"pop-content{align-items:center;display:flex;justify-content:center;left:50%;position:relative;top:50%;transform:translate(-50%,-50%)}\n.",[1],"popPreShown{transform:scale(0)}\n.",[1],"popShown{transform:scale(1)}\n",],undefined,{path:"./asyncPackages/standardLanding/bbc6.wxss"});
}$gwx43_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_35 || [];
function gz$gwx43_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'displayMode']],[1,'popup']])
Z([3,'clickClose'])
Z([3,'clickMask'])
Z([[12],[[6],[[7],[3,'utils']],[3,'clacCloseBtnOffset']],[[5],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]],[[7],[3,'recallStyle']]]])
Z([1,false])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z(z[4])
Z([1,true])
Z(z[8])
Z(z[5])
Z([[7],[3,'show']])
Z([3,'center'])
Z([1,110])
Z([3,'mounted'])
Z([3,'mvComp'])
Z([[10],[[9],[[9],[[8],'popData',[[7],[3,'popData']]],[[8],'receiveBtnCountDown',[[7],[3,'receiveBtnCountDown']]]],[[8],'recallStyle',[[7],[3,'recallStyle']]]]])
Z([3,'box-pop'])
Z(z[17])
Z(z[17])
Z([3,'box-pop-bg'])
Z([3,'https://p1.meituan.net/travelcube/a9c0f59aff7c7f2b19771d8a553dce5e77163.png'])
Z([[9],[[8],'width',[1,'660rpx']],[[8],'height',[1,'660rpx']]])
Z([3,'boxMounted'])
Z(z[15])
Z([3,'boxTap'])
Z([3,'box-con'])
Z([3,'box-box'])
Z([3,'https://p1.meituan.net/travelcube/efc7cb57381e9dbca6a5641d146b059531865.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'340rpx']]])
Z([3,'box-cap'])
Z([3,'https://p0.meituan.net/travelcube/67e3647ad55dd3a8d28365e74b44a83720416.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'213rpx']]])
Z([3,'box-light'])
Z([3,'https://p1.meituan.net/travelcube/848b24c4978cc84a835c360ab3372c33122901.png'])
Z([[9],[[8],'width',[1,'676rpx']],[[8],'height',[1,'646rpx']]])
Z([3,'box-couponList'])
Z([[10],[[9],[[8],'popData',[[7],[3,'popData']]],[[8],'receiveBtnCountDown',[[7],[3,'receiveBtnCountDown']]]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'recallStyle']],[1,'v2']],[1,'awarp-pop-new'],[1,'awarp-pop']])
Z([3,'awarp-pop'])
Z([3,'awarp-pop-content'])
Z([[12],[[6],[[7],[3,'utils']],[3,'clacPopStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]]])
Z([3,'pop-header'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTop']],[1,'https://p0.meituan.net/travelcube/713137c698aa6c5a1aee2566130839fa46966.png']])
Z([[9],[[8],'height',[1,'200rpx']],[[8],'width',[1,'640rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'couponList']],[[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'coupon-con-default'])
Z([a,[3,'background-color: '],[[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBgColor']],[1,'#FF3413']],[3,';'],[[12],[[6],[[7],[3,'utils']],[3,'clacPaddingStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]]]])
Z(z[4])
Z([3,'scroll'])
Z(z[8])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,3]])
Z(z[4])
Z([[12],[[6],[[7],[3,'utils']],[3,'scrollViewStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]]])
Z([3,'couponList-wrap'])
Z([[6],[[7],[3,'popData']],[3,'couponList']])
Z([3,'index'])
Z([3,'b_youxuan_yzmq567b_mv'])
Z([3,'mvReport'])
Z([[9],[[9],[[8],'activity_id',[[6],[[7],[3,'item']],[3,'activityId']]],[[8],'coupon_id',[[6],[[7],[3,'item']],[3,'couponCode']]]],[[8],'coupon_index',[[7],[3,'index']]]])
Z([3,'handler'])
Z([3,'coupon'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'coupon-left'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,3]]])
Z([3,'coupon-amount'])
Z([3,'coupon-amount-unit'])
Z([3,'¥'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[6],[[7],[3,'item']],[3,'prizeAmount']]]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,2]])
Z(z[67])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'formatDiscount']],[[5],[[6],[[7],[3,'item']],[3,'prizeAmount']]]]])
Z([3,'coupon-discount-unit'])
Z([3,'折'])
Z([3,'coupon-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'prizeLimitText']]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'coupon-right-style-a'])
Z([3,'icon-arrow'])
Z(z[8])
Z([3,'https://p0.meituan.net/travelcube/5f3cae56144ac10f5c4e228b6be50388369.png'])
Z([[9],[[8],'height',[1,'40rpx']],[[8],'width',[1,'40rpx']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'platformType']],[1,2]])
Z([3,'coupon-tag'])
Z(z[8])
Z([3,'https://p0.meituan.net/travelcube/df6a1f7ca506a66c551b451163fdd3cb5940.png'])
Z([[9],[[8],'height',[1,'30rpx']],[[8],'width',[1,'104rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'couponList']],[[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,3]]])
Z([3,'pop-footer footer-offset'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBottom']],[1,'https://p0.meituan.net/travelcube/e4c5a15fc2b3c442a93b3cfba52067a66064.png']])
Z([[9],[[8],'height',[1,'184rpx']],[[8],'width',[1,'640rpx']]])
Z([3,'b_youxuan_zas2hkcp_mv'])
Z([3,'onRecieveMvReport'])
Z([a,[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'popData']],[3,'couponList']],[[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,3]]],[1,'btn-pos1'],[1,'btn-pos2']],[3,' btn-recieve']])
Z([3,'btn-bg'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBtn']],[1,'https://p0.meituan.net/travelcube/6212312c0f36637fb7df68fedfc048064632.png']])
Z([[9],[[8],'height',[1,'96rpx']],[[8],'width',[1,'420rpx']]])
Z([3,'handleClickRecieve'])
Z([3,'btn-text'])
Z([a,[3,'color: '],[[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBtnColor']],[1,'#F20000']]])
Z([a,[3,'立即领取'],[[2,'?:'],[[2,'>'],[[7],[3,'receiveBtnCountDown']],[1,0]],[[2,'+'],[[2,'+'],[1,'('],[[7],[3,'receiveBtnCountDown']]],[1,'s)']],[1,'']]])
Z([3,'awarp-pop-new'])
Z([3,'awarp-pop-content-new'])
Z([3,'pop-header-new'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTitle']],[1,'https://p0.meituan.net/travelcube/b36533ee4953743dd2fd80a31050296366922.png']])
Z([[9],[[8],'height',[1,'392rpx']],[[8],'width',[1,'672rpx']]])
Z([3,'coupon-bg-new'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBg']],[1,'https://p0.meituan.net/travelcube/3ccac7165ab779c425ef47f9aba9028b238281.png']])
Z([[9],[[8],'height',[1,'753rpx']],[[8],'width',[1,'695rpx']]])
Z(z[46])
Z(z[58])
Z(z[59])
Z([[9],[[9],[[8],'activity_id',[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'activityId']]],[[8],'coupon_id',[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'couponCode']]]],[[8],'coupon_index',[1,0]]])
Z([3,'coupon-new'])
Z([a,z[103][1],[[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTextColor']],[1,'#FFFEE8']]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,3]]])
Z(z[67])
Z([3,'coupon-amount-number'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'formatMoney']],[[5],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'prizeAmount']]]]])
Z(z[68])
Z([3,'元'])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,2]])
Z(z[67])
Z(z[123])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'formatDiscount']],[[5],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'prizeAmount']]]]])
Z(z[68])
Z(z[75])
Z(z[76])
Z([a,[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'prizeLimitText']]])
Z(z[94])
Z(z[95])
Z(z[101])
Z([3,'btn-recieve-new'])
Z([a,z[103][1],[[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBtnColor']],[1,'#993204']]])
Z([a,z[104][1],z[104][2]])
Z(z[79])
Z([3,'coupon-right'])
Z([3,'coupon-type'])
Z([3,'coupon-typeText'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[3,'coupon-subTitle coupon-subTitle-'],[[6],[[7],[3,'item']],[3,'cusSubTitleType']]])
Z([a,[[6],[[7],[3,'item']],[3,'cusSubTitle']]])
Z([3,'coupon-date'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'cusTimeDesc']],[[6],[[7],[3,'item']],[3,'cusTimeDesc']],[[2,'+'],[1,'有效期至'],[[12],[[6],[[7],[3,'utils']],[3,'formatTimeToDay']],[[5],[[6],[[7],[3,'item']],[3,'expireTime']]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_35=true;
var x=['./asyncPackages/standardLanding/bf27.wxml'];d_[x[0]]={}
d_[x[0]]["box-pop"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':box-pop'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',19,e,s,gg)
var xC=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'gfdd',['noData',-1,'bindmvReport',23,'class',1],[],e,s,gg)
var fE=_mz(z,'view',['catchtap',25,'class',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',27,e,s,gg)
var hG=_mz(z,'aebi',['isBlockImg',-1,'src',28,'webpConf',1],[],e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_n('view')
_rz(z,oH,'class',30,e,s,gg)
var cI=_mz(z,'aebi',['isBlockImg',-1,'src',31,'webpConf',1],[],e,s,gg)
_(oH,cI)
_(fE,oH)
_(oD,fE)
_(oB,oD)
var oJ=_n('view')
_rz(z,oJ,'class',33,e,s,gg)
var lK=_mz(z,'aebi',['src',34,'webpConf',1],[],e,s,gg)
_(oJ,lK)
_(oB,oJ)
var aL=_n('view')
_rz(z,aL,'class',36,e,s,gg)
var tM=_v()
_(aL,tM)
var eN=_oz(z,38,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],86,1499)
_(oB,aL)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["awarp-pop"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':awarp-pop'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',40,'style',1],[],e,s,gg)
var fE=_mz(z,'aebi',['class',42,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,46,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
var hG=_mz(z,'scroll-view',['bounces',49,'class',1,'enhanced',2,'scrollY',3,'showScrollbar',4,'style',5],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',55,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'gfdd',['bid',58,'bindmvReport',1,'lxParams',2],[],aL,lK,gg)
var oP=_mz(z,'view',['catchtap',61,'class',1,'data-index',2,'data-item',3],[],aL,lK,gg)
var oR=_n('view')
_rz(z,oR,'class',65,aL,lK,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,66,aL,lK,gg)){fS.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',67,aL,lK,gg)
var oV=_n('view')
_rz(z,oV,'class',68,aL,lK,gg)
var cW=_oz(z,69,aL,lK,gg)
_(oV,cW)
_(hU,oV)
var oX=_oz(z,70,aL,lK,gg)
_(hU,oX)
_(fS,hU)
}
var cT=_v()
_(oR,cT)
if(_oz(z,71,aL,lK,gg)){cT.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',72,aL,lK,gg)
var aZ=_oz(z,73,aL,lK,gg)
_(lY,aZ)
var t1=_n('view')
_rz(z,t1,'class',74,aL,lK,gg)
var e2=_oz(z,75,aL,lK,gg)
_(t1,e2)
_(lY,t1)
_(cT,lY)
}
var b3=_n('view')
_rz(z,b3,'class',76,aL,lK,gg)
var o4=_oz(z,77,aL,lK,gg)
_(b3,o4)
_(oR,b3)
fS.wxXCkey=1
cT.wxXCkey=1
_(oP,oR)
var x5=_v()
_(oP,x5)
var o6=_oz(z,79,aL,lK,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,78,aL,lK,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],86,3130)
var h9=_mz(z,'aebi',['class',80,'isBlockImg',1,'src',2,'webpConf',3],[],aL,lK,gg)
_(oP,h9)
var xQ=_v()
_(oP,xQ)
if(_oz(z,84,aL,lK,gg)){xQ.wxVkey=1
var o0=_mz(z,'aebi',['class',85,'isBlockImg',1,'src',2,'webpConf',3],[],aL,lK,gg)
_(xQ,o0)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
_(bO,oP)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,56,oJ,e,s,gg,cI,'item','index','index')
_(hG,oH)
_(cF,hG)
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,89,e,s,gg)){oD.wxVkey=1
var cAB=_mz(z,'aebi',['class',90,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oD,cAB)
}
var oBB=_mz(z,'gfdd',['noData',-1,'bid',94,'bindmvReport',1],[],e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',96,e,s,gg)
var aDB=_mz(z,'aebi',['class',97,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(lCB,aDB)
var tEB=_mz(z,'view',['catchtap',101,'class',1,'style',2],[],e,s,gg)
var eFB=_oz(z,104,e,s,gg)
_(tEB,eFB)
_(lCB,tEB)
_(oBB,lCB)
_(oB,oBB)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["awarp-pop-new"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':awarp-pop-new'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',106,e,s,gg)
var oD=_mz(z,'aebi',['class',107,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'aebi',['class',111,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,115,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
var hG=_mz(z,'gfdd',['bid',116,'bindmvReport',1,'lxParams',2],[],e,s,gg)
var oH=_mz(z,'view',['class',119,'style',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,121,e,s,gg)){cI.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',122,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',123,e,s,gg)
var tM=_oz(z,124,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_n('view')
_rz(z,eN,'class',125,e,s,gg)
var bO=_oz(z,126,e,s,gg)
_(eN,bO)
_(lK,eN)
_(cI,lK)
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,127,e,s,gg)){oJ.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',128,e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',129,e,s,gg)
var oR=_oz(z,130,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_n('view')
_rz(z,fS,'class',131,e,s,gg)
var cT=_oz(z,132,e,s,gg)
_(fS,cT)
_(oP,fS)
_(oJ,oP)
}
var hU=_n('view')
_rz(z,hU,'class',133,e,s,gg)
var oV=_oz(z,134,e,s,gg)
_(hU,oV)
_(oH,hU)
cI.wxXCkey=1
oJ.wxXCkey=1
_(hG,oH)
_(cF,hG)
_(xC,cF)
}
var cW=_mz(z,'gfdd',['noData',-1,'bid',135,'bindmvReport',1],[],e,s,gg)
var oX=_mz(z,'view',['catchtap',137,'class',1,'style',2],[],e,s,gg)
var lY=_oz(z,140,e,s,gg)
_(oX,lY)
_(cW,oX)
_(oB,cW)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-right-style-a"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':coupon-right-style-a'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',142,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',143,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',144,e,s,gg)
var fE=_oz(z,145,e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
var cF=_n('view')
_rz(z,cF,'class',146,e,s,gg)
var hG=_oz(z,147,e,s,gg)
_(cF,hG)
_(oB,cF)
var oH=_n('view')
_rz(z,oH,'class',148,e,s,gg)
var cI=_oz(z,149,e,s,gg)
_(oH,cI)
_(oB,oH)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var oT8=_v()
_(r,oT8)
if(_oz(z,0,e,s,gg)){oT8.wxVkey=1
var fU8=_mz(z,'agde',['lockScroll',-1,'showCloseButton',-1,'bind:clickclose',1,'bind:clickmask',1,'closeBtnStyle',2,'closeOnClickMask',3,'containerStyle',4,'customIpxBarColor',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'type',11,'zIndex',12],[],e,s,gg)
var cV8=_mz(z,'gfdd',['noData',-1,'bindmvReport',14,'class',1],[],e,s,gg)
var hW8=_v()
_(cV8,hW8)
var oX8=_oz(z,17,e,s,gg)
var cY8=_gd(x[0],oX8,e_,d_)
if(cY8){
var oZ8=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
hW8.wxXCkey=3
cY8(oZ8,oZ8,hW8,gg)
gg.f=cur_globalf
}
else _w(oX8,x[0],86,504)
_(fU8,cV8)
_(oT8,fU8)
}
oT8.wxXCkey=1
oT8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/bf27.wxml'] = [$gwx43_XC_35, './asyncPackages/standardLanding/bf27.wxml'];else __wxAppCode__['asyncPackages/standardLanding/bf27.wxml'] = $gwx43_XC_35( './asyncPackages/standardLanding/bf27.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/bf27.wxss'] = setCssToHead(["@keyframes pop-rotary-failure{0%{transform:rotate(0deg)}\nto{transform:rotate(1980deg)}\n}.",[1],"pop-rotary-failure{animation:pop-rotary-failure 3.5s ease 0s both}\n@keyframes pop-rotary-success{0%{transform:rotate(0deg)}\nto{transform:rotate(1920deg)}\n}@keyframes skyLand-box{0%{transform:rotate(0) scaleY(1.3) translateY(",[0,-1080],")}\n21.2%{transform:rotate(0) scaleY(1.3) translateY(",[0,-225],")}\n24.2%{transform:rotate(0) scale(1.2,.8) translateY(",[0,20],")}\n33.33%{transform:rotate(0) scale(.9,1.05) translateY(",[0,20],")}\n42.42%{transform:rotate(0) scale(1) translate(0)}\n48.48%{transform:rotate(0) scale(1) translate(0)}\n60.6%{transform:rotate(10deg) scale(1) translate(0)}\n66.66%{transform:rotate(-10deg) scale(1) translate(0)}\n72.72%{transform:rotate(10deg) scale(1) translate(0)}\n81.81%{transform:rotate(-10deg) scale(1) translate(0)}\n90.9%{transform:rotate(10deg) scale(1) translate(0)}\nto{transform:rotate(0) scale(1) translate(0)}\n}@keyframes skyLand-box-bg{0%{opacity:0}\n15.15%{opacity:1}\n69.70%{opacity:1}\nto{opacity:0}\n}@keyframes skyLand-box-cap{0%{opacity:1;transform:translate(0)}\n40%{opacity:1;transform:translateY(",[0,-40],")}\nto{opacity:0;transform:translateY(",[0,-100],")}\n}@keyframes skyLand-box-box{0%{opacity:1}\nto{opacity:0}\n}@keyframes skyLand-box-light{0%{opacity:1;transform:scale(0)}\n61.53%{opacity:1;transform:scale(1.54)}\n99.99%{opacity:0;transform:scale(2.5)}\nto{opacity:0;transform:scale(2.5)}\n}@keyframes skyLand-box-couponList{0%{transform:scale(0)}\n76.92%{transform:scale(1)}\nto{transform:scale(1)}\n}.",[1],"pop-rotary-success{animation:pop-rotary-success 3.5s ease 0s both}\n.",[1],"box-pop{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;height:",[0,660],";justify-content:center;position:relative;width:",[0,660],"}\n.",[1],"box-pop .",[1],"box-pop-bg{animation:skyLand-box-bg 1.32s ease-in .28s both;left:0;opacity:0;position:absolute;top:0}\n.",[1],"box-pop .",[1],"box-con{animation:skyLand-box 1.32s ease-in both;padding-top:",[0,92],";position:relative;transform:rotate(0) scaleY(1.3) translateY(",[0,-1080],")}\n.",[1],"box-pop .",[1],"box-box{animation:skyLand-box-box .12s ease-in 1.52s both}\n.",[1],"box-pop .",[1],"box-cap{animation:skyLand-box-cap .2s ease-in 1.32s both;position:absolute;top:",[0,28],"}\n.",[1],"box-pop .",[1],"box-light{animation:skyLand-box-light .52s ease-in 1.4s both;position:absolute}\n.",[1],"box-pop .",[1],"box-couponList{animation:skyLand-box-couponList .52s ease-in 1.52s both;position:absolute}\n.",[1],"pop-content{height:",[0,870],";position:relative;width:",[0,624],"}\n.",[1],"pop-content .",[1],"bg{left:0;position:absolute;top:0}\n.",[1],"pop-content .",[1],"rotary{height:",[0,504],";left:",[0,60],";position:absolute;top:",[0,186],";width:",[0,504],"}\n.",[1],"pop-content .",[1],"pointer{left:",[0,178],";position:absolute;top:",[0,304],"}\n.",[1],"awarp-pop-content{max-height:",[0,1000],";position:relative}\n.",[1],"awarp-pop-content .",[1],"pop-header{display:block}\n.",[1],"awarp-pop-content .",[1],"coupon-con-default{background:#ff3413;border-radius:0 0 ",[0,48]," ",[0,48],";margin-top:",[0,-4],";padding-bottom:",[0,30],";padding-top:",[0,2],"}\n.",[1],"awarp-pop-content .",[1],"couponList-wrap{padding:0 ",[0,24],"}\n.",[1],"awarp-pop-content .",[1],"coupon{background:#fff;border-radius:",[0,20],";display:flex;height:",[0,144],";margin-top:",[0,12],";position:relative}\n.",[1],"awarp-pop-content .",[1],"coupon-left{box-sizing:border-box;color:#ff2d19;padding:",[0,20]," ",[0,12]," ",[0,25],";width:",[0,180],"}\n.",[1],"awarp-pop-content .",[1],"coupon-amount{align-items:baseline;display:flex;font-size:",[0,60],";font-weight:700;justify-content:center;line-height:",[0,68],"}\n.",[1],"awarp-pop-content .",[1],"coupon-amount-unit{font-size:",[0,34],";line-height:",[0,34],";margin-right:",[0,2],"}\n.",[1],"awarp-pop-content .",[1],"coupon-discount-unit{color:#ff2d19;font-size:",[0,28],";font-weight:600;line-height:",[0,28],"}\n.",[1],"awarp-pop-content .",[1],"coupon-desc{font-size:",[0,24],";font-weight:400;line-height:",[0,32],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"awarp-pop-content .",[1],"coupon-right{display:flex;flex:1;flex-direction:column;justify-content:center;position:relative;width:",[0,240],"}\n.",[1],"awarp-pop-content .",[1],"coupon-type{align-items:center;display:flex;margin-bottom:",[0,4],"}\n.",[1],"awarp-pop-content .",[1],"coupon-subTitle{color:#909399;font-size:",[0,22],";font-weight:400;line-height:",[0,30],";margin-bottom:",[0,4],"}\n.",[1],"awarp-pop-content .",[1],"coupon-subTitle-all{color:#ff2d19}\n.",[1],"awarp-pop-content .",[1],"coupon-typeDesc{border:1px solid #fbb2b2;border-radius:",[0,6],";color:#f20000;font-size:",[0,22],";font-weight:400;height:",[0,30],";line-height:",[0,30],";margin-right:",[0,8],";padding:0 ",[0,6],"}\n.",[1],"awarp-pop-content .",[1],"coupon-typeText{color:rgba(0,0,0,.9);flex:1;font-family:PingFangSC;font-size:",[0,26],";font-weight:500;height:",[0,37],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"awarp-pop-content .",[1],"coupon-date{color:#909399;font-size:",[0,22],";height:",[0,30],";line-height:",[0,30],"}\n.",[1],"awarp-pop-content .",[1],"coupon-btn-con{align-items:center;display:flex;padding:0 ",[0,18]," 0 ",[0,34],"}\n.",[1],"awarp-pop-content .",[1],"icon-arrow{align-items:center;display:flex;padding:0 ",[0,22]," 0 ",[0,34],"}\n.",[1],"awarp-pop-content .",[1],"coupon-btn{background-image:linear-gradient(-49deg,red,#f50 99%);border-radius:",[0,45],";color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,54],";line-height:",[0,54],";text-align:center;width:",[0,120],"}\n.",[1],"awarp-pop-content .",[1],"coupon-tag{left:0;position:absolute;top:0}\n.",[1],"awarp-pop-content .",[1],"pop-footer{position:relative;top:",[0,-60],"}\n.",[1],"awarp-pop-content .",[1],"pop-footer.",[1],"footer-offset{top:",[0,-80],"}\n.",[1],"btn-recieve{height:",[0,96],";left:50%;position:relative;transform:translateX(-50%);width:",[0,420],"}\n.",[1],"btn-recieve.",[1],"btn-pos1{top:",[0,-210],"}\n.",[1],"btn-recieve.",[1],"btn-pos2{top:",[0,-132],"}\n.",[1],"btn-recieve .",[1],"btn-bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"btn-recieve .",[1],"btn-text{bottom:0;color:#ff2d19;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:400;height:",[0,96],";left:50%;letter-spacing:0;line-height:",[0,96],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,420],"}\n.",[1],"awarp-pop-content-new{height:",[0,1016],";position:relative;width:",[0,695],"}\n.",[1],"awarp-pop-content-new .",[1],"pop-header-new{display:block;left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"awarp-pop-content-new .",[1],"coupon-bg-new{display:block;position:absolute;top:",[0,264],"}\n.",[1],"awarp-pop-content-new .",[1],"coupon-new{align-items:center;display:flex;flex-direction:column;justify-content:center;margin-bottom:",[0,50],";padding-top:",[0,506],";position:relative}\n.",[1],"awarp-pop-content-new .",[1],"coupon-amount{align-items:flex-end;display:flex;height:",[0,144],";justify-content:center}\n.",[1],"awarp-pop-content-new .",[1],"coupon-amount-number{font-family:MTfin-number;font-size:",[0,160],";font-weight:700;line-height:",[0,144],"}\n.",[1],"awarp-pop-content-new .",[1],"coupon-amount-unit{font-family:PingFang SC;font-size:",[0,48],";font-weight:600;height:",[0,56],";line-height:",[0,50],"}\n.",[1],"awarp-pop-content-new .",[1],"coupon-desc{font-family:PingFang SC;font-size:",[0,36],";font-weight:600;letter-spacing:",[0,2],";line-height:",[0,48],";margin-top:",[0,18],"}\n.",[1],"btn-recieve-new{font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,108],";line-height:",[0,108],";position:relative;text-align:center}\n",],undefined,{path:"./asyncPackages/standardLanding/bf27.wxss"});
}$gwx43_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_36 || [];
function gz$gwx43_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showDrop']],[[7],[3,'couponData']]],[[6],[[7],[3,'couponData']],[3,'length']]])
Z([3,'close'])
Z([1,true])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponData']],[3,'length']],[1,3]],[1,'top: 54%;'],[1,'']])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z([3,'\x27\x27'])
Z(z[0])
Z(z[5])
Z([3,'top_center'])
Z([3,'100'])
Z([3,'drop-content'])
Z([[7],[3,'dropCouponPic']])
Z([3,'bitc-image'])
Z(z[15])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'320rpx']]])
Z([3,'drop-item-container'])
Z([a,[3,'drop-item-list '],[[2,'?:'],[[2,'<='],[[6],[[7],[3,'couponData']],[3,'length']],[1,3]],[1,''],[1,'multi-item-list']]])
Z([[12],[[6],[[7],[3,'util']],[3,'formatLists']],[[5],[[7],[3,'couponData']]]])
Z([3,'couponId'])
Z([a,[3,'drop-item-margin '],[[2,'?:'],[[2,'<='],[[6],[[7],[3,'couponData']],[3,'length']],[1,3]],[1,''],[1,'multi-drop-item-margin']]])
Z([[10],[[7],[3,'item']]])
Z([3,'dropItem'])
Z([[7],[3,'btnAction']])
Z([3,'drop-use-button'])
Z([3,'drop-use-button-image'])
Z([3,'https://p0.meituan.net/groceryimages/0d942dfafd7fa53aefd1948756e2cea75816.png'])
Z([3,'left: 0;position: absolute;top: 0;z-index: -1;'])
Z([[9],[[8],'width',[1,'550rpx']],[[8],'height',[1,'97rpx']]])
Z([a,[[2,'||'],[[12],[[6],[[7],[3,'util']],[3,'getBtnText']],[[5],[[7],[3,'btnAction']]]],[[7],[3,'btnTxt']]]])
Z(z[1])
Z([3,'drop-close-button'])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_36=true;
var x=['./asyncPackages/standardLanding/c501.wxml','./173c.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_36_1()
var a28=e_[x[0]].i
_ai(a28,x[1],e_,x[0],1,38)
var t38=_v()
_(r,t38)
if(_oz(z,0,e,s,gg)){t38.wxVkey=1
var e48=_mz(z,'agde',['bindclose',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var b58=_n('view')
_rz(z,b58,'class',14,e,s,gg)
var o68=_v()
_(b58,o68)
if(_oz(z,15,e,s,gg)){o68.wxVkey=1
var x78=_mz(z,'aebi',['isBlockImg',-1,'class',16,'src',1,'webpConf',2],[],e,s,gg)
_(o68,x78)
}
var o88=_n('view')
_rz(z,o88,'class',19,e,s,gg)
var f98=_n('view')
_rz(z,f98,'class',20,e,s,gg)
var c08=_v()
_(f98,c08)
var hA9=function(cC9,oB9,oD9,gg){
var aF9=_n('view')
_rz(z,aF9,'class',23,cC9,oB9,gg)
var tG9=_v()
_(aF9,tG9)
var eH9=_oz(z,25,cC9,oB9,gg)
var bI9=_gd(x[0],eH9,e_,d_)
if(bI9){
var oJ9=_1z(z,24,cC9,oB9,gg) || {}
var cur_globalf=gg.f
tG9.wxXCkey=3
bI9(oJ9,oJ9,tG9,gg)
gg.f=cur_globalf
}
else _w(eH9,x[0],1,927)
_(oD9,aF9)
return oD9
}
c08.wxXCkey=2
_2z(z,21,hA9,e,s,gg,c08,'item','index','couponId')
_(o88,f98)
var xK9=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var oL9=_mz(z,'aebi',['isBlockImg',-1,'customClass',28,'src',1,'styleStr',2,'webpConf',3],[],e,s,gg)
_(xK9,oL9)
var fM9=_oz(z,32,e,s,gg)
_(xK9,fM9)
_(o88,xK9)
_(b58,o88)
var cN9=_mz(z,'image',['bindtap',33,'class',1,'src',2],[],e,s,gg)
_(b58,cN9)
o68.wxXCkey=1
o68.wxXCkey=3
_(e48,b58)
_(t38,e48)
}
t38.wxXCkey=1
t38.wxXCkey=3
a28.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c501.wxml'] = [$gwx43_XC_36, './asyncPackages/standardLanding/c501.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c501.wxml'] = $gwx43_XC_36( './asyncPackages/standardLanding/c501.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/c501.wxss'] = setCssToHead([".",[1],"drop-item{align-items:center;display:flex;position:relative;width:",[0,550],"}\n.",[1],"drop-item.",[1],"last-split{border-bottom-width:0}\n.",[1],"drop-item .",[1],"drop-item-content{box-sizing:border-box;display:flex;height:100%;justify-content:space-between;letter-spacing:0;width:",[0,550],"}\n.",[1],"drop-item .",[1],"drop-item-content .",[1],"drop-title{align-items:center;color:rgba(0,0,0,.9);display:flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,42],";letter-spacing:0;line-height:",[0,42],";margin:",[0,4]," 0 ",[0,6],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"drop-item .",[1],"drop-item-content .",[1],"drop-content-right{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;left:",[0,-5],";overflow:hidden;padding:",[0,24]," ",[0,24]," ",[0,24]," ",[0,5],";position:relative;text-align:left;width:",[0,355],"}\n.",[1],"drop-item .",[1],"drop-item-content .",[1],"text-describe{color:#f20000;font-size:",[0,22],";line-height:",[0,33],"}\n.",[1],"drop-item .",[1],"drop-item-content .",[1],"text-describe.",[1],"left{margin-top:",[0,-15],"}\n.",[1],"drop-item .",[1],"drop-item-content .",[1],"text-describe.",[1],"right{color:rgba(0,0,0,.35);font-size:",[0,24],"}\n.",[1],"drop-content-left{flex-direction:column;flex-grow:0;font-family:PingFangSC-Regular;max-width:",[0,160],";position:relative;width:",[0,160],"}\n.",[1],"brand-money,.",[1],"drop-content-left{align-items:center;display:flex;justify-content:center}\n.",[1],"brand-money{background-image:linear-gradient(135deg,#ffe733,#ffe033);border-radius:",[0,10]," 0 ",[0,10]," 0;color:rgba(0,0,0,.8);font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,34],";left:0;letter-spacing:0;position:absolute;top:0;width:",[0,104],"}\n.",[1],"drop-title-tag{align-items:center;border:",[0,1]," solid #f20000;border-radius:",[0,6],";color:#f20000;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,30],";justify-content:center;margin-right:",[0,10],";padding:0 ",[0,6],"}\n.",[1],"price-unit{color:#ff4136;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;vertical-align:initial}\n.",[1],"price-unit.",[1],"after{font-size:",[0,25],";line-height:",[0,54],";margin-left:",[0,2],"}\n.",[1],"text-reduce{color:#ff4136;display:inline-block;font-size:",[0,58],";font-weight:600;letter-spacing:",[0,-1],";vertical-align:initial}\n.",[1],"text-reduce.",[1],"char{font-size:",[0,40],";white-space:nowrap}\n.",[1],"drop-bg{height:100%;left:0;position:absolute;top:0;width:",[0,550],";z-index:-1}\n.",[1],"last-split{border:0!important;height:0}\n.",[1],"drop-content{-webkit-overflow-scrolling:touch;align-items:center;border-radius:",[0,16],";display:flex;flex-direction:column;overflow:visible;position:relative;width:",[0,600],"}\n.",[1],"drop-content .",[1],"bitc-image,.",[1],"drop-content .",[1],"drop-banner-pic{height:",[0,320],";width:",[0,600],"}\n.",[1],"drop-content .",[1],"drop-item-container{background:#f52f1d;border-radius:0 0 ",[0,24]," ",[0,24],";margin-top:-2px;width:100%;z-index:108}\n.",[1],"drop-content .",[1],"drop-use-button{color:#cb3000;font-family:PingFangSC-Semibold;font-size:",[0,38],";font-weight:600;height:",[0,96],";line-height:",[0,93],";margin:",[0,25]," auto;position:relative;text-align:center;width:",[0,550],"}\n.",[1],"drop-content .",[1],"drop-use-button-image{left:0;position:absolute;top:0;z-index:-1}\n.",[1],"drop-content .",[1],"drop-item-list{-webkit-overflow-scrolling:touch;align-items:center;display:flex;flex-direction:column;max-height:",[0,460],";overflow:scroll;padding-top:",[0,8],"}\n.",[1],"drop-content .",[1],"drop-item-list::-webkit-scrollbar{display:none}\n.",[1],"drop-content .",[1],"multi-item-list{display:block;padding-left:",[0,24],"}\n.",[1],"drop-content .",[1],"drop-item-margin{margin-bottom:",[0,10],"}\n.",[1],"drop-content .",[1],"multi-drop-item-margin{display:inline-block}\n.",[1],"drop-content .",[1],"drop-close-button{box-sizing:border-box;display:block;height:",[0,54],";position:absolute;right:0;top:",[0,-54],";width:",[0,54],"}\n",],undefined,{path:"./asyncPackages/standardLanding/c501.wxss"});
}$gwx43_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_37 || [];
function gz$gwx43_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z([3,'margin: 84rpx 0 40rpx 0;'])
Z([3,'https://p0.meituan.net/travelcube/1dbbefad37ed7717d1eb0d683bde4b872158307.png'])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'713rpx']]])
Z([3,'newPopClick'])
Z([3,'rewarn-sku-container'])
Z([3,'left: 30rpx;top: 200rpx;'])
Z([3,'sku'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([[12],[[6],[[7],[3,'styles']],[3,'getWrapStyle']],[[5],[[5],[[7],[3,'index']]],[[7],[3,'frontIndex']]]])
Z([3,'reward-pop-sku'])
Z([a,[3,'margin-right:'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[1,18],[1,0]],[3,'rpx;'],[[12],[[6],[[7],[3,'styles']],[3,'getSkuStyle']],[[5],[[5],[[5],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'ext']]],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'abResult']]]],[[7],[3,'index']]],[[7],[3,'frontIndex']]]]])
Z([3,'rewarn-sku-el'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'gifPicUrl']]],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'240rpx']],[[8],'height',[1,'240rpx']]])
Z([3,'rewarn-sku-el tag'])
Z([3,'https://p0.meituan.net/travelcube/a6b5c440a264da84a1e7a9b201515f1481580.png'])
Z([[9],[[8],'width',[1,'240rpx']],[[8],'height',[1,'48rpx']]])
Z([3,'rewarn-sku-el price'])
Z([3,'font-size: 30rpx;margin-right:6rpx;'])
Z([3,'¥'])
Z([3,'font-size: 36rpx;'])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]]]])
Z(z[9])
Z([3,'reward-pop-btn'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijiqianggou']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'120rpx']]])
Z([3,'rewarn-count'])
Z([a,[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'hour']],[3,':'],[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'minute']],[3,':'],[[6],[[12],[[6],[[7],[3,'dateUtil']],[3,'formatCountTime']],[[5],[[5],[[7],[3,'rewardNowTime']]],[[6],[[7],[3,'popData']],[3,'endTime']]]],[3,'second']],[3,'后失效']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_37=true;
var x=['./asyncPackages/standardLanding/c670.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_37_1()
var oP9=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var cQ9=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oR9=_mz(z,'aebi',['src',7,'webpConf',1],[],e,s,gg)
_(cQ9,oR9)
var lS9=_mz(z,'view',['bindtap',9,'class',1,'style',2],[],e,s,gg)
var aT9=_v()
_(lS9,aT9)
var tU9=function(bW9,eV9,oX9,gg){
var oZ9=_n('view')
_rz(z,oZ9,'style',15,bW9,eV9,gg)
var f19=_mz(z,'view',['class',16,'style',1],[],bW9,eV9,gg)
var c29=_mz(z,'aebi',['class',18,'src',1,'webpConf',2],[],bW9,eV9,gg)
_(f19,c29)
var h39=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],bW9,eV9,gg)
_(f19,h39)
var o49=_n('view')
_rz(z,o49,'class',24,bW9,eV9,gg)
var c59=_n('text')
_rz(z,c59,'style',25,bW9,eV9,gg)
var o69=_oz(z,26,bW9,eV9,gg)
_(c59,o69)
_(o49,c59)
var l79=_n('text')
_rz(z,l79,'style',27,bW9,eV9,gg)
var a89=_oz(z,28,bW9,eV9,gg)
_(l79,a89)
_(o49,l79)
_(f19,o49)
_(oZ9,f19)
_(oX9,oZ9)
return oX9
}
aT9.wxXCkey=4
_2z(z,13,tU9,e,s,gg,aT9,'sku','index','skuId')
_(cQ9,lS9)
var t99=_n('view')
_rz(z,t99,'bindtap',29,e,s,gg)
var e09=_mz(z,'aebi',['class',30,'src',1,'webpConf',2],[],e,s,gg)
_(t99,e09)
_(cQ9,t99)
var bA0=_n('view')
_rz(z,bA0,'class',33,e,s,gg)
var oB0=_oz(z,34,e,s,gg)
_(bA0,oB0)
_(cQ9,bA0)
_(oP9,cQ9)
_(r,oP9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c670.wxml'] = [$gwx43_XC_37, './asyncPackages/standardLanding/c670.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c670.wxml'] = $gwx43_XC_37( './asyncPackages/standardLanding/c670.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/c670.wxss'] = setCssToHead([".",[1],"reward-pop{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;padding:",[0,28]," 0 ",[0,30],";position:relative}\n.",[1],"base-pop{font-size:0;padding:0;position:relative}\n.",[1],"time-count-container{height:",[0,62],";position:relative;width:",[0,62],"}\n.",[1],"time-count-text{bottom:0;color:#ff1b24;left:0;line-height:",[0,62],";position:absolute;right:0;top:0}\n.",[1],"time-count-divider,.",[1],"time-count-text{font-size:",[0,32],";font-weight:700;text-align:center}\n.",[1],"time-count-divider{color:#fff;line-height:",[0,45],";width:",[0,21],"}\n.",[1],"reward-pop-btn{bottom:",[0,66],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"reward-pop-sku{background:#fff;border:",[0,1]," solid #ffd1a6;border-radius:",[0,12],";box-sizing:border-box;display:inline-block;height:",[0,240],";margin-bottom:",[0,18],";overflow:hidden;position:relative;width:",[0,240],"}\n.",[1],"rewarn-sku-container{height:",[0,500],";left:",[0,51],";position:absolute;top:",[0,150],";width:",[0,500],"}\n.",[1],"rewarn-sku-el{bottom:0;left:0;position:absolute}\n.",[1],"rewarn-sku-el.",[1],"tag{z-index:2}\n.",[1],"rewarn-sku-el.",[1],"price{align-items:center;font-family:MTfin-number;height:",[0,48],";width:",[0,120],";z-index:3}\n.",[1],"rewarn-count,.",[1],"rewarn-sku-el.",[1],"price{color:#fff;display:flex;justify-content:center}\n.",[1],"rewarn-count{bottom:",[0,29],";font-size:",[0,26],";font-weight:400;position:absolute;width:100%}\n",],undefined,{path:"./asyncPackages/standardLanding/c670.wxss"});
}$gwx43_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_38 || [];
function gz$gwx43_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'margin-top:60rpx;'])
Z([3,'bg-image'])
Z(z[2])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'750rpx']]])
Z([3,'pop-content'])
Z([3,'pop-sku-list'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'pop-sku'])
Z([3,'sku-image'])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPic']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]])
Z([3,'sku-promotion'])
Z([a,[3,'background: '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]],[1,'linear-gradient(-134deg,#ff6a00,#f20000)'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']]])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[33])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([3,'orgPromotionPrice'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]]])
Z([3,'sku-name'])
Z([a,[[6],[[7],[3,'item']],[3,'skuName']]])
Z([3,'sku-price'])
Z([3,'sku-price-unit'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([3,'￥'])
Z([3,''])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPrice']],[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]]]]])
Z([3,'activeClick'])
Z([3,'pop-btn'])
Z([3,'pop-btn-share'])
Z([3,'shareSkuPop'])
Z([3,'share'])
Z([3,'立即分享，快速赚钱'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_38=true;
var x=['./asyncPackages/standardLanding/c82d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_38_1()
var oD0=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var fE0=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var cF0=_mz(z,'aebi',['class',16,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(fE0,cF0)
var hG0=_n('view')
_rz(z,hG0,'class',20,e,s,gg)
var oH0=_n('view')
_rz(z,oH0,'class',21,e,s,gg)
var cI0=_v()
_(oH0,cI0)
var oJ0=function(aL0,lK0,tM0,gg){
var bO0=_v()
_(tM0,bO0)
if(_oz(z,24,aL0,lK0,gg)){bO0.wxVkey=1
var oP0=_n('view')
_rz(z,oP0,'class',25,aL0,lK0,gg)
var oR0=_mz(z,'aebi',['class',26,'isBlockImg',1,'src',2,'webpConf',3],[],aL0,lK0,gg)
_(oP0,oR0)
var xQ0=_v()
_(oP0,xQ0)
if(_oz(z,30,aL0,lK0,gg)){xQ0.wxVkey=1
var fS0=_mz(z,'view',['class',31,'style',1],[],aL0,lK0,gg)
var cT0=_v()
_(fS0,cT0)
if(_oz(z,33,aL0,lK0,gg)){cT0.wxVkey=1
var hU0=_mz(z,'aebi',['class',34,'isBlockImg',1,'src',2,'webpConf',3],[],aL0,lK0,gg)
_(cT0,hU0)
}
var oV0=_mz(z,'text',['class',38,'decode',1,'selectable',2,'space',3],[],aL0,lK0,gg)
var cW0=_oz(z,42,aL0,lK0,gg)
_(oV0,cW0)
_(fS0,oV0)
cT0.wxXCkey=1
cT0.wxXCkey=3
_(xQ0,fS0)
}
var oX0=_n('view')
_rz(z,oX0,'class',43,aL0,lK0,gg)
var lY0=_oz(z,44,aL0,lK0,gg)
_(oX0,lY0)
_(oP0,oX0)
var aZ0=_n('view')
_rz(z,aZ0,'class',45,aL0,lK0,gg)
var t10=_mz(z,'text',['class',46,'decode',1,'selectable',2,'space',3],[],aL0,lK0,gg)
var e20=_oz(z,50,aL0,lK0,gg)
_(t10,e20)
_(aZ0,t10)
var b30=_mz(z,'text',['class',51,'decode',1,'selectable',2,'space',3],[],aL0,lK0,gg)
var o40=_oz(z,55,aL0,lK0,gg)
_(b30,o40)
_(aZ0,b30)
_(oP0,aZ0)
xQ0.wxXCkey=1
xQ0.wxXCkey=3
_(bO0,oP0)
}
bO0.wxXCkey=1
bO0.wxXCkey=3
return tM0
}
cI0.wxXCkey=4
_2z(z,22,oJ0,e,s,gg,cI0,'item','index','skuId')
_(hG0,oH0)
_(fE0,hG0)
var x50=_mz(z,'view',['bindtap',56,'class',1],[],e,s,gg)
var o60=_mz(z,'button',['class',58,'id',1,'openType',2],[],e,s,gg)
var f70=_oz(z,61,e,s,gg)
_(o60,f70)
_(x50,o60)
_(fE0,x50)
_(oD0,fE0)
_(r,oD0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c82d.wxml'] = [$gwx43_XC_38, './asyncPackages/standardLanding/c82d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c82d.wxml'] = $gwx43_XC_38( './asyncPackages/standardLanding/c82d.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/c82d.wxss'] = setCssToHead([".",[1],"base-pop{height:",[0,750],";position:relative;width:",[0,606],";z-index:108}\n.",[1],"bg-image{height:",[0,803],";left:0;position:absolute;top:0;width:",[0,606],"}\n.",[1],"gif-close-container{padding:",[0,5],";position:absolute;right:",[0,12],";top:",[0,-67],"}\n.",[1],"gif-close-button{box-sizing:border-box;display:block;height:",[0,30],";position:relative;width:",[0,30],"}\n.",[1],"pop-btn{bottom:0;height:",[0,156],";left:0;position:absolute;width:",[0,606],"}\n.",[1],"pop-btn-text{color:#8d0808;font-size:",[0,36],";font-weight:700;line-height:",[0,156],";text-align:center;z-index:2}\n.",[1],"pop-btn-text,.",[1],"pop-content{position:relative;width:",[0,606],"}\n.",[1],"pop-content{flex-direction:column;height:",[0,367],";left:0;top:",[0,220],"}\n.",[1],"pop-content,.",[1],"pop-sku-list{align-items:center;display:flex;justify-content:center}\n.",[1],"pop-sku-list{height:",[0,239],";padding-top:",[0,33],";width:",[0,606],"}\n.",[1],"pop-sku{margin:0 ",[0,6],";position:relative}\n.",[1],"pop-sku,.",[1],"sku-image{display:block;width:",[0,160],"}\n.",[1],"sku-image{border-radius:",[0,6],";height:",[0,160],";overflow:hidden}\n.",[1],"sku-promotion{align-items:center;border-radius:0 0 ",[0,6]," ",[0,6],";display:flex;height:",[0,32],";justify-content:center;position:absolute;top:",[0,130],";width:",[0,160],"}\n.",[1],"sku-image-icon{display:inline-block;margin-right:",[0,5],"}\n.",[1],"orgPromotionPrice{color:#fff;font-size:",[0,22],";line-height:",[0,32],";text-align:center}\n.",[1],"sku-name{color:#121924;font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin-top:",[0,9],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"sku-name,.",[1],"sku-price{text-align:center;width:",[0,160],"}\n.",[1],"sku-price{color:#f20000;font-size:",[0,34],";font-weight:700;height:",[0,48],";line-height:",[0,48],"}\n.",[1],"sku-price-unit{color:#f20000;font-size:",[0,22],";line-height:",[0,32],"}\n.",[1],"pop-btn-share{background:transparent;color:#fff;font-size:",[0,36],";font-weight:700;line-height:",[0,110],";position:relative;text-align:center;width:",[0,606],";z-index:2}\n.",[1],"pop-btn-share:after{background:transparent;border:none}\n",],undefined,{path:"./asyncPackages/standardLanding/c82d.wxss"});
}$gwx43_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_39 || [];
function gz$gwx43_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'isRookieBack']],[1,'activeClick'],[1,'']])
Z([a,[3,'base-pop '],[[6],[[7],[3,'popData']],[3,'activityName']]])
Z([3,'margin:-10rpx 0 -10rpx 0'])
Z([3,'bg-image'])
Z(z[2])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'backgroundImage']]])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'803rpx']]])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([1,'transparent'])
Z([3,'onCouponCountDown'])
Z([3,'count-down'])
Z(z[21])
Z(z[5])
Z([3,'new-custom'])
Z([1,'#F20000'])
Z([3,'pop-subWrap'])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'subTitle']],[[6],[[7],[3,'popData']],[3,'isRookieBack']]])
Z([3,'pop-subLine'])
Z([3,'zz1'])
Z([a,[[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,0]]])
Z([[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,1]])
Z(z[22])
Z([3,'cd-wrap'])
Z([3,'cd-dot'])
Z([3,'cd-num'])
Z([3,'cd-outter'])
Z(z[34])
Z(z[5])
Z(z[27])
Z([3,'zz3'])
Z([a,[[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,2]]])
Z([3,'pop-content'])
Z([3,'pop-sku-list'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'activeClick'])
Z([3,'pop-sku'])
Z([[7],[3,'index']])
Z(z[2])
Z([3,'sku-image'])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPic']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]])
Z([3,'border-radius: 10rpx'])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[6],[[7],[3,'item']],[3,'skuProfitTag']])
Z([3,'sku-promotion'])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[61])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']])
Z([3,'orgPromotionPrice ellipsis'])
Z([a,[[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]]])
Z([3,'sku-name ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'skuName']]])
Z([3,'sku-price'])
Z([3,'sku-price-unit'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([3,'￥'])
Z([3,''])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[12],[[6],[[7],[3,'tools']],[3,'slice']],[[5],[[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPrice']],[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]]]]])
Z([3,'pop-user-info'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'extText']]],[[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']]])
Z([3,'pop-user-head'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z(z[49])
Z([3,'pop-user-head-image'])
Z(z[2])
Z([[7],[3,'item']])
Z([a,[3,'z-index:'],[[2,'-'],[1,5],[[7],[3,'index']]]])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'isRookieBack']],[[7],[3,'img38']],[[7],[3,'img45']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'ext']]],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']]])
Z([3,'pop-user-num'])
Z([3,'附近'])
Z([3,'num'])
Z(z[5])
Z(z[5])
Z(z[5])
Z([a,[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'ext']]],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']]]])
Z([3,'人正在抢购'])
Z(z[50])
Z([3,'pop-btn'])
Z([[6],[[7],[3,'popData']],[3,'isRookieBack']])
Z([3,'rookie-btn-wrap'])
Z([3,'立即抢购'])
Z([3,'pop-btn-image'])
Z(z[2])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'seckill']],[1,'https://p0.meituan.net/scarlett/3774064b19a0afef0f467802a0d4a20f25787.png'],[1,'https://img.meituan.net/groceryapi/185eab25ce981345755d558183dbe2563453.png']])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'156rpx']]])
Z([[6],[[7],[3,'popData']],[3,'isShare']])
Z([3,'pop-btn-share'])
Z([3,'vMarket'])
Z([3,'share'])
Z([a,[[6],[[7],[3,'popData']],[3,'btnText']]])
Z([[2,'!'],[[6],[[7],[3,'popData']],[3,'isShare']]])
Z([3,'pop-btn-text'])
Z([a,[[2,'||'],[[6],[[7],[3,'popData']],[3,'btnText']],[1,'立即抢购']]])
Z(z[50])
Z([3,'pop-btn-gif'])
Z(z[2])
Z([3,'https://img.meituan.net/groceryapi/e1882d11df9845a6af1c2e7b884b2cd690949.gif'])
Z([[9],[[8],'width',[1,'174rpx']],[[8],'height',[1,'174rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_39=true;
var x=['./asyncPackages/standardLanding/c89f.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_39_1()
var h90=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var o00=_mz(z,'view',['bind:tap',14,'class',1,'style',2],[],e,s,gg)
var oBAB=_mz(z,'aebi',['class',17,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(o00,oBAB)
var cAAB=_v()
_(o00,cAAB)
if(_oz(z,21,e,s,gg)){cAAB.wxVkey=1
var lCAB=_mz(z,'ejff',['backGroudColor',22,'bind:countEnd',1,'class',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(cAAB,lCAB)
}
var aDAB=_mz(z,'view',['class',29,'wxif',1],[],e,s,gg)
var tEAB=_n('view')
_rz(z,tEAB,'class',31,e,s,gg)
var bGAB=_n('view')
_rz(z,bGAB,'class',32,e,s,gg)
var oHAB=_oz(z,33,e,s,gg)
_(bGAB,oHAB)
_(tEAB,bGAB)
var eFAB=_v()
_(tEAB,eFAB)
if(_oz(z,34,e,s,gg)){eFAB.wxVkey=1
var xIAB=_mz(z,'ejff',['backGroudColor',35,'class',1,'customerClassDot',2,'customerClassNum',3,'customerClassWrap',4,'endTime',5,'isUseEndSeconds',6,'scene',7],[],e,s,gg)
_(eFAB,xIAB)
}
var oJAB=_n('view')
_rz(z,oJAB,'class',43,e,s,gg)
var fKAB=_oz(z,44,e,s,gg)
_(oJAB,fKAB)
_(tEAB,oJAB)
eFAB.wxXCkey=1
eFAB.wxXCkey=3
_(aDAB,tEAB)
_(o00,aDAB)
var cLAB=_n('view')
_rz(z,cLAB,'class',45,e,s,gg)
var hMAB=_n('view')
_rz(z,hMAB,'class',46,e,s,gg)
var oNAB=_v()
_(hMAB,oNAB)
var cOAB=function(lQAB,oPAB,aRAB,gg){
var eTAB=_v()
_(aRAB,eTAB)
if(_oz(z,49,lQAB,oPAB,gg)){eTAB.wxVkey=1
var bUAB=_mz(z,'view',['catch:tap',50,'class',1,'data-index',2,'data-sku',3],[],lQAB,oPAB,gg)
var xWAB=_mz(z,'aebi',['class',54,'isBlockImg',1,'src',2,'styleStr',3,'webpConf',4],[],lQAB,oPAB,gg)
_(bUAB,xWAB)
var oVAB=_v()
_(bUAB,oVAB)
if(_oz(z,59,lQAB,oPAB,gg)){oVAB.wxVkey=1
var oXAB=_n('view')
_rz(z,oXAB,'class',60,lQAB,oPAB,gg)
var fYAB=_v()
_(oXAB,fYAB)
if(_oz(z,61,lQAB,oPAB,gg)){fYAB.wxVkey=1
var h1AB=_mz(z,'aebi',['class',62,'isBlockImg',1,'src',2,'webpConf',3],[],lQAB,oPAB,gg)
_(fYAB,h1AB)
}
var cZAB=_v()
_(oXAB,cZAB)
if(_oz(z,66,lQAB,oPAB,gg)){cZAB.wxVkey=1
var o2AB=_n('view')
_rz(z,o2AB,'class',67,lQAB,oPAB,gg)
var c3AB=_oz(z,68,lQAB,oPAB,gg)
_(o2AB,c3AB)
_(cZAB,o2AB)
}
fYAB.wxXCkey=1
fYAB.wxXCkey=3
cZAB.wxXCkey=1
_(oVAB,oXAB)
}
var o4AB=_n('view')
_rz(z,o4AB,'class',69,lQAB,oPAB,gg)
var l5AB=_oz(z,70,lQAB,oPAB,gg)
_(o4AB,l5AB)
_(bUAB,o4AB)
var a6AB=_n('view')
_rz(z,a6AB,'class',71,lQAB,oPAB,gg)
var t7AB=_mz(z,'text',['class',72,'decode',1,'selectable',2,'space',3],[],lQAB,oPAB,gg)
var e8AB=_oz(z,76,lQAB,oPAB,gg)
_(t7AB,e8AB)
_(a6AB,t7AB)
var b9AB=_mz(z,'text',['class',77,'decode',1,'selectable',2,'space',3],[],lQAB,oPAB,gg)
var o0AB=_oz(z,81,lQAB,oPAB,gg)
_(b9AB,o0AB)
_(a6AB,b9AB)
_(bUAB,a6AB)
oVAB.wxXCkey=1
oVAB.wxXCkey=3
_(eTAB,bUAB)
}
eTAB.wxXCkey=1
eTAB.wxXCkey=3
return aRAB
}
oNAB.wxXCkey=4
_2z(z,47,cOAB,e,s,gg,oNAB,'item','index','skuId')
_(cLAB,hMAB)
var xABB=_n('view')
_rz(z,xABB,'class',82,e,s,gg)
var oBBB=_v()
_(xABB,oBBB)
if(_oz(z,83,e,s,gg)){oBBB.wxVkey=1
var cDBB=_n('view')
_rz(z,cDBB,'class',84,e,s,gg)
var hEBB=_v()
_(cDBB,hEBB)
var oFBB=function(oHBB,cGBB,lIBB,gg){
var tKBB=_v()
_(lIBB,tKBB)
if(_oz(z,86,oHBB,cGBB,gg)){tKBB.wxVkey=1
var eLBB=_mz(z,'aebi',['class',87,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],oHBB,cGBB,gg)
_(tKBB,eLBB)
}
tKBB.wxXCkey=1
tKBB.wxXCkey=3
return lIBB
}
hEBB.wxXCkey=4
_2z(z,85,oFBB,e,s,gg,hEBB,'item','index','')
_(oBBB,cDBB)
}
var fCBB=_v()
_(xABB,fCBB)
if(_oz(z,92,e,s,gg)){fCBB.wxVkey=1
var bMBB=_n('view')
_rz(z,bMBB,'class',93,e,s,gg)
var oNBB=_oz(z,94,e,s,gg)
_(bMBB,oNBB)
var xOBB=_mz(z,'text',['class',95,'decode',1,'selectable',2,'space',3],[],e,s,gg)
var oPBB=_oz(z,99,e,s,gg)
_(xOBB,oPBB)
_(bMBB,xOBB)
var fQBB=_oz(z,100,e,s,gg)
_(bMBB,fQBB)
_(fCBB,bMBB)
}
oBBB.wxXCkey=1
oBBB.wxXCkey=3
fCBB.wxXCkey=1
_(cLAB,xABB)
_(o00,cLAB)
var cRBB=_mz(z,'view',['catch:tap',101,'class',1],[],e,s,gg)
var hSBB=_v()
_(cRBB,hSBB)
if(_oz(z,103,e,s,gg)){hSBB.wxVkey=1
var oTBB=_n('view')
_rz(z,oTBB,'class',104,e,s,gg)
var cUBB=_oz(z,105,e,s,gg)
_(oTBB,cUBB)
_(hSBB,oTBB)
}
else{hSBB.wxVkey=2
var aXBB=_mz(z,'aebi',['class',106,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hSBB,aXBB)
var oVBB=_v()
_(hSBB,oVBB)
if(_oz(z,110,e,s,gg)){oVBB.wxVkey=1
var tYBB=_mz(z,'button',['class',111,'id',1,'openType',2],[],e,s,gg)
var eZBB=_oz(z,114,e,s,gg)
_(tYBB,eZBB)
_(oVBB,tYBB)
}
var lWBB=_v()
_(hSBB,lWBB)
if(_oz(z,115,e,s,gg)){lWBB.wxVkey=1
var b1BB=_n('view')
_rz(z,b1BB,'class',116,e,s,gg)
var o2BB=_oz(z,117,e,s,gg)
_(b1BB,o2BB)
_(lWBB,b1BB)
}
var x3BB=_mz(z,'aebi',['catch:tap',118,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(hSBB,x3BB)
oVBB.wxXCkey=1
lWBB.wxXCkey=1
}
hSBB.wxXCkey=1
hSBB.wxXCkey=3
_(o00,cRBB)
cAAB.wxXCkey=1
cAAB.wxXCkey=3
_(h90,o00)
_(r,h90)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c89f.wxml'] = [$gwx43_XC_39, './asyncPackages/standardLanding/c89f.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c89f.wxml'] = $gwx43_XC_39( './asyncPackages/standardLanding/c89f.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/c89f.wxss'] = setCssToHead([".",[1],"base-pop{position:relative;z-index:108}\n.",[1],"base-pop,.",[1],"bg-image{height:",[0,803],";width:",[0,606],"}\n.",[1],"bg-image{left:0;position:absolute;top:0}\n.",[1],"gif-close-container{height:",[0,54],";position:absolute;right:",[0,0],";top:",[0,-27],";width:",[0,54],";z-index:99}\n.",[1],"gif-close-button{box-sizing:border-box;display:block;height:",[0,48],";position:relative;width:",[0,48],"}\n.",[1],"pop-btn{bottom:0}\n.",[1],"pop-btn,.",[1],"pop-btn-image{height:",[0,156],";left:0;position:absolute;width:",[0,606],"}\n.",[1],"pop-btn-image{top:0;z-index:1}\n.",[1],"pop-btn-text{color:#8d0808;font-size:",[0,36],";font-weight:700;line-height:",[0,156],";position:relative;text-align:center;width:",[0,606],";z-index:2}\n.",[1],"pop-btn-gif{height:",[0,174],";position:absolute;right:",[0,28],";top:",[0,29],";width:",[0,174],";z-index:1}\n.",[1],"pop-content{flex-direction:column;height:",[0,367],";left:0;position:relative;top:",[0,280],"}\n.",[1],"pop-content,.",[1],"pop-user-info{align-items:center;display:flex;justify-content:center;width:",[0,606],"}\n.",[1],"pop-user-info{height:",[0,90],";margin-bottom:",[0,5],"}\n.",[1],"pop-user-head{align-items:center;display:flex;justify-content:center;margin-right:",[0,20],"}\n.",[1],"pop-user-head-image{border:",[0,2]," solid #fff;border-radius:50%;height:",[0,45],";margin-right:",[0,-9],";overflow:hidden;width:",[0,45],"}\n.",[1],"pop-user-num{color:#000;font-size:",[0,24],";line-height:",[0,24],"}\n.",[1],"pop-user-num .",[1],"num{color:#f20000}\n.",[1],"pop-sku-list{align-items:center;display:flex;height:",[0,239],";justify-content:center;padding-top:",[0,33],";width:",[0,606],"}\n.",[1],"pop-sku{margin:0 ",[0,6],";position:relative}\n.",[1],"pop-sku,.",[1],"sku-image{display:block;width:",[0,160],"}\n.",[1],"sku-image{border-radius:",[0,6],";height:",[0,160],";overflow:hidden}\n.",[1],"sku-promotion{align-items:center;background-image:linear-gradient(-134deg,#ff6a00,#f20000);border-radius:0 0 ",[0,10]," ",[0,10],";display:flex;height:",[0,32],";justify-content:center;position:absolute;top:",[0,130],";width:",[0,160],"}\n.",[1],"sku-image-icon{display:inline-block;margin-right:",[0,5],"}\n.",[1],"orgPromotionPrice{color:#fff;font-size:",[0,22],";line-height:",[0,32],";text-align:center}\n.",[1],"sku-name{color:#121924;font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";margin-top:",[0,9],"}\n.",[1],"sku-name,.",[1],"sku-price{text-align:center;width:",[0,160],"}\n.",[1],"sku-price{color:#f20000;font-size:",[0,34],";font-weight:700;height:",[0,48],";line-height:",[0,48],"}\n.",[1],"sku-price-unit{color:#f20000;font-size:",[0,22],";line-height:",[0,32],"}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"pop-btn-share{background:transparent;color:#8d0808;font-size:",[0,36],";font-weight:700;line-height:",[0,156],";position:relative;text-align:center;width:",[0,606],";z-index:2}\n.",[1],"pop-btn-share:after{background:transparent;border:none}\n.",[1],"count-down{display:none;position:absolute}\n.",[1],"seckill .",[1],"count-down{display:flex;justify-content:center;top:",[0,260],";width:100%}\n.",[1],"seckill .",[1],"pop-user-info{margin-top:",[0,50],"}\n.",[1],"seckill .",[1],"pop-user-num{color:#fff}\n.",[1],"seckill .",[1],"pop-user-num .",[1],"num{color:#ffd932}\n.",[1],"seckill .",[1],"pop-content{top:",[0,313],"}\n.",[1],"seckill .",[1],"pop-sku-list{padding-top:0}\n.",[1],"rookieBack .",[1],"bg-image{height:",[0,824],";left:0;position:absolute;top:0;width:",[0,622],"}\n.",[1],"rookieBack .",[1],"pop-content{align-items:flex-start;top:",[0,245],"}\n.",[1],"rookieBack .",[1],"pop-sku-list{padding-top:0}\n.",[1],"rookieBack .",[1],"pop-subWrap{align-items:center;color:#8c2800;display:flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,42],";position:relative;top:",[0,238],"}\n.",[1],"rookieBack .",[1],"gif-close-container{height:",[0,54],";position:absolute;right:",[0,12],";top:",[0,-40],";width:",[0,54],";z-index:5}\n.",[1],"rookieBack .",[1],"pop-subLine{align-items:center;display:flex;flex-wrap:nowrap;max-width:",[0,510],";overflow:hidden}\n.",[1],"rookieBack .",[1],"pop-user-head-image{height:",[0,38],";width:",[0,38],"}\n.",[1],"rookieBack .",[1],"pop-user-info{bottom:",[0,-44],";position:relative}\n.",[1],"rookieBack .",[1],"cd-wrap{border:",[0,2]," solid rgba(140,40,0,.12);border-radius:",[0,6],";box-sizing:border-box;height:",[0,34],";margin-left:",[0,12],";margin-right:",[0,10],";padding:0 ",[0,4],"}\n.",[1],"rookieBack .",[1],"cd-num{color:#8c2800;line-height:",[0,30],";min-width:",[0,32],"}\n.",[1],"rookieBack .",[1],"cd-dot{color:#d9900a;height:",[0,24],";line-height:",[0,20],"}\n.",[1],"rookieBack .",[1],"cd-dot,.",[1],"rookieBack .",[1],"cd-num{font-size:",[0,26],"}\n.",[1],"rookieBack .",[1],"cd-outter{align-items:center;display:flex}\n.",[1],"rookieBack .",[1],"pop-btn,.",[1],"rookieBack .",[1],"rookie-btn-wrap{align-items:center;display:flex;justify-content:center}\n.",[1],"rookieBack .",[1],"rookie-btn-wrap{background-image:linear-gradient(0deg,red,#ff5e00);border-radius:",[0,48],";box-shadow:0 ",[0,9]," ",[0,20]," ",[0,-5]," rgba(255,53,0,.36);color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,90],";letter-spacing:0;line-height:",[0,50],";text-align:center;width:",[0,534],"}\n.",[1],"rookieBack .",[1],"pop-user-num{color:#8c2800;font-size:",[0,26],"}\n.",[1],"zz1,.",[1],"zz3{flex:none;white-space:nowrap}\n",],undefined,{path:"./asyncPackages/standardLanding/c89f.wxss"});
}$gwx43_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_40 || [];
function gz$gwx43_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item-container'])
Z([[7],[3,'couponStyle']])
Z([3,'semi-circle semi-circle-top'])
Z([[2,'!'],[[7],[3,'showDetails']]])
Z([3,'semi-circle semi-circle-bottom'])
Z([[6],[[7],[3,'current']],[3,'fresh']])
Z([3,'coupon-right-top-tag'])
Z([3,'https://p1.meituan.net/travelcube/5f6e30c9e6fd9dc981633f2a5ab741809834.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z([3,'coupon-body'])
Z([3,'coupon-left'])
Z([a,[3,'coupon-title g-font-bold '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[1,'coupon-title-gray'],[1,'']]])
Z([a,[[6],[[7],[3,'current']],[3,'simpleTitle']]])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[[6],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[3,'length']]])
Z([3,'goods-body'])
Z([3,'goodsIndex'])
Z([3,'goodsItem'])
Z([[6],[[7],[3,'current']],[3,'couponGoodInfoList']])
Z(z[15])
Z([[2,'<='],[[7],[3,'goodsIndex']],[1,2]])
Z([3,'goods-item'])
Z([3,'clickGoods'])
Z([[6],[[7],[3,'goodsItem']],[3,'skuId']])
Z([3,'margin-right: 12rpx; border-radius: 12rpx;'])
Z([[6],[[7],[3,'goodsItem']],[3,'image']])
Z([[9],[[8],'width',[1,'150rpx']],[[8],'height',[1,'150rpx']]])
Z([3,'goods-price'])
Z([3,'margin-right: 2rpx; font-size: 26rpx;'])
Z([3,'¥'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'getGoodsAmount']],[[5],[[6],[[7],[3,'goodsItem']],[3,'amount']]]]])
Z([3,'coupon-line'])
Z([3,'showCouponDetail'])
Z([3,'coupon-details-des coupon-text-common g-font-normal g-text-5'])
Z([[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']])
Z(z[33])
Z([3,'coupon-details-des-text'])
Z([a,[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]])
Z([3,'详细说明'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[[2,'<='],[[6],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[3,'length']],[[7],[3,'ruleOrderItemDetailNums']]]]])
Z([a,[3,'margin-left: 8rpx; '],[[2,'?:'],[[7],[3,'showDetails']],[1,'transform: rotate(0deg);'],[1,'transform: rotate(180deg);']]])
Z([3,'https://p0.meituan.net/mpe/9b278258381186522d8994e2daaa0b0c534.png'])
Z([[9],[[8],'width',[1,'16rpx']],[[8],'height',[1,'16rpx']]])
Z([3,'coupon-right'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'platformType']],[1,2]],[[2,'==='],[[6],[[7],[3,'current']],[3,'platformType']],[1,'MERCHANT']]])
Z([3,'coupon-tag'])
Z([3,'https://p0.meituan.net/travelcube/d1603a95d548b14296ef564912db59e48751.png'])
Z([[9],[[8],'width',[1,'108rpx']],[[8],'height',[1,'36rpx']]])
Z([[6],[[7],[3,'current']],[3,'tagContent']])
Z(z[44])
Z(z[47])
Z([[9],[[8],'width',[1,'104rpx']],[[8],'height',[1,'30rpx']]])
Z([[6],[[7],[3,'current']],[3,'alienationCoupon']])
Z(z[44])
Z([3,'https://p0.meituan.net/travelcube/04cde4eba7ccf87eeb2c078f90ee7e4f7031.png'])
Z([[9],[[8],'width',[1,'104rpx']],[[8],'height',[1,'30rpx']]])
Z([3,'amount-body'])
Z([a,[3,'amount-info '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[1,'gray-color'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'AMOUNT']]])
Z([3,'margin-right: 4rpx'])
Z(z[28])
Z([3,'price-int'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'getCouponPriceStyle']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]],[3,';']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'getIntSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]])
Z([3,'margin-left: 2rpx; font-size: 38rpx;'])
Z([a,[3,'.'],[[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'DISCOUNT']]])
Z(z[64])
Z([3,'折'])
Z([[6],[[7],[3,'current']],[3,'priceLimit']])
Z([a,[3,'amount-limit g-text-4 g-font-bold '],z[56][2]])
Z([a,[[6],[[7],[3,'current']],[3,'priceLimit']]])
Z([3,'coupon-btn-container'])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'btnLabel']],[[2,'||'],[[7],[3,'isUseValid']],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]]])
Z([3,'onButtonTap'])
Z([a,[3,'coupon-btn g-text-4 g-font-bold '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'REC_COUPON']]]],[1,'btn-to-receive'],[1,'']]])
Z([a,[[6],[[7],[3,'current']],[3,'btnLabel']]])
Z([[6],[[7],[3,'current']],[3,'gatherTip']])
Z([a,[3,'coupon-gather-tip g-font-normal g-text-5 '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'current']],[3,'validType']],[1,1]],[1,'coupon-gather-tip-common'],[1,'coupon-validity-red']]])
Z([a,[[6],[[7],[3,'current']],[3,'gatherTip']]])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'VALID_NOUSE']]]]])
Z([3,'coupon-received-img'])
Z([3,'https://img.meituan.net/groceryapi/cc1f685d1da18764b7058f1e989683e18810.png'])
Z([[9],[[8],'width',[1,'81rpx']],[[8],'height',[1,'66rpx']]])
Z([[2,'&&'],[[7],[3,'showDetails']],[[2,'||'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]]])
Z([3,'coupon-text-common g-font-normal coupon-details g-text-5'])
Z(z[33])
Z([a,z[36][1]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]],[[6],[[7],[3,'current']],[3,'limit']]])
Z([3,'coupon-noway-reason-ab g-text-5 g-font-normal'])
Z([a,[3,'不可用原因：'],[[6],[[7],[3,'current']],[3,'limit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_40=true;
var x=['./asyncPackages/standardLanding/d018.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_40_1()
var f5BB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o0BB=_n('view')
_rz(z,o0BB,'class',2,e,s,gg)
_(f5BB,o0BB)
var c6BB=_v()
_(f5BB,c6BB)
if(_oz(z,3,e,s,gg)){c6BB.wxVkey=1
var lACB=_n('view')
_rz(z,lACB,'class',4,e,s,gg)
_(c6BB,lACB)
}
var h7BB=_v()
_(f5BB,h7BB)
if(_oz(z,5,e,s,gg)){h7BB.wxVkey=1
var aBCB=_mz(z,'aebi',['class',6,'src',1,'webpConf',2],[],e,s,gg)
_(h7BB,aBCB)
}
var tCCB=_n('view')
_rz(z,tCCB,'class',9,e,s,gg)
var eDCB=_n('view')
_rz(z,eDCB,'class',10,e,s,gg)
var oFCB=_n('view')
_rz(z,oFCB,'class',11,e,s,gg)
var xGCB=_oz(z,12,e,s,gg)
_(oFCB,xGCB)
_(eDCB,oFCB)
var bECB=_v()
_(eDCB,bECB)
if(_oz(z,13,e,s,gg)){bECB.wxVkey=1
var oHCB=_n('view')
_rz(z,oHCB,'class',14,e,s,gg)
var fICB=_v()
_(oHCB,fICB)
var cJCB=function(oLCB,hKCB,cMCB,gg){
var lOCB=_v()
_(cMCB,lOCB)
if(_oz(z,19,oLCB,hKCB,gg)){lOCB.wxVkey=1
var aPCB=_n('view')
_rz(z,aPCB,'class',20,oLCB,hKCB,gg)
var tQCB=_mz(z,'aebi',['isBlockImg',-1,'catch:tap',21,'data-skuId',1,'externalStyle',2,'src',3,'webpConf',4],[],oLCB,hKCB,gg)
_(aPCB,tQCB)
var eRCB=_n('view')
_rz(z,eRCB,'class',26,oLCB,hKCB,gg)
var bSCB=_n('text')
_rz(z,bSCB,'style',27,oLCB,hKCB,gg)
var oTCB=_oz(z,28,oLCB,hKCB,gg)
_(bSCB,oTCB)
_(eRCB,bSCB)
var xUCB=_oz(z,29,oLCB,hKCB,gg)
_(eRCB,xUCB)
_(aPCB,eRCB)
_(lOCB,aPCB)
}
lOCB.wxXCkey=1
lOCB.wxXCkey=3
return cMCB
}
fICB.wxXCkey=4
_2z(z,17,cJCB,e,s,gg,fICB,'goodsItem','goodsIndex','goodsIndex')
_(bECB,oHCB)
}
var oVCB=_n('view')
_rz(z,oVCB,'class',30,e,s,gg)
_(eDCB,oVCB)
var fWCB=_mz(z,'view',['catch:tap',31,'class',1,'data-ruleOrderItemDetail',2],[],e,s,gg)
var cXCB=_v()
_(fWCB,cXCB)
if(_oz(z,34,e,s,gg)){cXCB.wxVkey=1
var oZCB=_n('view')
_rz(z,oZCB,'class',35,e,s,gg)
var c1CB=_oz(z,36,e,s,gg)
_(oZCB,c1CB)
_(cXCB,oZCB)
}
else{cXCB.wxVkey=2
var o2CB=_oz(z,37,e,s,gg)
_(cXCB,o2CB)
}
var hYCB=_v()
_(fWCB,hYCB)
if(_oz(z,38,e,s,gg)){hYCB.wxVkey=1
var l3CB=_mz(z,'aebi',['externalStyle',39,'src',1,'webpConf',2],[],e,s,gg)
_(hYCB,l3CB)
}
cXCB.wxXCkey=1
hYCB.wxXCkey=1
hYCB.wxXCkey=3
_(eDCB,fWCB)
bECB.wxXCkey=1
bECB.wxXCkey=3
_(tCCB,eDCB)
var a4CB=_n('view')
_rz(z,a4CB,'class',42,e,s,gg)
var t5CB=_v()
_(a4CB,t5CB)
if(_oz(z,43,e,s,gg)){t5CB.wxVkey=1
var x9CB=_mz(z,'aebi',['isBlockImg',-1,'class',44,'src',1,'webpConf',2],[],e,s,gg)
_(t5CB,x9CB)
}
var e6CB=_v()
_(a4CB,e6CB)
if(_oz(z,47,e,s,gg)){e6CB.wxVkey=1
var o0CB=_mz(z,'aebi',['isBlockImg',-1,'class',48,'src',1,'webpConf',2],[],e,s,gg)
_(e6CB,o0CB)
}
var b7CB=_v()
_(a4CB,b7CB)
if(_oz(z,51,e,s,gg)){b7CB.wxVkey=1
var fADB=_mz(z,'aebi',['isBlockImg',-1,'class',52,'src',1,'webpConf',2],[],e,s,gg)
_(b7CB,fADB)
}
var cBDB=_n('view')
_rz(z,cBDB,'class',55,e,s,gg)
var oDDB=_n('view')
_rz(z,oDDB,'class',56,e,s,gg)
var cEDB=_v()
_(oDDB,cEDB)
if(_oz(z,57,e,s,gg)){cEDB.wxVkey=1
var aHDB=_n('text')
_rz(z,aHDB,'style',58,e,s,gg)
var tIDB=_oz(z,59,e,s,gg)
_(aHDB,tIDB)
_(cEDB,aHDB)
}
var eJDB=_mz(z,'text',['class',60,'style',1],[],e,s,gg)
var bKDB=_oz(z,62,e,s,gg)
_(eJDB,bKDB)
_(oDDB,eJDB)
var oFDB=_v()
_(oDDB,oFDB)
if(_oz(z,63,e,s,gg)){oFDB.wxVkey=1
var oLDB=_n('text')
_rz(z,oLDB,'style',64,e,s,gg)
var xMDB=_oz(z,65,e,s,gg)
_(oLDB,xMDB)
_(oFDB,oLDB)
}
var lGDB=_v()
_(oDDB,lGDB)
if(_oz(z,66,e,s,gg)){lGDB.wxVkey=1
var oNDB=_n('text')
_rz(z,oNDB,'style',67,e,s,gg)
var fODB=_oz(z,68,e,s,gg)
_(oNDB,fODB)
_(lGDB,oNDB)
}
cEDB.wxXCkey=1
oFDB.wxXCkey=1
lGDB.wxXCkey=1
_(cBDB,oDDB)
var hCDB=_v()
_(cBDB,hCDB)
if(_oz(z,69,e,s,gg)){hCDB.wxVkey=1
var cPDB=_n('view')
_rz(z,cPDB,'class',70,e,s,gg)
var hQDB=_oz(z,71,e,s,gg)
_(cPDB,hQDB)
_(hCDB,cPDB)
}
hCDB.wxXCkey=1
_(a4CB,cBDB)
var oRDB=_n('view')
_rz(z,oRDB,'class',72,e,s,gg)
var cSDB=_v()
_(oRDB,cSDB)
if(_oz(z,73,e,s,gg)){cSDB.wxVkey=1
var oTDB=_n('view')
var aVDB=_mz(z,'view',['catch:tap',74,'class',1],[],e,s,gg)
var tWDB=_oz(z,76,e,s,gg)
_(aVDB,tWDB)
_(oTDB,aVDB)
var lUDB=_v()
_(oTDB,lUDB)
if(_oz(z,77,e,s,gg)){lUDB.wxVkey=1
var eXDB=_n('view')
_rz(z,eXDB,'class',78,e,s,gg)
var bYDB=_oz(z,79,e,s,gg)
_(eXDB,bYDB)
_(lUDB,eXDB)
}
lUDB.wxXCkey=1
_(cSDB,oTDB)
}
cSDB.wxXCkey=1
_(a4CB,oRDB)
var o8CB=_v()
_(a4CB,o8CB)
if(_oz(z,80,e,s,gg)){o8CB.wxVkey=1
var oZDB=_mz(z,'aebi',['isBlockImg',-1,'class',81,'src',1,'webpConf',2],[],e,s,gg)
_(o8CB,oZDB)
}
t5CB.wxXCkey=1
t5CB.wxXCkey=3
e6CB.wxXCkey=1
e6CB.wxXCkey=3
b7CB.wxXCkey=1
b7CB.wxXCkey=3
o8CB.wxXCkey=1
o8CB.wxXCkey=3
_(tCCB,a4CB)
_(f5BB,tCCB)
var o8BB=_v()
_(f5BB,o8BB)
if(_oz(z,84,e,s,gg)){o8BB.wxVkey=1
var x1DB=_n('view')
_rz(z,x1DB,'class',85,e,s,gg)
var o2DB=_v()
_(x1DB,o2DB)
if(_oz(z,86,e,s,gg)){o2DB.wxVkey=1
var f3DB=_n('view')
var c4DB=_oz(z,87,e,s,gg)
_(f3DB,c4DB)
_(o2DB,f3DB)
}
o2DB.wxXCkey=1
_(o8BB,x1DB)
}
var c9BB=_v()
_(f5BB,c9BB)
if(_oz(z,88,e,s,gg)){c9BB.wxVkey=1
var h5DB=_n('view')
_rz(z,h5DB,'class',89,e,s,gg)
var o6DB=_oz(z,90,e,s,gg)
_(h5DB,o6DB)
_(c9BB,h5DB)
}
c6BB.wxXCkey=1
h7BB.wxXCkey=1
h7BB.wxXCkey=3
o8BB.wxXCkey=1
c9BB.wxXCkey=1
_(r,f5BB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d018.wxml'] = [$gwx43_XC_40, './asyncPackages/standardLanding/d018.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d018.wxml'] = $gwx43_XC_40( './asyncPackages/standardLanding/d018.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/d018.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/06f8.wxss"],".",[1],"coupon-item-container{background:#fff;border-radius:",[0,20],";margin:0 auto;overflow:hidden;position:relative;width:",[0,714],"}\n.",[1],"gray-bg-color{background:#fafafa}\n.",[1],"semi-circle{background:#f2f4f5;border-radius:50%;height:",[0,15],";position:absolute;right:",[0,176],";width:",[0,15],"}\n.",[1],"semi-circle-top{top:",[0,-7.5],";z-index:10}\n.",[1],"semi-circle-bottom{bottom:",[0,-7.5],";z-index:10}\n.",[1],"coupon-body{background:#fff;border-radius:",[0,20],";height:",[0,334],";justify-content:space-between;width:",[0,714],"}\n.",[1],"coupon-body,.",[1],"coupon-left{display:flex;position:relative}\n.",[1],"coupon-left{flex-direction:column;margin-left:",[0,24],";width:",[0,492],"}\n.",[1],"coupon-right{align-items:center;border-radius:",[0,20],";display:flex;flex-direction:column;width:",[0,176],"}\n.",[1],"coupon-tag{position:absolute;right:",[0,4],";top:",[0,4],"}\n.",[1],"amount-body{align-items:center;display:flex;flex-direction:column;height:",[0,240],";justify-content:center}\n.",[1],"amount-info{color:#ff2d19;font-family:MTfin-number;font-size:",[0,34],";letter-spacing:0}\n.",[1],"price-int{font-size:",[0,60],"}\n.",[1],"amount-limit{color:#ff2d19;margin-top:",[0,-6],"}\n.",[1],"coupon-received-img{position:absolute;right:",[0,143],"}\n.",[1],"coupon-line{background:#f0f1f2;height:",[0,1],";top:",[0,-16],";width:",[0,486],"}\n.",[1],"coupon-title{color:rgba(0,0,0,.9);font-size:",[0,28],";letter-spacing:0;line-height:",[0,40],";margin:",[0,18]," 0 ",[0,8],"}\n.",[1],"coupon-text-common,.",[1],"coupon-title-gray{color:#909399}\n.",[1],"coupon-validity-red{color:#ff2d19}\n.",[1],"coupon-details-des{color:#95989e;display:flex;justify-content:space-between;margin-top:",[0,18],";position:relative;width:",[0,486],"}\n.",[1],"coupon-details-des-text{margin-right:",[0,29],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,433],"}\n.",[1],"coupon-details{margin:0 ",[0,24]," ",[0,12],"}\n.",[1],"coupon-right-top-tag{position:absolute;right:0;top:0;z-index:10}\n.",[1],"coupon-btn-container{align-items:center;display:flex}\n.",[1],"coupon-btn{background:linear-gradient(-45deg,#ffcf4d,#fee34d);border-radius:",[0,28],";color:rgba(0,0,0,.9);height:",[0,54],";letter-spacing:0;line-height:",[0,56],";margin:0 auto;text-align:center;width:",[0,128],"}\n.",[1],"coupon-gather-tip{margin:",[0,4]," auto 0;text-align:center}\n.",[1],"coupon-gather-tip-common{color:#909399;width:",[0,128],"}\n.",[1],"btn-to-receive{background:linear-gradient(-45deg,#ff2d19,#ff6619);color:#fff}\n.",[1],"coupon-noway-reason-ab{color:rgba(0,0,0,.9);letter-spacing:0;margin:",[0,12]," ",[0,24],"}\n.",[1],"gray-color{color:#909399}\n.",[1],"goods-body{display:flex;margin-bottom:",[0,12],"}\n.",[1],"goods-price{color:rgba(0,0,0,.9);font-family:MTfin-number;font-size:",[0,28],";letter-spacing:0;margin-top:",[0,4],";text-align:center;width:",[0,150],"}\n",],undefined,{path:"./asyncPackages/standardLanding/d018.wxss"});
}$gwx43_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_41 || [];
function gz$gwx43_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gbc_grocery_exhibition_popup_customized_animate_sku'])
Z([3,'handlePopupAction'])
Z([[7],[3,'dyProps']])
Z([3,'gbc_grocery_exhibition_popup_customized_four_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_six_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_three_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_two_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_toupin'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_newonepic'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_coupon'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_package'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_skus'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_newer_encore'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_pre_payment'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sell_out'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sudoku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sudoku_result'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_marketing_red_packet'])
Z(z[1])
Z(z[2])
Z([[10],[[8],'dyProps',[[7],[3,'dyProps']]]])
Z([[7],[3,'dyKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_41=true;
var x=['./asyncPackages/standardLanding/d424.wxml'];d_[x[0]]={}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_animate_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_animate_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'eefa',['bind:popupAction',1,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_four_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_four_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cida',['bind:popupAction',4,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_six_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_six_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'agea',['bind:popupAction',7,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_three_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_three_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bgdf',['bind:popupAction',10,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_two_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_two_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'acig',['bind:popupAction',13,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_toupin"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_toupin'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cjcb',['bind:popupAction',16,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_newonepic"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_newonepic'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'fbbf',['bind:popupAction',19,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_coupon"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_coupon'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'dafe',['bind:popupAction',22,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_package"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_package'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bacb',['bind:popupAction',25,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_skus"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_skus'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'adcf',['bind:popupAction',28,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_newer_encore"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_newer_encore'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'eebi',['bind:popupAction',31,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_pre_payment"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_pre_payment'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'aaeh',['bind:popupAction',34,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sell_out"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sell_out'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'ijdc',['bind:popupAction',37,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sudoku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sudoku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bjic',['bind:popupAction',40,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sudoku_result"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sudoku_result'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'aeef',['bind:popupAction',43,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_marketing_red_packet"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_marketing_red_packet'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'fcif',['bind:popupAction',46,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var o8DB=_v()
_(r,o8DB)
var l9DB=_oz(z,49,e,s,gg)
var a0DB=_gd(x[0],l9DB,e_,d_)
if(a0DB){
var tAEB=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
o8DB.wxXCkey=3
a0DB(tAEB,tAEB,o8DB,gg)
gg.f=cur_globalf
}
else _w(l9DB,x[0],1,2235)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d424.wxml'] = [$gwx43_XC_41, './asyncPackages/standardLanding/d424.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d424.wxml'] = $gwx43_XC_41( './asyncPackages/standardLanding/d424.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/d424.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/d424.wxss"});
}$gwx43_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_42 || [];
function gz$gwx43_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'FREE_ORDER']])
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[7],[3,'show']])
Z(z[3])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-pop'])
Z([3,'draw-pop__bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p1.meituan.net/mallimgs/c93e4507164f196f1c3660dfddac2606688282.png']])
Z([[9],[[8],'width',[1,'690rpx']],[[8],'height',[1,'1023rpx']]])
Z([3,'draw-pop__content'])
Z([3,'item'])
Z([[7],[3,'drawData']])
Z([3,'index'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isbtn']]])
Z([a,[3,'draw-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeIndex']],[[6],[[7],[3,'item']],[3,'activeIndex']]],[1,'draw-item-active'],[1,'']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'faceimg']],[1,'normal-emoji'],[1,'packet-emoji']])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[9],[[8],'width',[1,'78rpx']],[[8],'height',[1,'78rpx']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'priceArr']],[1,0]])
Z([3,'normal-text'])
Z([3,'money-num'])
Z([a,[[6],[[7],[3,'priceValueList']],[[6],[[7],[3,'item']],[3,'priceArr']]]])
Z(z[29])
Z([3,'谢谢参与'])
Z([3,'draw'])
Z([a,[3,'draw-opt-btn '],[[2,'?:'],[[7],[3,'drawClicked']],[1,'draw-opt-btn-clicked'],[1,'']]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/cdf3e6e629b2e6e497e7e2d4cf348303574810.png']])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z([a,z[24][1],z[24][2]])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z([a,[[6],[[7],[3,'priceArr']],[[6],[[7],[3,'item']],[3,'priceArr']]]])
Z(z[29])
Z(z[33])
Z(z[34])
Z([a,z[35][1],z[35][2]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_42=true;
var x=['./asyncPackages/standardLanding/d5ef.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_42_1()
var bCEB=_v()
_(r,bCEB)
if(_oz(z,0,e,s,gg)){bCEB.wxVkey=1
var oDEB=_mz(z,'agde',['bindclose',1,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var xEEB=_n('view')
_rz(z,xEEB,'class',15,e,s,gg)
var oFEB=_mz(z,'aebi',['class',16,'src',1,'webpConf',2],[],e,s,gg)
_(xEEB,oFEB)
var fGEB=_n('view')
_rz(z,fGEB,'class',19,e,s,gg)
var cHEB=_v()
_(fGEB,cHEB)
var hIEB=function(cKEB,oJEB,oLEB,gg){
var aNEB=_v()
_(oLEB,aNEB)
if(_oz(z,23,cKEB,oJEB,gg)){aNEB.wxVkey=1
var tOEB=_n('view')
_rz(z,tOEB,'class',24,cKEB,oJEB,gg)
var bQEB=_mz(z,'aebi',['class',25,'src',1,'webpConf',2],[],cKEB,oJEB,gg)
_(tOEB,bQEB)
var ePEB=_v()
_(tOEB,ePEB)
if(_oz(z,28,cKEB,oJEB,gg)){ePEB.wxVkey=1
var oREB=_n('view')
_rz(z,oREB,'class',29,cKEB,oJEB,gg)
var xSEB=_n('text')
_rz(z,xSEB,'class',30,cKEB,oJEB,gg)
var oTEB=_oz(z,31,cKEB,oJEB,gg)
_(xSEB,oTEB)
_(oREB,xSEB)
_(ePEB,oREB)
}
else{ePEB.wxVkey=2
var fUEB=_n('view')
_rz(z,fUEB,'class',32,cKEB,oJEB,gg)
var cVEB=_oz(z,33,cKEB,oJEB,gg)
_(fUEB,cVEB)
_(ePEB,fUEB)
}
ePEB.wxXCkey=1
_(aNEB,tOEB)
}
else{aNEB.wxVkey=2
var hWEB=_mz(z,'view',['bindtap',34,'class',1],[],cKEB,oJEB,gg)
_(aNEB,hWEB)
}
aNEB.wxXCkey=1
aNEB.wxXCkey=3
return oLEB
}
cHEB.wxXCkey=4
_2z(z,21,hIEB,e,s,gg,cHEB,'item','index','index')
_(xEEB,fGEB)
_(oDEB,xEEB)
_(bCEB,oDEB)
}
else{bCEB.wxVkey=2
var oXEB=_mz(z,'agde',['bindclose',36,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var cYEB=_n('view')
_rz(z,cYEB,'class',50,e,s,gg)
var oZEB=_mz(z,'aebi',['class',51,'src',1,'webpConf',2],[],e,s,gg)
_(cYEB,oZEB)
var l1EB=_n('view')
_rz(z,l1EB,'class',54,e,s,gg)
var a2EB=_v()
_(l1EB,a2EB)
var t3EB=function(b5EB,e4EB,o6EB,gg){
var o8EB=_v()
_(o6EB,o8EB)
if(_oz(z,58,b5EB,e4EB,gg)){o8EB.wxVkey=1
var f9EB=_n('view')
_rz(z,f9EB,'class',59,b5EB,e4EB,gg)
var hAFB=_mz(z,'aebi',['class',60,'src',1,'webpConf',2],[],b5EB,e4EB,gg)
_(f9EB,hAFB)
var c0EB=_v()
_(f9EB,c0EB)
if(_oz(z,63,b5EB,e4EB,gg)){c0EB.wxVkey=1
var oBFB=_n('view')
_rz(z,oBFB,'class',64,b5EB,e4EB,gg)
var cCFB=_n('text')
_rz(z,cCFB,'class',65,b5EB,e4EB,gg)
var oDFB=_oz(z,66,b5EB,e4EB,gg)
_(cCFB,oDFB)
_(oBFB,cCFB)
_(c0EB,oBFB)
}
else{c0EB.wxVkey=2
var lEFB=_n('view')
_rz(z,lEFB,'class',67,b5EB,e4EB,gg)
var aFFB=_oz(z,68,b5EB,e4EB,gg)
_(lEFB,aFFB)
_(c0EB,lEFB)
}
c0EB.wxXCkey=1
_(o8EB,f9EB)
}
else{o8EB.wxVkey=2
var tGFB=_mz(z,'view',['bindtap',69,'class',1],[],b5EB,e4EB,gg)
_(o8EB,tGFB)
}
o8EB.wxXCkey=1
o8EB.wxXCkey=3
return o6EB
}
a2EB.wxXCkey=4
_2z(z,56,t3EB,e,s,gg,a2EB,'item','index','index')
_(cYEB,l1EB)
_(oXEB,cYEB)
_(bCEB,oXEB)
}
bCEB.wxXCkey=1
bCEB.wxXCkey=3
bCEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d5ef.wxml'] = [$gwx43_XC_42, './asyncPackages/standardLanding/d5ef.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d5ef.wxml'] = $gwx43_XC_42( './asyncPackages/standardLanding/d5ef.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/d5ef.wxss'] = setCssToHead([".",[1],"draw-pop{box-sizing:border-box;height:",[0,1023],";padding:",[0,391]," ",[0,58]," ",[0,58],";position:relative;width:",[0,690],"}\n.",[1],"draw-pop__bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"draw-pop__content{display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,574],";justify-content:space-between;left:",[0,58],";position:absolute;top:",[0,395],";width:",[0,574],"}\n.",[1],"draw-item{align-items:center;background:#fffaec;border-radius:",[0,20],";box-shadow:inset 0 ",[0,-4]," ",[0,11]," 0 #ffedd1,inset 0 ",[0,-6]," ",[0,29]," 0 #ffa85d;display:flex;flex-direction:column;height:",[0,182],";justify-content:center;position:relative;width:",[0,182],"}\n.",[1],"draw-item-active{opacity:.6}\n.",[1],"normal-emoji{height:",[0,78],";width:",[0,78],"}\n.",[1],"packet-emoji{height:",[0,82],";width:",[0,76],"}\n.",[1],"normal-text{color:#8b0d00;margin-top:",[0,6],";text-align:center}\n.",[1],"money-num,.",[1],"normal-text{font-size:",[0,32],";height:",[0,45],";line-height:",[0,45],"}\n.",[1],"money-num{color:#ff1800;font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"draw-opt-btn{background:url(https://p0.meituan.net/mallimgs/7843b91660590658b439364857c7cfc377147.png) no-repeat 50%;background-size:cover;height:",[0,182],";width:",[0,182],"}\n.",[1],"draw-opt-btn-clicked{opacity:.6}\n",],undefined,{path:"./asyncPackages/standardLanding/d5ef.wxss"});
}$gwx43_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_43 || [];
function gz$gwx43_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([[2,'?:'],[[7],[3,'oneCoupon']],[1,'top:-42rpx;right:60rpx;'],[1,'top: 48rpx;right:6rpx;']])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[7],[3,'oneCoupon']])
Z([3,'pop-content'])
Z([3,'title'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'title']]])
Z([3,'couponWrapper'])
Z([3,'popJump'])
Z([3,'couponImg'])
Z([3,'https://p0.meituan.net/mpe/9d0238283c0d43fb3f018aa30b5aab23101734.png'])
Z([[9],[[8],'width',[1,'610rpx']],[[8],'height',[1,'206rpx']]])
Z([3,'couponTextArea'])
Z([3,'priceArea'])
Z([3,'priceTop'])
Z([3,'couponUnit'])
Z([3,'¥'])
Z([3,'couponValue'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'price']]])
Z([3,'priceBottom'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'rule']]])
Z([3,'descArea'])
Z([3,'descTop'])
Z([a,z[17][1]])
Z([3,'descBottom'])
Z([3,'onCouponCountDown'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayTime']],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayTime']],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'expireTime']]])
Z(z[5])
Z([3,'index-wheelResult'])
Z([3,'descText'])
Z([[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayTime']])
Z([a,[3,'后变为'],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayPrice']]])
Z([3,'后失效'])
Z([3,'activeClick'])
Z([3,'btnWrapper'])
Z(z[19])
Z([3,'btnBg'])
Z([3,'https://p0.meituan.net/mpe/4e7959e9a6dceaf159b6f9a266ca51e144637.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'text'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'theme']],[1,'detain']],[1,'立即使用'],[1,'开心收下']]])
Z([3,'pop-content two-coupon'])
Z([3,'coupon-popup-bg'])
Z([3,'https://img.meituan.net/groceryimages/ea093fdb08771c6d5a9521a625136546257041.png'])
Z([[9],[[8],'width',[1,'572rpx']],[[8],'height',[1,'690rpx']]])
Z([3,'coupon-list-wrap'])
Z([3,'couponItem'])
Z([[6],[[7],[3,'popData']],[3,'couponList']])
Z([3,'coupon-item'])
Z([3,'coupon-bg'])
Z([3,'https://img.meituan.net/groceryimages/2e5869f5ac7ef28aebd825c492d4f91a3014.png'])
Z([[9],[[8],'width',[1,'530rpx']],[[8],'height',[1,'130rpx']]])
Z([3,'coupon-price'])
Z([3,'price-top'])
Z([3,'price-unit'])
Z(z[27])
Z([3,'price-value'])
Z([a,[[6],[[7],[3,'couponItem']],[3,'price']]])
Z([3,'price-bottom'])
Z([a,[[6],[[7],[3,'couponItem']],[3,'rule']]])
Z([3,'coupon-desc'])
Z([3,'coupon-desc-top'])
Z([a,[[6],[[7],[3,'couponItem']],[3,'title']]])
Z([3,'coupon-desc-bottom'])
Z([a,[3,'有效期：'],[[12],[[6],[[7],[3,'tools']],[3,'timeTransition']],[[5],[[6],[[7],[3,'couponItem']],[3,'startTime']]]],[3,'-'],[[12],[[6],[[7],[3,'tools']],[3,'timeTransition']],[[5],[[6],[[7],[3,'couponItem']],[3,'expireTime']]]]])
Z(z[44])
Z([3,'coupon-btn'])
Z([3,'https://img.meituan.net/groceryimages/5fe80696f62e4be2eb5800baa0f9756e22172.png'])
Z([[9],[[8],'width',[1,'530rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_43=true;
var x=['./asyncPackages/standardLanding/e023.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_43_1()
var bIFB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oJFB=_v()
_(bIFB,oJFB)
if(_oz(z,14,e,s,gg)){oJFB.wxVkey=1
var xKFB=_n('view')
_rz(z,xKFB,'class',15,e,s,gg)
var oLFB=_n('view')
_rz(z,oLFB,'class',16,e,s,gg)
var fMFB=_oz(z,17,e,s,gg)
_(oLFB,fMFB)
_(xKFB,oLFB)
var cNFB=_n('view')
_rz(z,cNFB,'class',18,e,s,gg)
var hOFB=_mz(z,'aebi',['bindtap',19,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(cNFB,hOFB)
var oPFB=_n('view')
_rz(z,oPFB,'class',23,e,s,gg)
var cQFB=_n('view')
_rz(z,cQFB,'class',24,e,s,gg)
var oRFB=_n('view')
_rz(z,oRFB,'class',25,e,s,gg)
var lSFB=_n('view')
_rz(z,lSFB,'class',26,e,s,gg)
var aTFB=_oz(z,27,e,s,gg)
_(lSFB,aTFB)
_(oRFB,lSFB)
var tUFB=_n('view')
_rz(z,tUFB,'class',28,e,s,gg)
var eVFB=_oz(z,29,e,s,gg)
_(tUFB,eVFB)
_(oRFB,tUFB)
_(cQFB,oRFB)
var bWFB=_n('view')
_rz(z,bWFB,'class',30,e,s,gg)
var oXFB=_oz(z,31,e,s,gg)
_(bWFB,oXFB)
_(cQFB,bWFB)
_(oPFB,cQFB)
var xYFB=_n('view')
_rz(z,xYFB,'class',32,e,s,gg)
var oZFB=_n('view')
_rz(z,oZFB,'class',33,e,s,gg)
var f1FB=_oz(z,34,e,s,gg)
_(oZFB,f1FB)
_(xYFB,oZFB)
var c2FB=_n('view')
_rz(z,c2FB,'class',35,e,s,gg)
var h3FB=_mz(z,'ejff',['bind:countEnd',36,'endTime',1,'isUseEndSeconds',2,'scene',3],[],e,s,gg)
_(c2FB,h3FB)
var o4FB=_n('view')
_rz(z,o4FB,'class',40,e,s,gg)
var c5FB=_v()
_(o4FB,c5FB)
if(_oz(z,41,e,s,gg)){c5FB.wxVkey=1
var o6FB=_n('text')
var l7FB=_oz(z,42,e,s,gg)
_(o6FB,l7FB)
_(c5FB,o6FB)
}
else{c5FB.wxVkey=2
var a8FB=_n('text')
var t9FB=_oz(z,43,e,s,gg)
_(a8FB,t9FB)
_(c5FB,a8FB)
}
c5FB.wxXCkey=1
_(c2FB,o4FB)
_(xYFB,c2FB)
_(oPFB,xYFB)
_(cNFB,oPFB)
_(xKFB,cNFB)
var e0FB=_mz(z,'view',['catch:tap',44,'class',1],[],e,s,gg)
var bAGB=_mz(z,'aebi',['bindtap',46,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(e0FB,bAGB)
var oBGB=_n('text')
_rz(z,oBGB,'class',50,e,s,gg)
var xCGB=_oz(z,51,e,s,gg)
_(oBGB,xCGB)
_(e0FB,oBGB)
_(xKFB,e0FB)
_(oJFB,xKFB)
}
else{oJFB.wxVkey=2
var oDGB=_n('view')
_rz(z,oDGB,'class',52,e,s,gg)
var fEGB=_mz(z,'aebi',['class',53,'src',1,'webpConf',2],[],e,s,gg)
_(oDGB,fEGB)
var cFGB=_n('view')
_rz(z,cFGB,'class',56,e,s,gg)
var hGGB=_v()
_(cFGB,hGGB)
var oHGB=function(oJGB,cIGB,lKGB,gg){
var tMGB=_n('view')
_rz(z,tMGB,'class',59,oJGB,cIGB,gg)
var eNGB=_mz(z,'aebi',['class',60,'src',1,'webpConf',2],[],oJGB,cIGB,gg)
_(tMGB,eNGB)
var bOGB=_n('view')
_rz(z,bOGB,'class',63,oJGB,cIGB,gg)
var oPGB=_n('view')
_rz(z,oPGB,'class',64,oJGB,cIGB,gg)
var xQGB=_n('view')
_rz(z,xQGB,'class',65,oJGB,cIGB,gg)
var oRGB=_oz(z,66,oJGB,cIGB,gg)
_(xQGB,oRGB)
_(oPGB,xQGB)
var fSGB=_n('view')
_rz(z,fSGB,'class',67,oJGB,cIGB,gg)
var cTGB=_oz(z,68,oJGB,cIGB,gg)
_(fSGB,cTGB)
_(oPGB,fSGB)
_(bOGB,oPGB)
var hUGB=_n('view')
_rz(z,hUGB,'class',69,oJGB,cIGB,gg)
var oVGB=_oz(z,70,oJGB,cIGB,gg)
_(hUGB,oVGB)
_(bOGB,hUGB)
_(tMGB,bOGB)
var cWGB=_n('view')
_rz(z,cWGB,'class',71,oJGB,cIGB,gg)
var oXGB=_n('view')
_rz(z,oXGB,'class',72,oJGB,cIGB,gg)
var lYGB=_oz(z,73,oJGB,cIGB,gg)
_(oXGB,lYGB)
_(cWGB,oXGB)
var aZGB=_n('view')
_rz(z,aZGB,'class',74,oJGB,cIGB,gg)
var t1GB=_oz(z,75,oJGB,cIGB,gg)
_(aZGB,t1GB)
_(cWGB,aZGB)
_(tMGB,cWGB)
_(lKGB,tMGB)
return lKGB
}
hGGB.wxXCkey=4
_2z(z,58,oHGB,e,s,gg,hGGB,'couponItem','index','')
_(oDGB,cFGB)
var e2GB=_mz(z,'view',['catch:tap',76,'class',1],[],e,s,gg)
var b3GB=_mz(z,'aebi',['isBlockImg',-1,'src',78,'webpConf',1],[],e,s,gg)
_(e2GB,b3GB)
_(oDGB,e2GB)
_(oJFB,oDGB)
}
oJFB.wxXCkey=1
oJFB.wxXCkey=3
oJFB.wxXCkey=3
_(r,bIFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e023.wxml'] = [$gwx43_XC_43, './asyncPackages/standardLanding/e023.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e023.wxml'] = $gwx43_XC_43( './asyncPackages/standardLanding/e023.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/e023.wxss'] = setCssToHead([".",[1],"pop-content{margin:",[0,42]," 0;position:relative}\n.",[1],"title{color:#ffedd3;font-family:PingFangSC-Medium;font-size:",[0,42],";letter-spacing:0;line-height:",[0,59],";margin-bottom:",[0,60],";text-align:center}\n.",[1],"couponWrapper{box-sizing:border-box;height:209;padding:0 ",[0,70],";position:relative;width:",[0,750],"}\n.",[1],"couponImg{height:100%;position:relative;width:100%}\n.",[1],"couponTextArea{align-items:center;display:flex;font-size:",[0,50],";height:",[0,206],";left:",[0,70],";position:absolute;top:0;width:",[0,610],"}\n.",[1],"priceArea{left:0;position:absolute;width:",[0,238],"}\n.",[1],"descArea{left:",[0,264],";position:relative}\n.",[1],"btnWrapper{align-items:center;display:flex;height:",[0,98],";justify-content:center;margin:",[0,60]," auto;position:relative;width:",[0,540],"}\n.",[1],"btnBg{height:100%;width:100%}\n.",[1],"text{color:#8b0d00;font-family:PingFangSC-Medium;font-size:",[0,34],";left:",[0,202],";letter-spacing:0;position:absolute;text-align:center;top:",[0,20],"}\n.",[1],"priceTop{align-items:flex-end;margin-bottom:",[0,16],"}\n.",[1],"priceBottom,.",[1],"priceTop{display:flex;justify-content:center}\n.",[1],"priceBottom{color:#ff2d2d;font-family:PingFangSC-Medium;font-size:",[0,30],";letter-spacing:",[0,.25],";line-height:",[0,42],"}\n.",[1],"couponUnit{font-size:",[0,44],";height:",[0,37],";line-height:",[0,30],"}\n.",[1],"couponUnit,.",[1],"couponValue{color:#ff2d2d;text-align:center}\n.",[1],"couponValue{font-size:",[0,74],";letter-spacing:",[0,-2.54],";line-height:",[0,60],"}\n.",[1],"descTop{font-size:",[0,42],";letter-spacing:",[0,.35],";line-height:",[0,59],";top:",[0,-8],"}\n.",[1],"descBottom,.",[1],"descTop{color:#ff2d2d;font-family:PingFangSC-Semibold;position:relative}\n.",[1],"descBottom{align-items:center;bottom:",[0,-10],";display:flex;font-size:",[0,30],";letter-spacing:",[0,.25],";line-height:",[0,42],"}\n.",[1],"descText{margin-left:",[0,8],"}\n.",[1],"gif-close-container{padding:",[0,5],";position:absolute;right:",[0,-5],";top:",[0,-96],"}\n.",[1],"pop-content.",[1],"two-coupon{height:",[0,690],";margin:0;width:",[0,572],"}\n.",[1],"coupon-popup-bg{height:100%;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"coupon-list-wrap{flex-direction:column;height:",[0,272],";padding:",[0,265]," ",[0,21]," 0}\n.",[1],"coupon-item,.",[1],"coupon-list-wrap{display:flex;justify-content:space-between}\n.",[1],"coupon-item{height:",[0,130],";position:relative;width:",[0,530],"}\n.",[1],"coupon-bg{height:100%;position:absolute;width:100%;z-index:-1}\n.",[1],"coupon-info{height:",[0,130],";width:",[0,530],"}\n.",[1],"coupon-price{padding:",[0,20]," 0 0;width:",[0,150],"}\n.",[1],"price-top{align-items:baseline;display:flex;justify-content:center}\n.",[1],"price-unit{color:#ff1500;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;line-height:",[0,40],";text-align:justify}\n.",[1],"price-value{color:#ff1500;font-family:PingFangSC-Semibold;font-size:",[0,64],";font-weight:600;line-height:",[0,60],"}\n.",[1],"price-bottom{color:#ff1500;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin-top:",[0,3],";text-align:center}\n.",[1],"coupon-desc{height:",[0,80],";padding:",[0,30]," ",[0,30]," 0;width:",[0,320],"}\n.",[1],"coupon-desc-top{color:#b86249;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,42],"}\n.",[1],"coupon-desc-bottom{color:rgba(0,0,0,.35);font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin-top:",[0,12],"}\n.",[1],"coupon-btn{height:",[0,120],";padding:",[0,24]," ",[0,21]," 0;width:",[0,530],"}\n",],undefined,{path:"./asyncPackages/standardLanding/e023.wxss"});
}$gwx43_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_44 || [];
function gz$gwx43_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'pop-content'])
Z([3,'margin-top:94rpx;'])
Z([3,'avatar-wrap flex-box'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'avatar-item'])
Z([3,'border-radius: 50%; border: 4rpx solid #fff'])
Z(z[2])
Z([[7],[3,'item']])
Z([[12],[[6],[[7],[3,'mod']],[3,'calItemIndex']],[[5],[[7],[3,'index']]]])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([3,'title'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']],[3,'人正在抢购']])
Z([3,'order-title'])
Z([3,'order-text'])
Z([a,[[12],[[6],[[7],[3,'mod']],[3,'getPreTitle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDesc']]]]])
Z([3,'order-bargain order-text'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayReduceAmount']]])
Z(z[29])
Z([a,[[12],[[6],[[7],[3,'mod']],[3,'getAfterTitle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDesc']]]]])
Z([3,'order-sub-wrap flex-box'])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDeadLineTime']])
Z(z[5])
Z([3,'pre-payment-popup'])
Z([3,'order-sub-text'])
Z([3,'后订单取消'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'sku-container'])
Z([3,'sku-img-big'])
Z([3,'border-radius: 6rpx;'])
Z(z[2])
Z([[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPic']],[3,'picUrl']])
Z(z[24])
Z([[9],[[8],'width',[1,'120rpx']],[[8],'height',[1,'120rpx']]])
Z([3,'sku-big-wrap'])
Z([3,'sku-big-name'])
Z([a,[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuName']]])
Z([3,'sku-big-price'])
Z([a,[[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPrice']],[3,'sellPrice']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'scroll-view'])
Z(z[2])
Z(z[2])
Z([3,'scroll-wrap'])
Z([[2,'?:'],[[2,'<='],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,3]],[1,'justify-content: center;'],[1,'']])
Z([3,'item'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'scroll-card-wrap'])
Z([3,'scroll-img'])
Z([3,'border-radius: 8rpx;'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([3,'scroll-price'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'skuPrice']],[3,'sellPrice']]])
Z([3,'activeClick'])
Z([3,'pop-btn flex-box'])
Z([3,'btn-text'])
Z([3,'去支付'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_44=true;
var x=['./asyncPackages/standardLanding/e2f8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_44_1()
var x5GB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var o6GB=_n('view')
_rz(z,o6GB,'class',14,e,s,gg)
var f7GB=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var o0GB=_n('view')
_rz(z,o0GB,'class',17,e,s,gg)
var cAHB=_v()
_(o0GB,cAHB)
var oBHB=function(aDHB,lCHB,tEHB,gg){
var bGHB=_v()
_(tEHB,bGHB)
if(_oz(z,19,aDHB,lCHB,gg)){bGHB.wxVkey=1
var oHHB=_mz(z,'aebi',['class',20,'externalStyle',1,'isBlockImg',2,'src',3,'style',4,'webpConf',5],[],aDHB,lCHB,gg)
_(bGHB,oHHB)
}
bGHB.wxXCkey=1
bGHB.wxXCkey=3
return tEHB
}
cAHB.wxXCkey=4
_2z(z,18,oBHB,e,s,gg,cAHB,'item','index','')
_(f7GB,o0GB)
var xIHB=_n('view')
_rz(z,xIHB,'class',26,e,s,gg)
var oJHB=_oz(z,27,e,s,gg)
_(xIHB,oJHB)
_(f7GB,xIHB)
var fKHB=_n('view')
_rz(z,fKHB,'class',28,e,s,gg)
var cLHB=_n('view')
_rz(z,cLHB,'class',29,e,s,gg)
var hMHB=_oz(z,30,e,s,gg)
_(cLHB,hMHB)
_(fKHB,cLHB)
var oNHB=_n('view')
_rz(z,oNHB,'class',31,e,s,gg)
var cOHB=_oz(z,32,e,s,gg)
_(oNHB,cOHB)
_(fKHB,oNHB)
var oPHB=_n('view')
_rz(z,oPHB,'class',33,e,s,gg)
var lQHB=_oz(z,34,e,s,gg)
_(oPHB,lQHB)
_(fKHB,oPHB)
_(f7GB,fKHB)
var aRHB=_n('view')
_rz(z,aRHB,'class',35,e,s,gg)
var tSHB=_mz(z,'ejff',['endTime',36,'isUseEndSeconds',1,'scene',2],[],e,s,gg)
_(aRHB,tSHB)
var eTHB=_n('text')
_rz(z,eTHB,'class',39,e,s,gg)
var bUHB=_oz(z,40,e,s,gg)
_(eTHB,bUHB)
_(aRHB,eTHB)
_(f7GB,aRHB)
var c8GB=_v()
_(f7GB,c8GB)
if(_oz(z,41,e,s,gg)){c8GB.wxVkey=1
var oVHB=_n('view')
_rz(z,oVHB,'class',42,e,s,gg)
var xWHB=_mz(z,'aebi',['class',43,'externalStyle',1,'isBlockImg',2,'src',3,'style',4,'webpConf',5],[],e,s,gg)
_(oVHB,xWHB)
var oXHB=_n('view')
_rz(z,oXHB,'class',49,e,s,gg)
var fYHB=_n('view')
_rz(z,fYHB,'class',50,e,s,gg)
var cZHB=_oz(z,51,e,s,gg)
_(fYHB,cZHB)
_(oXHB,fYHB)
var h1HB=_n('view')
_rz(z,h1HB,'class',52,e,s,gg)
var o2HB=_oz(z,53,e,s,gg)
_(h1HB,o2HB)
_(oXHB,h1HB)
_(oVHB,oXHB)
_(c8GB,oVHB)
}
var h9GB=_v()
_(f7GB,h9GB)
if(_oz(z,54,e,s,gg)){h9GB.wxVkey=1
var c3HB=_mz(z,'scroll-view',['class',55,'scrollWithAnimation',1,'scrollX',2],[],e,s,gg)
var o4HB=_mz(z,'view',['class',58,'style',1],[],e,s,gg)
var l5HB=_v()
_(o4HB,l5HB)
var a6HB=function(e8HB,t7HB,b9HB,gg){
var xAIB=_n('view')
_rz(z,xAIB,'class',62,e8HB,t7HB,gg)
var oBIB=_mz(z,'aebi',['class',63,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],e8HB,t7HB,gg)
_(xAIB,oBIB)
var fCIB=_n('view')
_rz(z,fCIB,'class',68,e8HB,t7HB,gg)
var cDIB=_oz(z,69,e8HB,t7HB,gg)
_(fCIB,cDIB)
_(xAIB,fCIB)
_(b9HB,xAIB)
return b9HB
}
l5HB.wxXCkey=4
_2z(z,61,a6HB,e,s,gg,l5HB,'item','index','')
_(c3HB,o4HB)
_(h9GB,c3HB)
}
var hEIB=_mz(z,'view',['bindtap',70,'class',1],[],e,s,gg)
var oFIB=_n('view')
_rz(z,oFIB,'class',72,e,s,gg)
var cGIB=_oz(z,73,e,s,gg)
_(oFIB,cGIB)
_(hEIB,oFIB)
_(f7GB,hEIB)
c8GB.wxXCkey=1
c8GB.wxXCkey=3
h9GB.wxXCkey=1
h9GB.wxXCkey=3
_(o6GB,f7GB)
_(x5GB,o6GB)
_(r,x5GB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e2f8.wxml'] = [$gwx43_XC_44, './asyncPackages/standardLanding/e2f8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e2f8.wxml'] = $gwx43_XC_44( './asyncPackages/standardLanding/e2f8.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/e2f8.wxss'] = setCssToHead([".",[1],"flex-box{align-items:center;display:flex;justify-content:center}\n.",[1],"base-pop{background-color:#fff;border-radius:",[0,24],";min-height:",[0,526],";position:relative;width:",[0,624],";z-index:108}\n.",[1],"pop-content{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative}\n.",[1],"close-container{position:absolute;right:0;top:",[0,-96],"}\n.",[1],"avatar-wrap{margin-left:",[0,32],";position:absolute;top:",[0,-46],"}\n.",[1],"avatar-item{border-radius:50%;height:",[0,80],";margin-left:",[0,-32],";width:",[0,80],"}\n.",[1],"item-0{z-index:3}\n.",[1],"item-1{z-index:2}\n.",[1],"item-2{z-index:1}\n.",[1],"title{color:rgba(0,0,0,.5);font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],";margin:",[0,54]," 0 ",[0,24],"}\n.",[1],"order-title{color:rgba(0,0,0,.9);display:inline;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:700;letter-spacing:0;line-height:",[0,48],";margin-bottom:",[0,6],";max-width:",[0,610],";text-align:center}\n.",[1],"order-bargain{color:#f20000}\n.",[1],"order-text{display:inline;flex:none;white-space:nowrap}\n.",[1],"order-sub-wrap{color:rgba(0,0,0,.5);font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,38],";margin-bottom:",[0,24],"}\n.",[1],"order-sub-text{margin-left:",[0,6],"}\n.",[1],"sku-container{background:#f8f8f8;border-radius:",[0,12],";display:flex;margin-bottom:",[0,36],";width:",[0,590],"}\n.",[1],"sku-img-big{height:",[0,120],";margin:",[0,12]," ",[0,16]," ",[0,12]," ",[0,12],";width:",[0,120],"}\n.",[1],"sku-big-wrap{display:flex;flex:1;flex-direction:column;justify-content:space-between;margin:",[0,18]," ",[0,12]," ",[0,12]," 0}\n.",[1],"sku-big-name{color:#121924;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,38],";max-width:",[0,430],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"sku-big-price{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,42],"}\n.",[1],"justify{justify-content:center}\n.",[1],"scroll-view{margin-bottom:",[0,36],";overflow:hidden;white-space:nowrap;width:",[0,552],"}\n.",[1],"scroll-wrap{display:flex}\n.",[1],"scroll-card-wrap{align-items:center;background:#fafafa;border-radius:",[0,12],";display:flex;flex:none;flex-direction:column;height:",[0,214],";margin-right:",[0,18],";padding-top:",[0,6],";width:",[0,172],"}\n.",[1],"scroll-empty{height:",[0,216],";width:",[0,18],"}\n.",[1],"scroll-price{color:rgba(0,0,0,.9);font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,38],"}\n.",[1],"scroll-img{height:",[0,160],";margin-bottom:",[0,6],";width:",[0,160],"}\n.",[1],"pop-btn{background:#ffd100;border-radius:",[0,45],";height:",[0,80],";margin-bottom:",[0,30],";width:",[0,590],"}\n.",[1],"btn-text{color:rgba(0,0,0,.9);font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,48],";text-align:center}\n.",[1],"gif-close-button{height:",[0,54],";width:",[0,54],"}\n",],undefined,{path:"./asyncPackages/standardLanding/e2f8.wxss"});
}$gwx43_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_45 || [];
function gz$gwx43_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'824rpx']]])
Z([3,'activeClick'])
Z([3,'bg-img'])
Z([3,'bgImg'])
Z([3,'static-conatiner'])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'sku-line'])
Z(z[9])
Z([3,'pop-btn'])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_45=true;
var x=['./asyncPackages/standardLanding/e789.wxml','./aa0d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_45_1()
var lIIB=e_[x[0]].i
_ai(lIIB,x[1],e_,x[0],1,1)
var aJIB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var tKIB=_n('view')
_rz(z,tKIB,'class',5,e,s,gg)
var eLIB=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(tKIB,eLIB)
var bMIB=_mz(z,'view',['bindtap',9,'class',1,'data-from',2],[],e,s,gg)
_(tKIB,bMIB)
var oNIB=_n('view')
_rz(z,oNIB,'class',12,e,s,gg)
var xOIB=_v()
_(oNIB,xOIB)
var oPIB=function(cRIB,fQIB,hSIB,gg){
var oVIB=_v()
_(hSIB,oVIB)
var lWIB=_oz(z,16,cRIB,fQIB,gg)
var aXIB=_gd(x[0],lWIB,e_,d_)
if(aXIB){
var tYIB=_1z(z,15,cRIB,fQIB,gg) || {}
var cur_globalf=gg.f
oVIB.wxXCkey=3
aXIB(tYIB,tYIB,oVIB,gg)
gg.f=cur_globalf
}
else _w(lWIB,x[0],1,488)
var cUIB=_v()
_(hSIB,cUIB)
if(_oz(z,17,cRIB,fQIB,gg)){cUIB.wxVkey=1
var eZIB=_n('view')
_rz(z,eZIB,'class',18,cRIB,fQIB,gg)
_(cUIB,eZIB)
}
cUIB.wxXCkey=1
return hSIB
}
xOIB.wxXCkey=2
_2z(z,14,oPIB,e,s,gg,xOIB,'item','index','')
_(tKIB,oNIB)
var b1IB=_mz(z,'view',['bindtap',19,'class',1,'data-from',2],[],e,s,gg)
_(tKIB,b1IB)
_(aJIB,tKIB)
_(r,aJIB)
lIIB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e789.wxml'] = [$gwx43_XC_45, './asyncPackages/standardLanding/e789.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e789.wxml'] = $gwx43_XC_45( './asyncPackages/standardLanding/e789.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/e789.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/4d2f.wxss"],[2,"./asyncPackages/standardLanding/a793.wxss"],[2,"./asyncPackages/standardLanding/67a8.wxss"],[2,"./asyncPackages/standardLanding/e862.wxss"],".",[1],"sku-card-col3-container{background:#fff;box-sizing:border-box;display:flex}\n.",[1],"sku-card-col3-container .",[1],"image-container{background:#f5f6f7;height:",[0,138],";overflow:hidden;position:relative;width:",[0,138],"}\n.",[1],"sku-card-col3-container .",[1],"info-container{box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;width:",[0,168],"}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-top-container{box-sizing:border-box;display:flex;justify-content:center}\n.",[1],"sku-card-col3-container .",[1],"info-container .",[1],"info-bottom-container{box-sizing:border-box;display:flex;flex:none;justify-content:center;width:100%}\n.",[1],"g-price-new{display:inline;margin-left:0}\n.",[1],"g-price-new,.",[1],"g-price-unit-new{color:#f20000;font-family:MEITUANDIGITALTYPE-SEMIBOLD}\n.",[1],"row-title{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;white-space:normal;width:100%;word-break:break-all}\n.",[1],"row-title-icon-adapter{display:inline-block;height:",[0,28],";width:auto}\n.",[1],"row-title-icon{font-size:0}\n.",[1],"row-prefixText{margin-left:-.5em}\n.",[1],"row-afterText{margin-right:-.4em}\n.",[1],"row-max-style{max-width:",[0,123],";overflow:hidden}\n.",[1],"base-pop{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:108}\n.",[1],"bg-img{height:",[0,700],";margin-top:",[0,-700],";width:",[0,588],"}\n.",[1],"sku-line{background:#efefef;height:",[0,2],";margin-left:",[0,210],";width:",[0,330],"}\n.",[1],"static-conatiner{background-color:#fff;border-radius:",[0,24],";flex-direction:column;height:",[0,385],";justify-content:space-between;margin-top:",[0,-560],";padding:",[0,12],";width:",[0,528],"}\n.",[1],"middle,.",[1],"static-conatiner{display:flex;position:relative}\n.",[1],"middle{height:",[0,400],";justify-content:center;overflow:hidden;width:",[0,560],"}\n.",[1],"middle .",[1],"middle-item{position:absolute}\n.",[1],"pop-btn{align-items:center;display:flex;flex-direction:column;height:",[0,120],";justify-content:center;margin-top:",[0,30],";position:relative;width:",[0,540],"}\n.",[1],"swiper-sku{height:100%;position:relative;width:100%}\n.",[1],"page-section-title{padding:0}\n.",[1],"swiper-item{display:block;height:150px}\n",],undefined,{path:"./asyncPackages/standardLanding/e789.wxss"});
}$gwx43_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_46 || [];
function gz$gwx43_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,'top:-54rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'decayCoupon-pic'])
Z([3,'activeClick'])
Z([3,'bitc-image'])
Z([3,'image'])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'decayCouponVo']]],[[6],[[6],[[7],[3,'popData']],[3,'decayCouponVo']],[3,'bgPic']]],[1,'https://p1.meituan.net/travelcube/83d3d9e41083ee6eaddd261fe4427de1532429.png']])
Z([[7],[3,'webpConfig']])
Z([3,'decayCoupon-box nocount'])
Z([3,'decayCoupon-title'])
Z([a,[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'decayCouponVo']]],[[6],[[6],[[7],[3,'popData']],[3,'decayCouponVo']],[3,'title']]]])
Z([3,'decayCoupon-reduce'])
Z([3,'decayCoupon-unit'])
Z([3,'¥'])
Z([a,[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'decayCouponVo']]],[[6],[[6],[[7],[3,'popData']],[3,'decayCouponVo']],[3,'reduce']]]])
Z([3,'decayCoupon-rule'])
Z([a,[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'decayCouponVo']]],[[6],[[6],[[7],[3,'popData']],[3,'decayCouponVo']],[3,'rule']]]])
Z(z[16])
Z([3,'decayCoupon-btn'])
Z([a,[[2,'?:'],[[7],[3,'justUseDetainCoupon']],[1,'立即使用'],[1,'立即领取']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_46=true;
var x=['./asyncPackages/standardLanding/ea36.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_46_1()
var x3IB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'showtype',11,'zIndex',12],[],e,s,gg)
var o4IB=_n('view')
_rz(z,o4IB,'class',14,e,s,gg)
var f5IB=_n('view')
_rz(z,f5IB,'class',15,e,s,gg)
var c6IB=_mz(z,'aebi',['bindtap',16,'class',1,'customClass',2,'src',3,'webpConf',4],[],e,s,gg)
_(f5IB,c6IB)
var h7IB=_n('view')
_rz(z,h7IB,'class',21,e,s,gg)
var o8IB=_n('view')
_rz(z,o8IB,'class',22,e,s,gg)
var c9IB=_oz(z,23,e,s,gg)
_(o8IB,c9IB)
_(h7IB,o8IB)
var o0IB=_n('view')
_rz(z,o0IB,'class',24,e,s,gg)
var lAJB=_n('text')
_rz(z,lAJB,'class',25,e,s,gg)
var aBJB=_oz(z,26,e,s,gg)
_(lAJB,aBJB)
_(o0IB,lAJB)
var tCJB=_oz(z,27,e,s,gg)
_(o0IB,tCJB)
_(h7IB,o0IB)
var eDJB=_n('view')
_rz(z,eDJB,'class',28,e,s,gg)
var bEJB=_oz(z,29,e,s,gg)
_(eDJB,bEJB)
_(h7IB,eDJB)
_(f5IB,h7IB)
var oFJB=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var xGJB=_oz(z,32,e,s,gg)
_(oFJB,xGJB)
_(f5IB,oFJB)
_(o4IB,f5IB)
_(x3IB,o4IB)
_(r,x3IB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/ea36.wxml'] = [$gwx43_XC_46, './asyncPackages/standardLanding/ea36.wxml'];else __wxAppCode__['asyncPackages/standardLanding/ea36.wxml'] = $gwx43_XC_46( './asyncPackages/standardLanding/ea36.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/ea36.wxss'] = setCssToHead([".",[1],"decayCoupon-pic,.",[1],"pop-content{position:relative}\n.",[1],"bitc-image .",[1],"image{display:block}\n.",[1],"decayCoupon-box{align-items:center;display:flex;flex-direction:column;justify-content:center;position:absolute;top:",[0,178],";width:100%}\n.",[1],"decayCoupon-title{color:#b2691f;font-size:",[0,44],";font-weight:700;text-align:center}\n.",[1],"decayCoupon-reduce{font-size:",[0,98],";height:",[0,96],";line-height:",[0,100],";margin:",[0,8]," 0;text-align:center;width:100%}\n.",[1],"decayCoupon-reduce,.",[1],"decayCoupon-reduce .",[1],"decayCoupon-unit{color:#ff2000;font-family:PingFangSC-Semibold;font-weight:600}\n.",[1],"decayCoupon-reduce .",[1],"decayCoupon-unit{font-size:",[0,50],";margin-right:",[0,9],";text-align:baseline}\n.",[1],"decayCoupon-rule{color:#b2691f;font-size:",[0,30],";text-align:center;width:100%}\n.",[1],"decayCoupon-btn{bottom:",[0,62],";color:#ab220b;font-size:",[0,34],";font-weight:700;height:",[0,84],";line-height:",[0,84],";position:absolute;text-align:center;width:",[0,540],"}\n.",[1],"nocount .",[1],"decayCoupon-rule{padding-bottom:",[0,15],"}\n.",[1],"gif-close-container{padding:",[0,5],";position:absolute;right:",[0,-5],";top:",[0,-96],"}\n.",[1],"gif-close-button{box-sizing:border-box;display:block;height:",[0,48],";position:relative;width:",[0,48],"}\n",],undefined,{path:"./asyncPackages/standardLanding/ea36.wxss"});
}$gwx43_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_47 || [];
function gz$gwx43_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([a,[3,'margin-top: '],[[7],[3,'menuButtonSafeHeight']],[3,'px']])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'popClick'])
Z([3,'m_wrap'])
Z([[12],[[6],[[7],[3,'tool']],[3,'matchDeviceSize']],[[5],[[7],[3,'screenWidth']]]])
Z([3,'m_light'])
Z([3,'imageLoad'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[4])
Z([3,'transparent'])
Z([3,'https://p0.meituan.net/mpe/6192332ee7c69c6cbae96e0e7a9f8a4753855.png'])
Z([[8],'isAuto',[1,true]])
Z([3,'m_light_ring'])
Z([3,'m_animation'])
Z(z[10])
Z(z[11])
Z(z[4])
Z(z[13])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z(z[15])
Z([3,'m_user_info'])
Z([3,'m_avatar'])
Z(z[10])
Z([3,'m_avatar_img'])
Z(z[11])
Z(z[4])
Z(z[13])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'avatar']])
Z(z[15])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'nickName']])
Z([3,'m_name'])
Z([3,'ellipsis m_text'])
Z([a,[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'nickName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_47=true;
var x=['./asyncPackages/standardLanding/f7b8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_47_1()
var fIJB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'containerStyle',1,'show',2,'showCloseButton',3,'type',4],[],e,s,gg)
var cJJB=_mz(z,'view',['bindtap',6,'class',1,'style',2],[],e,s,gg)
var hKJB=_n('view')
_rz(z,hKJB,'class',9,e,s,gg)
var oLJB=_mz(z,'aebi',['bindload',10,'customPlaceholder',1,'isBlockImg',2,'pbgColor',3,'src',4,'webpConf',5],[],e,s,gg)
_(hKJB,oLJB)
_(cJJB,hKJB)
var cMJB=_n('view')
_rz(z,cMJB,'class',16,e,s,gg)
_(cJJB,cMJB)
var oNJB=_n('view')
_rz(z,oNJB,'class',17,e,s,gg)
var lOJB=_mz(z,'aebi',['bindload',18,'customPlaceholder',1,'isBlockImg',2,'pbgColor',3,'src',4,'webpConf',5],[],e,s,gg)
_(oNJB,lOJB)
var aPJB=_n('view')
_rz(z,aPJB,'class',24,e,s,gg)
var eRJB=_n('view')
_rz(z,eRJB,'class',25,e,s,gg)
var bSJB=_mz(z,'aebi',['bindload',26,'class',1,'customPlaceholder',2,'isBlockImg',3,'pbgColor',4,'src',5,'webpConf',6],[],e,s,gg)
_(eRJB,bSJB)
_(aPJB,eRJB)
var tQJB=_v()
_(aPJB,tQJB)
if(_oz(z,33,e,s,gg)){tQJB.wxVkey=1
var oTJB=_n('view')
_rz(z,oTJB,'class',34,e,s,gg)
var xUJB=_n('view')
_rz(z,xUJB,'class',35,e,s,gg)
var oVJB=_oz(z,36,e,s,gg)
_(xUJB,oVJB)
_(oTJB,xUJB)
_(tQJB,oTJB)
}
tQJB.wxXCkey=1
_(oNJB,aPJB)
_(cJJB,oNJB)
_(fIJB,cJJB)
_(r,fIJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/f7b8.wxml'] = [$gwx43_XC_47, './asyncPackages/standardLanding/f7b8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/f7b8.wxml'] = $gwx43_XC_47( './asyncPackages/standardLanding/f7b8.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/f7b8.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/9a65.wxss"],".",[1],"m_wrap{position:relative}\n.",[1],"m_light{animation-duration:.44s;animation-fill-mode:forwards;animation-name:light;animation-timing-function:linear;height:",[0,594],";left:50%;position:absolute;top:50%;transform:scale(.5) translate(-50%,-50%);transform-origin:left top;width:",[0,594],"}\n@keyframes light{0%{transform:scale(.5) translate(-50%,-50%);transform-origin:left top}\n50%{transform:scale(1.2) translate(-50%,-50%);transform-origin:left top}\n99%{transform:scale(1) translate(-50%,-50%);transform-origin:left top}\nto{transform:scale(0) translate(-50%,-50%);transform-origin:left top}\n}.",[1],"m_light_ring{animation-duration:.44s;animation-fill-mode:forwards;animation-name:lightRing;animation-timing-function:linear;background:rgba(255,249,204,0);border-radius:50%;height:",[0,436],";left:50%;position:absolute;top:50%;transform:scale(.5) translate(-50%,-50%);transform-origin:left top;width:",[0,436],"}\n@keyframes lightRing{0%{background:rgba(255,249,204,0);transform:scale(0) translate(-50%,-50%);transform-origin:left top}\n90%{background:rgba(255,249,204,.05);transform:scale(2) translate(-50%,-50%);transform-origin:left top}\n99%{background:rgba(255,249,204,0);transform:scale(2) translate(-50%,-50%);transform-origin:left top}\nto{background:rgba(255,249,204,0);transform:scale(0) translate(-50%,-50%);transform-origin:left top}\n}.",[1],"m_animation{animation-duration:.8s;animation-fill-mode:forwards;animation-name:redPaper;animation-timing-function:linear;height:100%;left:0;position:absolute;top:0;transform:scale(0,.3);transform-origin:center;width:100%}\n@keyframes redPaper{0%{transform:scale(0,.3)}\n25%{transform:scale(.3)}\n50%{transform:scale(1)}\n75%{transform:scale(.95)}\nto{transform:scale(1)}\n}.",[1],"m_user_info{left:50%;position:absolute;top:6%;transform:translateX(-50%);width:",[0,212],"}\n.",[1],"m_avatar{border:",[0,4]," solid #fff9cc;height:",[0,140],";margin:0 auto;overflow:hidden;width:",[0,140],"}\n.",[1],"m_avatar,.",[1],"m_avatar_img{border-radius:50%}\n.",[1],"m_name{background:#fff9cc;border-radius:33px;box-sizing:border-box;color:#121924;font-size:",[0,28],";font-weight:400;left:50%;letter-spacing:0;max-width:100%;min-width:50%;padding:",[0,2]," ",[0,10],";position:absolute;top:",[0,124],";transform:translateX(-50%)}\n.",[1],"m_text{text-align:center}\n",],undefined,{path:"./asyncPackages/standardLanding/f7b8.wxss"});
}$gwx43_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_48 || [];
function gz$gwx43_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-sender'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_48=true;
var x=['./asyncPackages/standardLanding/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_48_1()
var cXJB=_n('bbce')
_rz(z,cXJB,'id',0,e,s,gg)
_(r,cXJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/index.wxml'] = [$gwx43_XC_48, './asyncPackages/standardLanding/index.wxml'];else __wxAppCode__['asyncPackages/standardLanding/index.wxml'] = $gwx43_XC_48( './asyncPackages/standardLanding/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/index.wxss'] = setCssToHead([[2,"./asyncPackages/standardLanding/app.wxss"],"wx-video .",[1],"wx-video-container{background-color:initial!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./asyncPackages/standardLanding/index.wxss:1:1)",{path:"./asyncPackages/standardLanding/index.wxss"});
}$gwx43_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_49 || [];
function gz$gwx43_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'Emptypackage'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_49=true;
var x=['./asyncPackages/standardLanding/prefetcher.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_49_1()
var oZJB=_n('view')
var c1JB=_oz(z,0,e,s,gg)
_(oZJB,c1JB)
_(r,oZJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/prefetcher.wxml'] = [$gwx43_XC_49, './asyncPackages/standardLanding/prefetcher.wxml'];else __wxAppCode__['asyncPackages/standardLanding/prefetcher.wxml'] = $gwx43_XC_49( './asyncPackages/standardLanding/prefetcher.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['asyncPackages/standardLanding/prefetcher.wxss'] = setCssToHead([],undefined,{path:"./asyncPackages/standardLanding/prefetcher.wxss"});
}